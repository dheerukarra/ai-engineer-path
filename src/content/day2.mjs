import { md, lecture, pset } from './util.mjs';

const raw = String.raw;

export default {
  id: 'd2',
  n: 2,
  date: 'Tue Dec 15',
  stage: 'python',
  title: 'Exceptions and file I/O',
  goal: 'Stop programs from crashing on bad input, and read and write files without looking anything up.',
  minutes: 150,
  plan: [
    {
      id: 'watch3',
      label: 'Watch CS50P Lecture 3 (Exceptions) at 1.25x. Type the examples.',
      min: 35,
      links: [{ label: 'Lecture 3: Exceptions', href: lecture(3) }],
    },
    {
      id: 'watch6',
      label: 'Watch CS50P Lecture 6 (File I/O) at 1.25x. Type the examples.',
      min: 35,
      links: [{ label: 'Lecture 6: File I/O', href: lecture(6) }],
    },
    { id: 'notes', label: 'Read the cheat sheet below once.', min: 10 },
    { id: 'ex', label: 'Solve the 5 coding exercises yourself.', min: 50, auto: 'exercises' },
    { id: 'quiz', label: 'Take the quiz.', min: 10, auto: 'quiz' },
    { id: 'git', label: 'Commit today’s code to GitHub.', min: 10 },
  ],
  extra: [
    { label: 'Optional extra practice: CS50P Problem Set 3', href: pset(3) },
    { label: 'Optional extra practice: CS50P Problem Set 6', href: pset(6) },
  ],
  notes: md(`
## Syntax cheat sheet

### try / except

~~~python
try:
    n = int(text)
except ValueError:             # catch the specific error you expect
    print("not a number")
else:
    print("worked")            # runs only when no exception happened
finally:
    print("always runs")       # cleanup
~~~

Raise your own error:

~~~python
if age < 0:
    raise ValueError("age cannot be negative")
~~~

Common exceptions: «ValueError» (bad value, like «int("abc")»), «TypeError» (wrong type), «KeyError» (missing dict key), «IndexError» (list index out of range), «ZeroDivisionError», «FileNotFoundError».

Never write a bare «except:». It hides real bugs. Name the error.

### Re-ask until the input is valid

~~~python
while True:
    try:
        n = int(input("Number: "))
    except ValueError:
        continue               # ask again
    if n > 0:
        break
~~~

### Files

~~~python
with open("notes.txt", "w") as f:    # "w" write (erases!), "a" append, "r" read
    f.write("hello\\n")               # write does not add a newline for you

with open("notes.txt") as f:         # default mode is "r"
    text = f.read()                  # whole file as one string

with open("notes.txt") as f:
    for line in f:                   # one line at a time
        print(line.strip())          # strip removes the trailing newline
~~~

«with» closes the file for you, even if an error happens. Always use it.

### CSV in one minute

~~~python
import csv
with open("scores.csv") as f:
    for row in csv.DictReader(f):    # each row is a dict keyed by the header
        print(row["name"], row["score"])
~~~

### Why this matters for AI engineering

API calls fail: bad network, bad JSON, rate limits. Real code wraps them in try/except and tells the user what went wrong. Files hold your data, prompts and logs.
`),
  quiz: [
    {
      q: md('What does «int("abc")» raise?'),
      options: ['TypeError', 'ValueError', 'KeyError', 'It returns 0'],
      answer: 1,
      why: md('The type is fine (a string) but the value cannot become an int, so it is a «ValueError».'),
    },
    {
      q: md('In «try / except / else», when does the «else» block run?'),
      options: [
        'Always',
        'Only when an exception happened',
        'Only when no exception happened',
        'Only if «finally» is missing',
      ],
      answer: 2,
      why: md('«else» runs after «try» finishes without raising. «finally» is the one that always runs.'),
    },
    {
      q: md('A file «log.txt» already has data. What does «open("log.txt", "w")» do?'),
      options: [
        'Adds to the end',
        'Opens it read-only',
        'Erases the contents and starts empty',
        'Raises FileExistsError',
      ],
      answer: 2,
      why: md('«"w"» truncates the file. Use «"a"» to append.'),
    },
    {
      q: md('What is the main problem with a bare «except:»?'),
      options: [
        'It is a syntax error',
        'It is slower',
        'It hides real bugs by catching everything',
        'It only works with files',
      ],
      answer: 2,
      why: md('Catch only the errors you expect, like «except ValueError:». Bare «except:» swallows typos and bugs too.'),
    },
    {
      q: md('Why use «with open(...) as f:» instead of plain «open(...)»?'),
      options: [
        'It is faster',
        'It closes the file automatically, even after an error',
        'It makes the file read-only',
        'It encodes the file as UTF-8',
      ],
      answer: 1,
      why: md('The context manager closes the file for you, so nothing leaks.'),
    },
    {
      q: md('What does «10 / 0» raise?'),
      options: ['ValueError', 'ArithmeticError only', 'ZeroDivisionError', 'It returns inf'],
      answer: 2,
      why: md('«ZeroDivisionError» (it is a kind of ArithmeticError, but you should catch the specific one).'),
    },
  ],
  exercises: [
    {
      id: 'd2-safeint',
      title: 'Safe int',
      prompt: md(
        'Write «safe_int(text, default=0)» that converts «text» to an int and **returns** it. If the text is not a valid integer, return «default» instead of crashing.\n\nExamples: «safe_int("42")» is 42, «safe_int("abc")» is 0, «safe_int("x", -1)» is -1.'
      ),
      hint: md('«try: return int(text)» and «except ValueError: return default».'),
      starter: raw`def safe_int(text, default=0):
    # your code here
    pass
`,
      solution: raw`def safe_int(text, default=0):
    try:
        return int(text)
    except ValueError:
        return default
`,
      tests: raw`f = fn("safe_int")
check('safe_int("42")', lambda: f("42"), 42)
check('safe_int("abc")', lambda: f("abc"), 0)
check('safe_int("x", -1)', lambda: f("x", -1), -1)
check('safe_int(" 7 ")', lambda: f(" 7 "), 7)
check('safe_int("3.5") is not an int', lambda: f("3.5", 99), 99)
`,
    },
    {
      id: 'd2-divide',
      title: 'Divide without crashing',
      prompt: md(
        'Write «divide(a, b)» that returns «a / b». If «b» is zero, return «None» instead of crashing.'
      ),
      hint: md('Catch «ZeroDivisionError».'),
      starter: raw`def divide(a, b):
    # your code here
    pass
`,
      solution: raw`def divide(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
`,
      tests: raw`f = fn("divide")
check("divide(6, 3)", lambda: f(6, 3), 2.0)
check("divide(1, 0) is None", lambda: f(1, 0), None)
check("divide(0, 5)", lambda: f(0, 5), 0.0)
check("divide(7, 2)", lambda: f(7, 2), 3.5)
`,
    },
    {
      id: 'd2-ask',
      title: 'Ask until valid',
      prompt: md(
        'Write «ask_number()» that keeps asking with the prompt «"Number: "» until the user types a **positive integer**. Then **return** it as an int.\n\nTyping text like «abc», or a number that is zero or negative, means ask again.'
      ),
      hint: md('«while True:» with «try: n = int(input("Number: "))», «except ValueError: continue», then «if n > 0: return n».'),
      starter: raw`def ask_number():
    # your code here
    pass
`,
      solution: raw`def ask_number():
    while True:
        try:
            n = int(input("Number: "))
        except ValueError:
            continue
        if n > 0:
            return n
`,
      tests: raw`res = {}

def go():
    res["v"] = fn("ask_number")()

out = feed(["abc", "-3", "0", "7"], go)
check("returns 7 after bad answers", lambda: res.get("v"), 7)
check("asked 4 times", lambda: out.count("Number: "), 4)
res.clear()
out = feed(["5"], go)
check("accepts a valid first answer", lambda: res.get("v"), 5)
check("asked once", lambda: out.count("Number: "), 1)
`,
    },
    {
      id: 'd2-files',
      title: 'Save and load lines',
      prompt: md(
        'Write two functions:\n\n- «save_lines(path, lines)»: write each string in «lines» to the file on its own line (this **replaces** the file).\n- «load_lines(path)»: return a list of the lines in the file, without the trailing newlines.\n\nIf the file does not exist, «load_lines» should let the «FileNotFoundError» happen.'
      ),
      hint: md('«with open(path, "w") as f:» and «f.write(line + "\\n")». To read: «[line.strip() for line in f]» or a normal loop with «append».'),
      starter: raw`def save_lines(path, lines):
    # your code here
    pass


def load_lines(path):
    # your code here
    pass
`,
      solution: raw`def save_lines(path, lines):
    with open(path, "w") as f:
        for line in lines:
            f.write(line + "\n")


def load_lines(path):
    with open(path) as f:
        return [line.strip() for line in f]
`,
      tests: raw`import os
p = "d2_lines.txt"
save = fn("save_lines")
load = fn("load_lines")
save(p, ["a", "b b", "c"])
check("file content", lambda: open(p).read(), "a\nb b\nc\n")
check("load_lines returns the list", lambda: load(p), ["a", "b b", "c"])
save(p, ["x"])
check("save_lines replaces the old content", lambda: load(p), ["x"])
check("missing file raises FileNotFoundError", lambda: raises(FileNotFoundError, lambda: load("no_such_file_d2.txt")), True)
if os.path.exists(p):
    os.remove(p)
`,
    },
    {
      id: 'd2-scores',
      title: 'Parse messy score lines',
      prompt: md(
        'Write «parse_scores(lines)». Each line looks like «"Sam,90"». **Return** a dictionary of name to int score.\n\nSkip any line that is bad: no comma, too many commas, or a score that is not a whole number. Remove extra spaces around names. If a name appears twice, the later line wins.\n\nExample: «parse_scores(["Sam,90", "Ana,x", "bad line", "Li, 75"])» returns «{"Sam": 90, "Li": 75}».'
      ),
      hint: md('For each line: «try:», «name, score = line.split(",")», then store «int(score)». «except ValueError: continue» handles both the unpacking error and the bad number.'),
      starter: raw`def parse_scores(lines):
    # your code here
    pass
`,
      solution: raw`def parse_scores(lines):
    scores = {}
    for line in lines:
        try:
            name, score = line.split(",")
            scores[name.strip()] = int(score)
        except ValueError:
            continue
    return scores
`,
      tests: raw`f = fn("parse_scores")
check("mixed good and bad lines", lambda: f(["Sam,90", "Ana,x", "bad line", "Li, 75"]), {"Sam": 90, "Li": 75})
check("later line wins", lambda: f(["A,1", "A,2"]), {"A": 2})
check("too many commas skipped", lambda: f(["A,1,2", "B,3"]), {"B": 3})
check("empty list", lambda: f([]), {})
`,
    },
  ],
};
