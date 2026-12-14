import harness from '../harness.py?raw';

export type CheckResult = { label: string; pass: boolean; msg: string };
export type RunResult = { ok: boolean; error: string; results: CheckResult[]; stdout: string };

type Pending = { resolve: (r: RunResult) => void; reject: (e: Error) => void };

let worker: Worker | null = null;
let ready: Promise<void> | null = null;
let seq = 0;
const pending = new Map<number, Pending>();

function boot(): Promise<void> {
  const w = new Worker(`${import.meta.env.BASE_URL}py-worker.js`, { type: 'module' });
  worker = w;
  ready = new Promise<void>((resolve, reject) => {
    w.onmessage = (event: MessageEvent) => {
      const m = event.data as { type: string; id?: number; result?: RunResult; message?: string };
      if (m.type === 'ready') {
        resolve();
      } else if (m.type === 'result' && m.id !== undefined) {
        pending.get(m.id)?.resolve(m.result as RunResult);
        pending.delete(m.id);
      } else if (m.type === 'error') {
        if (m.id === undefined) reject(new Error(m.message));
        else {
          pending.get(m.id)?.reject(new Error(m.message));
          pending.delete(m.id);
        }
      }
    };
    w.onerror = (event) => reject(new Error(event.message || 'The Python worker failed to start'));
    w.postMessage({ type: 'init', harness });
  });
  return ready;
}

function reset() {
  worker?.terminate();
  worker = null;
  ready = null;
}

/** Start loading Python in the background (call when the exercises tab opens). */
export function warmUp() {
  if (!ready) boot().catch(reset);
}

export async function runExercise(code: string, tests: string, timeoutMs = 8000): Promise<RunResult> {
  if (!ready) boot().catch(() => undefined);
  try {
    await ready;
  } catch (e) {
    reset();
    throw new Error(
      'Python could not load in your browser. Reload the page once. If it still fails, try another browser. ' +
        (e instanceof Error ? e.message : '')
    );
  }
  const id = ++seq;
  return new Promise<RunResult>((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      reset(); // a stuck loop can only be stopped by killing the worker
      resolve({
        ok: false,
        error: `Stopped after ${timeoutMs / 1000} seconds. Does your code have a loop that never ends?`,
        results: [],
        stdout: '',
      });
    }, timeoutMs);
    pending.set(id, {
      resolve: (r) => {
        clearTimeout(timer);
        resolve(r);
      },
      reject: (e) => {
        clearTimeout(timer);
        reject(e);
      },
    });
    worker?.postMessage({ type: 'run', id, code, tests });
  });
}
