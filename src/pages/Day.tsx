import { useEffect, useRef, useState } from 'react';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { Card } from '@astryxdesign/core/Card';
import { CheckboxInput } from '@astryxdesign/core/CheckboxInput';
import { CheckboxList, CheckboxListItem } from '@astryxdesign/core/CheckboxList';
import { CodeBlock } from '@astryxdesign/core/CodeBlock';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { Icon } from '@astryxdesign/core/Icon';
import { Link } from '@astryxdesign/core/Link';
import { Markdown } from '@astryxdesign/core/Markdown';
import { ProgressBar } from '@astryxdesign/core/ProgressBar';
import { RadioList, RadioListItem } from '@astryxdesign/core/RadioList';
import { Tab, TabList } from '@astryxdesign/core/TabList';
import { Table } from '@astryxdesign/core/Table';
import { Text } from '@astryxdesign/core/Text';
import { TextArea } from '@astryxdesign/core/TextArea';
import { VStack } from '@astryxdesign/core/VStack';
import {
  dayProgress,
  days,
  saveCode,
  saveQuiz,
  setCheck,
  stepDone,
  useProgress,
  type Day,
  type Exercise,
  type Video,
} from '../lib/progress';
import { runExercise, warmUp, type RunResult } from '../lib/python';

type TabId = 'plan' | 'watch' | 'notes' | 'exercises' | 'quiz';

const plain = (s: string) => s.replace(/`/g, '');

export default function DayPage({ dayId }: { dayId: string }) {
  const day = days.find((d) => d.id === dayId);
  const progress = useProgress();
  const [tab, setTab] = useState<TabId>('plan');

  if (!day) {
    return (
      <Text>
        That day is not built yet. <Link href="#/">Back to home</Link>
      </Text>
    );
  }

  const core = day.exercises.filter((e) => !e.bonus);
  const bonusAll = day.exercises.filter((e) => e.bonus);
  const passed = core.filter((e) => progress.code[e.id]?.passed).length;
  const bonusPassed = bonusAll.filter((e) => progress.code[e.id]?.passed).length;
  const quizResult = progress.quiz[day.id];
  const coreVideos = day.videos.filter((v) => v.core);
  const watched = coreVideos.filter((v) => progress.checks[`${day.id}:v:${v.id}`]?.on).length;

  return (
    <VStack gap={5}>
      <VStack gap={2}>
        <HStack gap={4}>
          <Text type="supporting" color="secondary">
            Day {day.n}
          </Text>
          <Text type="supporting" color="secondary">
            {day.date}
          </Text>
          <Text type="supporting" color="secondary">
            About {day.minutes} min
          </Text>
        </HStack>
        <Heading level={1}>{day.title}</Heading>
        <Text color="secondary">{day.goal}</Text>
        <ProgressBar label="Progress on this day" value={Math.round(dayProgress(day, progress) * 100)} hasValueLabel />
      </VStack>

      <TabList value={tab} onChange={(v) => setTab(v as TabId)} hasDivider>
        <Tab value="plan" label="Plan" />
        {day.videos.length ? <Tab value="watch" label={`Watch ${watched}/${coreVideos.length}`} /> : null}
        <Tab value="notes" label="Cheat sheet" />
        <Tab value="exercises" label={`Exercises ${passed}/${core.length}${bonusAll.length ? ` + bonus ${bonusPassed}/${bonusAll.length}` : ''}`} />
        <Tab value="quiz" label={quizResult ? `Quiz ${quizResult.score}/${quizResult.total}` : 'Quiz'} />
      </TabList>

      {tab === 'plan' ? <PlanTab day={day} openTab={setTab} /> : null}
      {tab === 'watch' ? <WatchTab day={day} /> : null}
      {tab === 'notes' ? (
        <Markdown headingLevelStart={2} contentWidth={780}>
          {day.notes}
        </Markdown>
      ) : null}
      {tab === 'exercises' ? <ExercisesTab day={day} /> : null}
      {tab === 'quiz' ? <QuizTab day={day} /> : null}
    </VStack>
  );
}

function PlanTab({ day, openTab }: { day: Day; openTab: (t: TabId) => void }) {
  const progress = useProgress();
  return (
    <VStack gap={4}>
      <CheckboxList label="Plan for the day" isLabelHidden hasDividers density="spacious">
        {day.plan.map((step) => {
          const done = stepDone(day, step, progress);
          const coreEx = day.exercises.filter((e) => !e.bonus);
          const exercisesLeft = `${coreEx.filter((e) => progress.code[e.id]?.passed).length} of ${coreEx.length} exercises passed`;
          return (
            <CheckboxListItem
              key={step.id}
              label={step.label}
              isChecked={done === 1}
              onCheck={
                step.auto
                  ? () => openTab(step.auto === 'quiz' ? 'quiz' : step.auto === 'videos' ? 'watch' : 'exercises')
                  : (on) => setCheck(`${day.id}:${step.id}`, on)
              }
              description={
                <VStack gap={1}>
                  {step.auto === 'exercises' ? <Text type="supporting">{exercisesLeft}. Tick opens the exercises.</Text> : null}
                  {step.auto === 'videos' ? (
                    <Text type="supporting">
                      {day.videos.filter((v) => v.core && progress.checks[`${day.id}:v:${v.id}`]?.on).length} of{' '}
                      {day.videos.filter((v) => v.core).length} videos watched. Tick opens them.
                    </Text>
                  ) : null}
                  {step.auto === 'quiz' ? (
                    <Text type="supporting">{progress.quiz[day.id] ? 'Quiz taken' : 'Not taken yet. Tick opens the quiz.'}</Text>
                  ) : null}
                  {step.links?.length ? (
                    <HStack gap={4}>
                      {step.links.map((l) => (
                        <Link key={l.href} href={l.href} isExternalLink>
                          {l.label}
                        </Link>
                      ))}
                    </HStack>
                  ) : null}
                </VStack>
              }
              endContent={<Text type="supporting">{step.min} min</Text>}
            />
          );
        })}
      </CheckboxList>
      {day.extra?.length ? (
        <VStack gap={1}>
          <Text weight="semibold">Optional</Text>
          {day.extra.map((l) => (
            <Link key={l.href} href={l.href} isExternalLink>
              {l.label}
            </Link>
          ))}
        </VStack>
      ) : null}
    </VStack>
  );
}

const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;

function embedUrl(v: Video) {
  const q = new URLSearchParams({ rel: '0', modestbranding: '1' });
  if (v.start) q.set('start', String(v.start));
  if (v.end) q.set('end', String(v.end));
  return `https://www.youtube-nocookie.com/embed/${v.id}?${q.toString()}`;
}

