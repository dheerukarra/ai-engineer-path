/* Module worker. Runs Python in the browser (Pyodide) inside a Web Worker, so an infinite loop can be stopped
   by terminating the worker instead of freezing the page. The Pyodide files are served by this
   site itself from ./pyodide/ (copied there by scripts/copy-pyodide.mjs). */
import { loadPyodide } from './pyodide/pyodide.mjs';

let pyodide = null;
let harness = '';

async function boot() {
  pyodide = await loadPyodide({ indexURL: new URL('pyodide/', self.location.href).href });
  pyodide.runPython(harness); // defines run(student_code, test_code)
}

self.onmessage = async (event) => {
  const msg = event.data;
  try {
    if (msg.type === 'init') {
      harness = msg.harness;
      await boot();
      self.postMessage({ type: 'ready' });
    } else if (msg.type === 'run') {
      pyodide.globals.set('_student_code', msg.code);
      pyodide.globals.set('_test_code', msg.tests);
      const json = pyodide.runPython('import json\njson.dumps(run(_student_code, _test_code))');
      self.postMessage({ type: 'result', id: msg.id, result: JSON.parse(json) });
    }
  } catch (err) {
    self.postMessage({ type: 'error', id: msg.id, message: String(err && err.message ? err.message : err) });
  }
};
