import { useSyncExternalStore } from 'react';
import * as content from '../content/index.mjs';

// ---------- content types ----------
export type Link = { label: string; href: string };
export type PlanStep = {
  id: string;
  label: string;
  min: number;
  links?: Link[];
  auto?: 'exercises' | 'quiz' | 'videos';
};
export type QuizQ = { q: string; options: string[]; answer: number; why: string };
export type Exercise = {
  id: string;
  title: string;
  prompt: string;
  hint: string;
  starter: string;
  solution: string;
  tests: string;
  bonus?: boolean;
};
export type Video = {
  id: string;
  title: string;
  by: string;
  why: string;
  core: boolean;
  start?: number;
  end?: number;
  len?: string;
};
export type Day = {
  id: string;
  n: number;
  date: string;
  stage: string;
  title: string;
  goal: string;
  minutes: number;
  plan: PlanStep[];
  extra?: Link[];
  videos: Video[];
  notes: string;
  quiz: QuizQ[];
  exercises: Exercise[];
};
export type Stage = {
  id: string;
  title: string;
  dates: string;
  status: 'built' | 'next' | 'later';
  summary: string;
  outcome: string;
};
export type JobSection = { title: string; body: string[]; links: Link[] };

export const days = content.days as unknown as Day[];
export const stages = content.stages as unknown as Stage[];
export const milestones = content.milestones as unknown as { when: string; what: string }[];
export const rhythm = content.rhythm as unknown as string[];
export const jobTrack = content.jobTrack as unknown as { note: string; sections: JobSection[] };

// ---------- saved progress ----------
export type JobApp = {
  id: string;
  company: string;
  role: string;
  status: string;
  date: string;
  t: number;
  deleted?: boolean;
};

export type Progress = {
  v: 1;
  checks: Record<string, { on: boolean; t: number }>;
  quiz: Record<string, { score: number; total: number; answers: number[]; t: number }>;
  code: Record<string, { src: string; passed: boolean; t: number }>;
  jobs: Record<string, JobApp>;
};

export const emptyProgress = (): Progress => ({ v: 1, checks: {}, quiz: {}, code: {}, jobs: {} });

const STORAGE_KEY = 'ai-course-progress-v1';

function normalize(raw: unknown): Progress {
  const base = emptyProgress();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<Progress>;
  return {
    v: 1,
    checks: { ...base.checks, ...(r.checks ?? {}) },
    quiz: { ...base.quiz, ...(r.quiz ?? {}) },
    code: { ...base.code, ...(r.code ?? {}) },
    jobs: { ...base.jobs, ...(r.jobs ?? {}) },
  };
}

function readLocal(): Progress {
  try {
    const text = localStorage.getItem(STORAGE_KEY);
    if (text) return normalize(JSON.parse(text));
  } catch {
    /* storage can be unavailable; start empty */
  }
  return emptyProgress();
}

function newer<T extends { t: number }>(a: T | undefined, b: T | undefined): T | undefined {
  if (!a) return b;
  if (!b) return a;
  return a.t >= b.t ? a : b;
}

/** Combine two copies of progress. Newest edit wins per item; solved exercises stay solved. */
export function merge(a: Progress, b: Progress): Progress {
  const out = emptyProgress();
  const mergeMap = <T extends { t: number }>(x: Record<string, T>, y: Record<string, T>, into: Record<string, T>) => {
    for (const key of new Set([...Object.keys(x), ...Object.keys(y)])) {
      const winner = newer(x[key], y[key]);
      if (winner) into[key] = winner;
    }
  };
  mergeMap(a.checks, b.checks, out.checks);
  mergeMap(a.quiz, b.quiz, out.quiz);
  mergeMap(a.jobs, b.jobs, out.jobs);
  mergeMap(a.code, b.code, out.code);
  for (const key of Object.keys(out.code)) {
    out.code[key] = { ...out.code[key], passed: Boolean(a.code[key]?.passed || b.code[key]?.passed) };
  }
  return out;
}

/** JSON with sorted keys, so two equal copies always compare equal. */
export function stable(value: unknown): string {
  return JSON.stringify(value, (_k, v) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v as Record<string, unknown>).sort(([x], [y]) => x.localeCompare(y)))
      : v
  );
}