function watchUrl(v: Video) {
  return `https://www.youtube.com/watch?v=${v.id}${v.start ? `&t=${v.start}s` : ''}`;
}

function WatchTab({ day }: { day: Day }) {
  const progress = useProgress();
  const core = day.videos.filter((v) => v.core);
  const optional = day.videos.filter((v) => !v.core);
  return (
    <VStack gap={5}>
      <Text color="secondary">
        Short videos, one topic each. Watch the main ones, then use the cheat sheet and exercises. Tick each one when done.
      </Text>
      {core.length ? (
        <VStack gap={4}>
          <Heading level={2}>Watch these ({core.length})</Heading>
          {core.map((v, i) => (
            <VideoCard key={v.id} day={day} video={v} index={i + 1} done={!!progress.checks[`${day.id}:v:${v.id}`]?.on} />
          ))}
        </VStack>
      ) : null}
      {optional.length ? (
        <VStack gap={4}>
          <Heading level={2}>If you feel rusty ({optional.length})</Heading>
          {optional.map((v) => (
            <VideoCard key={v.id} day={day} video={v} done={!!progress.checks[`${day.id}:v:${v.id}`]?.on} />
          ))}
        </VStack>
      ) : null}
    </VStack>
  );
}

function VideoCard({ day, video, index, done }: { day: Day; video: Video; index?: number; done: boolean }) {
  return (
    <Card padding={4}>
      <VStack gap={3}>
        <VStack gap={1}>
          <HStack gap={3}>
            {index ? <Text type="supporting" color="secondary">Video {index}</Text> : null}
            <Text type="supporting" color="secondary">{video.by}</Text>
            {video.len ? <Text type="supporting" color="secondary">{video.len}</Text> : null}
            {video.start ? (
              <Text type="supporting" color="secondary">
                Plays {clock(video.start)} to {video.end ? clock(video.end) : 'end'}
              </Text>
            ) : null}
          </HStack>
          <Text weight="semibold">{video.title}</Text>
          <Text color="secondary">{video.why}</Text>
        </VStack>
        <iframe
          title={video.title}
          src={embedUrl(video)}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          style={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: 'var(--radius-md)' }}
        />
        <HStack gap={4}>
          <CheckboxInput label="Watched" value={done} onChange={(on) => setCheck(`${day.id}:v:${video.id}`, on)} />
          <Link href={watchUrl(video)} isExternalLink>
            Open on YouTube
          </Link>
        </HStack>
      </VStack>
    </Card>
  );
}

