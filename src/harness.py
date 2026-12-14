"""Test harness shared by the browser (Pyodide worker) and scripts/verify.mjs.

run(user_code, test_code) -> dict with keys: ok, error, results, stdout
Test code can use: ns (student's globals), check, fn, printed, feed, raises.
"""
import builtins
import contextlib
import io
import traceback


def _fmt(e):
    if isinstance(e, SyntaxError):
        return "SyntaxError: %s (line %s)" % (e.msg, e.lineno)
    tb = traceback.extract_tb(e.__traceback__)
    line = ""
    for frame in reversed(tb):
        if frame.filename == "your_code.py":
            line = " (line %s)" % frame.lineno
            break
    return "%s: %s%s" % (type(e).__name__, e, line)


def run(user_code, test_code):
    results = []
    ns = {"__name__": "student"}
    out = io.StringIO()
    try:
        with contextlib.redirect_stdout(out):
            exec(compile(user_code, "your_code.py", "exec"), ns)
    except BaseException as e:  # noqa: BLE001 - student code can raise anything
        return {"ok": False, "error": _fmt(e), "results": [], "stdout": out.getvalue()}

    def fn(name):
        if name not in ns:
            raise NameError("Define %s(...) in your code" % name)
        return ns[name]

    def check(label, thunk, expected):
        try:
            actual = thunk()
        except BaseException as e:  # noqa: BLE001
            results.append({"label": label, "pass": False, "msg": _fmt(e)})
            return
        ok = actual == expected
        msg = "" if ok else "expected %r, got %r" % (expected, actual)
        results.append({"label": label, "pass": ok, "msg": msg})

    def printed(func, *args, **kwargs):
        buf = io.StringIO()
        with contextlib.redirect_stdout(buf):
            func(*args, **kwargs)
        return buf.getvalue()

    def feed(inputs, func, *args, **kwargs):
        """Run func with input() answering from the list; return what it printed."""
        queue = list(inputs)
        real_input = builtins.input

        def fake_input(prompt=""):
            print(prompt, end="")
            if not queue:
                raise EOFError("input() called more times than expected")
            return queue.pop(0)

        builtins.input = fake_input
        try:
            return printed(func, *args, **kwargs)
        finally:
            builtins.input = real_input

    def raises(exc, thunk):
        try:
            thunk()
        except exc:
            return True
        except BaseException:  # noqa: BLE001
            return False
        return False

    t_ns = {
        "ns": ns,
        "check": check,
        "fn": fn,
        "printed": printed,
        "feed": feed,
        "raises": raises,
    }
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            exec(compile(test_code, "tests.py", "exec"), t_ns)
    except BaseException as e:  # noqa: BLE001
        results.append({"label": "tests crashed", "pass": False, "msg": _fmt(e)})
    ok = bool(results) and all(r["pass"] for r in results)
    return {"ok": ok, "error": "", "results": results, "stdout": out.getvalue()}
