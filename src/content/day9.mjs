import { md } from './util.mjs';

const raw = String.raw;

export default {
  id: 'd9',
  n: 9,
  date: 'Tue Dec 22',
  stage: 'llm',
  title: 'Run the tests and score them (the core of Project 1)',
  goal: 'Take model-written tests, run them against a correct function and against buggy copies, and compute a catch rate. This number is the heart of your first portfolio project.',
  minutes: 150,
  plan: [
    {
      id: 'read',
      label: 'Read Hamel Husain’s post on evals. Focus on why you look at real outputs and measure them. You will use the idea today.',
      min: 20,
      links: [{ label: 'Your AI product needs evals', href: 'https://hamel.dev/blog/posts/evals/' }],
    },
    { id: 'notes', label: 'Read the cheat sheet below once.', min: 10 },
    {
      id: 'design',
      label: 'On paper: pick 3 small functions (for example is_leap_year, fizzbuzz, is_palindrome). For each, write the correct version and 3 buggy versions with different bugs (off by one, wrong operator, missing edge case).',
      min: 25,
    },
    {
      id: 'pc',
      label: 'On your PC: write run_project.py. For each function: ask the model for test cases (your Day 8 code), turn them into assert lines, run them against the correct version and each buggy version in a subprocess with a timeout, and print a table of catch rates.',
      min: 60,
    },
    {
      id: 'ex',
      label: 'Solve the 3 exercises. They are the extract, run and score functions of your project.',
      min: 25,
      auto: 'exercises',
    },
    { id: 'quiz', label: 'Take the quiz.', min: 10, auto: 'quiz' },
  ],
  extra: [],
  notes: md(`
## Project 1: do LLM-written tests actually catch bugs?

Everyone says “let the AI write your tests”. Almost nobody measures whether those tests are any good. You will. That is an **eval**, and it is the skill your testing background gives you.

### The experiment

1. Take a function with a **known-correct** version.
2. Make several **buggy** versions (mutants), each with one bug.
3. Ask the model to write tests from the spec only (it never sees the code).
4. Keep only tests that pass on the correct version. A test that fails on correct code is itself wrong.
5. Run the kept tests on every buggy version. A bug is **caught** if at least one kept test fails.
6. **Catch rate** = caught bugs / total bugs.

Then change the prompt and measure again. That comparison is your result.

### Turning cases into asserts

~~~python
case = {"args": [2024], "expected": True}
line = f"assert is_leap_year(*{case['args']!r}) == {case['expected']!r}"
~~~

### Running untrusted code

Model-written code is untrusted. Never exec it in your main program with your keys in the environment. Run it in a **subprocess with a timeout**:

~~~python
import subprocess, sys, tempfile, pathlib

def run_file(code, timeout=5):
    with tempfile.TemporaryDirectory() as d:
        p = pathlib.Path(d) / "t.py"
        p.write_text(code)
        r = subprocess.run([sys.executable, str(p)], capture_output=True, timeout=timeout, text=True)
        return r.returncode == 0
~~~

Catch «subprocess.TimeoutExpired» and count it as a failure (an infinite loop is a failed test). The exercises below use plain «exec» because they run in your browser with fake, safe code.

### Pulling code out of a reply

Models put code in fenced blocks. You need the text between the fences, and sometimes the word «python» right after the opening fence.

### Reporting

Print a small table: function, prompt version, valid tests, bugs caught, catch rate. Save it as a CSV. In the README, show before and after for each prompt version.
`),
  quiz: [
    {
      q: md('A model-written test fails on the **correct** version of the function. What should your tool do with that test?'),
      options: [
        'Count it as a caught bug',
        'Drop it, because the test itself is wrong',
        'Fix the correct function',
        'Run it again at a higher temperature',
      ],
      answer: 1,
      why: md('A test that fails on correct code is a bad test. Counting it would make every bug look “caught” and inflate the score.'),
    },
    {
      q: md('Why run model-written code in a subprocess with a timeout?'),
      options: [
        'It runs faster',
        'It isolates untrusted code and stops infinite loops',
        'Subprocesses cannot raise errors',
        'It is required by pytest',
      ],
      answer: 1,
      why: md('The code is untrusted. A subprocess keeps it away from your main program’s secrets, and the timeout ends hangs.'),
    },
    {
      q: md('You have 4 buggy versions. The tests fail on 3 of them. What is the catch rate?'),
      options: ['0.25', '0.5', '0.75', '3.0'],
      answer: 2,
      why: md('Caught / total = 3 / 4 = 0.75.'),
    },
    {
      q: md('You change the prompt and the catch rate goes from 0.50 to 0.67 on one function. What is the honest conclusion?'),
      options: [
        'The new prompt is proven better',
        'It might be better, but one function and one run is too little evidence. Test more functions and repeat runs',
        'The old prompt was wrong',
        'Catch rate cannot be compared',
      ],
      answer: 1,
      why: md('Models vary run to run. A small sample can move by chance. Use several functions and several runs before claiming an improvement.'),
    },
    {
      q: md('Why does the model write tests from the spec only, without seeing the code?'),
      options: [
        'To save tokens',
        'So the tests check the intended behavior and do not just copy what the code does, bugs included',
        'Because models cannot read code',
        'It is a provider rule',
      ],
      answer: 1,
      why: md('If the model sees buggy code, it may write tests that match the bug. A spec-only test checks intent.'),
    },
  ],
  exercises: [
    {
      id: 'd9-extract',
      title: 'Extract the code block',
      prompt: md(
        'Write «extract_code(text)». A model reply may contain a fenced code block (three backticks, then optionally the word «python», the code, and three backticks again).\n\n**Return** the code inside the **first** block, with surrounding whitespace removed and without the word «python». If there is no complete block, return «""».'
      ),
      hint: md('Build the fence with «chr(96) * 3». «text.split(fence)» gives parts: the first fenced block is «parts[1]». If it starts with «"python"», cut that word off. Then «.strip()». If «len(parts) < 3» there is no complete block.'),
      starter: raw`def extract_code(text):
    # your code here
    pass
`,
      solution: raw`def extract_code(text):
    fence = chr(96) * 3
    parts = text.split(fence)
    if len(parts) < 3:
        return ""
    block = parts[1]
    if block.startswith("python"):
        block = block[len("python"):]
    return block.strip()
`,
      tests: raw`f = fn("extract_code")
T = chr(96) * 3
check("python block", lambda: f("Here:\n" + T + "python\nx = 1\n" + T + "\nDone"), "x = 1")
check("block without a language", lambda: f(T + "\nprint(2)\n" + T), "print(2)")
check("two blocks, first wins", lambda: f(T + "python\na\n" + T + " and " + T + "python\nb\n" + T), "a")
check("no block", lambda: f("just words"), "")
check("unfinished block", lambda: f(T + "python\nx = 1"), "")
check("keeps inner indentation", lambda: f(T + "python\ndef g():\n    return 1\n" + T), "def g():\n    return 1")
`,
    },
    {
      id: 'd9-run',
      title: 'Run the asserts',
      prompt: md(
        'Write «run_asserts(source, asserts)». «source» is Python code (a function definition). «asserts» is a list of strings like «"assert is_even(2)"».\n\nFor **each** assert: run «source» and then the assert in a fresh dictionary namespace (use «exec»). If it finishes with no exception it **passed**. Any exception, including «AssertionError» or an error in «source», counts as **failed**.\n\n**Return** «{"passed": <count>, "failed": <count>}».\n\n(Real projects run this in a subprocess with a timeout. Here we use «exec» on safe code.)'
      ),
      hint: md('Loop over «asserts». For each: «ns = {}», then inside «try:» do «exec(source, ns)» and «exec(line, ns)», count a pass; «except Exception:» count a fail.'),
      starter: raw`def run_asserts(source, asserts):
    # your code here
    pass
`,
      solution: raw`def run_asserts(source, asserts):
    passed = 0
    failed = 0
    for line in asserts:
        ns = {}
        try:
            exec(source, ns)
            exec(line, ns)
            passed += 1
        except Exception:
            failed += 1
    return {"passed": passed, "failed": failed}
`,
      tests: raw`f = fn("run_asserts")
good = "def is_even(n):\n    return n % 2 == 0"
bad = "def is_even(n):\n    return True"
check("all pass on the good version", lambda: f(good, ["assert is_even(2)", "assert not is_even(3)"]), {"passed": 2, "failed": 0})
check("one fails on the buggy version", lambda: f(bad, ["assert is_even(2)", "assert not is_even(3)"]), {"passed": 1, "failed": 1})
check("no asserts", lambda: f(good, []), {"passed": 0, "failed": 0})
check("broken source fails everything", lambda: f("def is_even(n:", ["assert 1 == 1", "assert 2 == 2"]), {"passed": 0, "failed": 2})
check("an error in the assert is a fail", lambda: f(good, ["assert missing_name(1)"]), {"passed": 0, "failed": 1})
`,
    },
    {
      id: 'd9-catch',
      title: 'Catch rate',
      prompt: md(
        'The starter already has a helper «_passes(source, line)» that returns «True» if the assert passes on that source. Write «catch_rate(asserts, good_src, buggy_srcs)».\n\n1. Keep only the asserts that **pass on «good_src»** (the others are bad tests).\n2. A buggy version is **caught** if at least one kept assert **fails** on it.\n3. **Return** caught / total buggy versions, rounded to 2 decimals.\n\nIf there are no buggy versions, or no kept asserts, the rate is «0.0».'
      ),
      hint: md('«valid = [a for a in asserts if _passes(good_src, a)]». Then for each buggy source: «any(not _passes(bad, a) for a in valid)». Count the «True»s and divide. Check the empty cases first.'),
      starter: raw`def _passes(source, line):
    ns = {}
    try:
        exec(source, ns)
        exec(line, ns)
        return True
    except Exception:
        return False


def catch_rate(asserts, good_src, buggy_srcs):
    # your code here
    pass
`,
      solution: raw`def _passes(source, line):
    ns = {}
    try:
        exec(source, ns)
        exec(line, ns)
        return True
    except Exception:
        return False


def catch_rate(asserts, good_src, buggy_srcs):
    valid = [a for a in asserts if _passes(good_src, a)]
    if not buggy_srcs or not valid:
        return 0.0
    caught = 0
    for bad in buggy_srcs:
        if any(not _passes(bad, a) for a in valid):
            caught += 1
    return round(caught / len(buggy_srcs), 2)
`,
      tests: raw`f = fn("catch_rate")
good = "def is_even(n):\n    return n % 2 == 0"
bug1 = "def is_even(n):\n    return n % 2 == 1"
bug2 = "def is_even(n):\n    return True"
bug3 = "def is_even(n):\n    return n % 2 == 0 or n == 7"
asserts = ["assert is_even(2)", "assert not is_even(3)", "assert is_even(2) == 3"]
check("catches 2 of 3 bugs (bad test ignored)", lambda: f(asserts, good, [bug1, bug2, bug3]), 0.67)
check("a test that fails on good code must not count", lambda: f(["assert is_even(2) == 3"], good, [bug3]), 0.0)
check("a test for the missed bug catches all", lambda: f(asserts + ["assert not is_even(7)"], good, [bug1, bug2, bug3]), 1.0)
check("no buggy versions", lambda: f(asserts, good, []), 0.0)
check("no asserts", lambda: f([], good, [bug1]), 0.0)
`,
    },
  ],
};