function ExercisesTab({ day }: { day: Day }) {
  const progress = useProgress();
  const [index, setIndex] = useState(0);
  useEffect(() => {
    warmUp();
  }, []);
  const exercise = day.exercises[index];
  return (
    <VStack gap={4}>
      <TabList
        value={exercise.id}
        onChange={(v) => setIndex(Math.max(0, day.exercises.findIndex((e) => e.id === v)))}
        size="sm"
      >
        {day.exercises.map((e, i) => (
          <Tab
            key={e.id}
            value={e.id}
            label={`${i + 1}. ${e.bonus ? 'Bonus: ' : ''}${e.title}`}
            endContent={progress.code[e.id]?.passed ? <Icon icon="check" color="success" size="sm" label="Passed" /> : undefined}
          />
        ))}
      </TabList>
      <ExerciseView key={exercise.id} exercise={exercise} />
    </VStack>
  );
}

function ExerciseView({ exercise }: { exercise: Exercise }) {
  const progress = useProgress();
  const saved = progress.code[exercise.id];
  const [src, setSrc] = useState(saved?.src ?? exercise.starter);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [problem, setProblem] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const dirty = useRef(false);
  const tabFree = useRef(false);
  const editor = useRef<HTMLTextAreaElement>(null);

  // Pick up code saved from another device, as long as nothing was typed here yet.
  useEffect(() => {
    if (!dirty.current && saved && saved.src !== src) setSrc(saved.src);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [saved?.src]);

  // Save the code a moment after typing stops.
  useEffect(() => {
    if (!dirty.current) return;
    const timer = setTimeout(() => saveCode(exercise.id, src), 800);
    return () => clearTimeout(timer);
  }, [src, exercise.id]);

  // Tab inserts four spaces. Escape then Tab moves focus on.
  useEffect(() => {
    const el = editor.current;
    if (!el) return;
    el.style.fontFamily = 'var(--font-family-code)';
    el.style.fontSize = 'var(--text-code-size)';
    el.style.tabSize = '4';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') tabFree.current = true;
      if (e.key !== 'Tab' || e.shiftKey) return;
      if (tabFree.current) {
        tabFree.current = false;
        return;
      }
      e.preventDefault();
      const start = el.selectionStart;
      const next = el.value.slice(0, start) + '    ' + el.value.slice(el.selectionEnd);
      dirty.current = true;
      setSrc(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4;
      });
    };
    el.addEventListener('keydown', onKey);
    return () => el.removeEventListener('keydown', onKey);
  }, []);

  async function run() {
    setRunning(true);
    setProblem('');
    try {
      const r = await runExercise(src, exercise.tests);
      setResult(r);
      saveCode(exercise.id, src, r.ok);
    } catch (e) {
      setProblem(e instanceof Error ? e.message : String(e));
    } finally {
      setRunning(false);
    }
  }

  const failed = result ? result.results.filter((r) => !r.pass).length : 0;
  const rows = (result?.results ?? []).map((r, i) => ({ id: String(i), ...r }));

  return (
    <VStack gap={4}>
      <VStack gap={2}>
        <Heading level={2}>{exercise.title}</Heading>
        <Markdown density="compact" headingLevelStart={3} contentWidth={780}>
          {exercise.prompt}
        </Markdown>
      </VStack>

      <TextArea
        ref={editor}
        label="Your code"
        description="Tab inserts four spaces. Press Escape, then Tab, to move focus out of the box."
        value={src}
        rows={14}
        hasSpellCheck={false}
        onChange={(v) => {
          dirty.current = true;
          setSrc(v);
        }}
      />

      <HStack gap={2}>
        <Button label="Run tests" variant="primary" isLoading={running} onClick={run} />
        <Button label={showHint ? 'Hide hint' : 'Show hint'} variant="ghost" onClick={() => setShowHint((s) => !s)} />
        <Button
          label="Start over"
          variant="ghost"
          onClick={() => {
            dirty.current = true;
            setSrc(exercise.starter);
            setResult(null);
          }}
        />
        <Button
          label={showSolution ? 'Hide solution' : 'Show solution'}
          variant="ghost"
          isDisabled={!result && !saved?.passed}
          onClick={() => setShowSolution((s) => !s)}
        />
      </HStack>
      {!result && !saved?.passed ? (
        <Text type="supporting" color="secondary">
          The solution unlocks after you run your code once. The first run loads Python and takes a few seconds.
        </Text>
      ) : null}

      {showHint ? (
        <Banner status="info" title="Hint" collapsible={false}>
          <Markdown density="compact" contentWidth={780}>
            {exercise.hint}
          </Markdown>
        </Banner>
      ) : null}

      {problem ? <Banner status="error" title="Could not run the tests" description={problem} collapsible={false} /> : null}

      {result ? (
        <VStack gap={3}>
          {result.error ? (
            <Banner status="error" title="Your code has an error" description={result.error} collapsible={false} />
          ) : result.ok ? (
            <Banner
              status="success"
              title={`All ${result.results.length} checks passed`}
              description="Commit this to GitHub, then move to the next exercise."
              collapsible={false}
            />
          ) : (
            <Banner
              status="error"
              title={`${failed} of ${result.results.length} checks failed`}
              description="Read the details column, fix your code and run again."
              collapsible={false}
            />
          )}
          {rows.length ? (
            <Table
              data={rows}
              idKey="id"
              density="compact"
              columns={[
                { key: 'label', header: 'Check' },
                {
                  key: 'pass',
                  header: 'Result',
                  renderCell: (r) => (
                    <HStack gap={1}>
                      <Icon icon={r.pass ? 'success' : 'error'} color={r.pass ? 'success' : 'error'} size="sm" />
                      <Text>{r.pass ? 'Pass' : 'Fail'}</Text>
                    </HStack>
                  ),
                },
                { key: 'msg', header: 'Details' },
              ]}
            />
          ) : null}
          {result.stdout ? <CodeBlock code={result.stdout} title="Output from your code" size="sm" /> : null}
        </VStack>
      ) : null}

      {showSolution ? <CodeBlock code={exercise.solution} language="python" title="One possible solution" /> : null}
    </VStack>
  );
}