// ---------- tiny store ----------
let state: Progress = readLocal();
const listeners = new Set<() => void>();
const localChangeHooks = new Set<(p: Progress) => void>();

function commit(next: Progress, fromRemote = false) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* ignore: the cloud copy still works */
  }
  listeners.forEach((l) => l());
  if (!fromRemote) localChangeHooks.forEach((h) => h(next));
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export const getProgress = () => state;
export const useProgress = () => useSyncExternalStore(subscribe, () => state);
export const onLocalChange = (hook: (p: Progress) => void) => {
  localChangeHooks.add(hook);
  return () => {
    localChangeHooks.delete(hook);
  };
};

/** Merge a copy that came from the cloud or from an imported file. Returns the merged result. */
export function applyRemote(remote: Progress): Progress {
  const merged = merge(state, normalize(remote));
  if (stable(merged) !== stable(state)) commit(merged, true);
  return merged;
}

// ---------- changes ----------
export function setCheck(key: string, on: boolean) {
  commit({ ...state, checks: { ...state.checks, [key]: { on, t: Date.now() } } });
}

export function saveQuiz(dayId: string, score: number, total: number, answers: number[]) {
  commit({ ...state, quiz: { ...state.quiz, [dayId]: { score, total, answers, t: Date.now() } } });
}

export function saveCode(exerciseId: string, src: string, passed?: boolean) {
  const previous = state.code[exerciseId];
  commit({
    ...state,
    code: {
      ...state.code,
      [exerciseId]: { src, passed: Boolean(passed || previous?.passed), t: Date.now() },
    },
  });
}

export function upsertJob(job: Omit<JobApp, 't'>) {
  commit({ ...state, jobs: { ...state.jobs, [job.id]: { ...job, t: Date.now() } } });
}

export function removeJob(id: string) {
  const job = state.jobs[id];
  if (!job) return;
  commit({ ...state, jobs: { ...state.jobs, [id]: { ...job, deleted: true, t: Date.now() } } });
}

export function exportText(): string {
  return JSON.stringify(state, null, 2);
}

export function importText(text: string): void {
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== 'object' || parsed.v !== 1) throw new Error('This is not a progress backup file.');
  applyRemote(normalize(parsed));
  localChangeHooks.forEach((h) => h(state));
}

// ---------- numbers shown in the app ----------
/** How done one plan step is, from 0 to 1. */
export function stepDone(day: Day, step: PlanStep, p: Progress): number {
  if (step.auto === 'exercises') {
    const core = day.exercises.filter((e) => !e.bonus);
    return core.length ? core.filter((e) => p.code[e.id]?.passed).length / core.length : 1;
  }
  if (step.auto === 'quiz') return p.quiz[day.id] ? 1 : 0;
  if (step.auto === 'videos') {
    const core = day.videos.filter((v) => v.core);
    return core.length ? core.filter((v) => p.checks[`${day.id}:v:${v.id}`]?.on).length / core.length : 1;
  }
  return p.checks[`${day.id}:${step.id}`]?.on ? 1 : 0;
}

export function dayProgress(day: Day, p: Progress): number {
  if (!day.plan.length) return 0;
  return day.plan.reduce((sum, s) => sum + stepDone(day, s, p), 0) / day.plan.length;
}

export const isDayDone = (day: Day, p: Progress) => day.plan.every((s) => stepDone(day, s, p) === 1);

export function overallProgress(p: Progress): number {
  if (!days.length) return 0;
  return days.reduce((sum, d) => sum + dayProgress(d, p), 0) / days.length;
}

const dateKey = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

/** Consecutive days with any activity, counting back from today (or yesterday). */
export function streak(p: Progress): number {
  const active = new Set<string>();
  Object.values(p.checks).forEach((c) => c.on && active.add(dateKey(c.t)));
  Object.values(p.quiz).forEach((q) => active.add(dateKey(q.t)));
  Object.values(p.code).forEach((c) => c.passed && active.add(dateKey(c.t)));
  const cursor = new Date();
  if (!active.has(dateKey(cursor.getTime()))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (active.has(dateKey(cursor.getTime()))) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}