function QuizTab({ day }: { day: Day }) {
  const progress = useProgress();
  const saved = progress.quiz[day.id];
  const [answers, setAnswers] = useState<number[]>(saved?.answers ?? day.quiz.map(() => -1));
  const [checked, setChecked] = useState(Boolean(saved));
  const total = day.quiz.length;
  const score = answers.filter((a, i) => a === day.quiz[i].answer).length;
  const allAnswered = answers.every((a) => a >= 0);

  return (
    <VStack gap={5}>
      {checked ? (
        <Banner
          status={score === total ? 'success' : 'info'}
          title={`You scored ${score} of ${total}`}
          description={score === total ? 'Perfect. Move on.' : 'Read the explanations below, then try again if you want.'}
          collapsible={false}
        />
      ) : null}
      {day.quiz.map((q, i) => {
        const right = answers[i] === q.answer;
        return (
          <VStack key={i} gap={2}>
            <Markdown density="compact" contentWidth={780}>
              {`**${i + 1}.** ${q.q}`}
            </Markdown>
            <RadioList
              label={`Question ${i + 1}`}
              isLabelHidden
              value={answers[i] >= 0 ? String(answers[i]) : ''}
              isDisabled={checked}
              onChange={(v) => setAnswers((prev) => prev.map((a, j) => (j === i ? Number(v) : a)))}
              status={
                checked
                  ? {
                      type: right ? 'success' : 'error',
                      message: right ? plain(q.why) : `Answer: ${q.options[q.answer]}. ${plain(q.why)}`,
                    }
                  : undefined
              }
            >
              {q.options.map((opt, j) => (
                <RadioListItem key={j} value={String(j)} label={opt} />
              ))}
            </RadioList>
          </VStack>
        );
      })}
      <HStack gap={2}>
        {!checked ? (
          <Button
            label="Check my answers"
            variant="primary"
            isDisabled={!allAnswered}
            onClick={() => {
              saveQuiz(day.id, score, total, answers);
              setChecked(true);
            }}
          />
        ) : (
          <Button
            label="Try again"
            onClick={() => {
              setAnswers(day.quiz.map(() => -1));
              setChecked(false);
            }}
          />
        )}
      </HStack>
    </VStack>
  );
}
