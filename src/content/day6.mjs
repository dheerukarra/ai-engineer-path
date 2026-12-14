import { md, pset } from './util.mjs';

const raw = String.raw;

export default {
  id: 'd6',
  n: 6,
  date: 'Sat Dec 19',
  stage: 'python',
  title: 'Mini project: a GitHub info CLI',
  goal: 'Combine everything from the week into one small tool you push to GitHub. This is your first portfolio piece.',
  minutes: 180,
  plan: [
    { id: 'spec', label: 'Read the project spec below.', min: 10 },
    {
      id: 'p1',
      label: 'Create the folder, venv, requirements.txt and a .gitignore (.venv/, __pycache__/, data/).',
      min: 15,
    },
    {
      id: 'p2',
      label: 'Write fetch_user(get, username): returns the JSON dict or raises a clear error for 404 and network failures.',
      min: 30,
    },
    {
      id: 'p3',
      label: 'Write summarize(data) (returns a short text) and save_json(data, path). Wire them in main() with sys.argv.',
      min: 30,
    },
    {
      id: 'p4',
      label: 'Write at least 5 pytest tests using a fake get. Run pytest until green.',
      min: 30,
    },
    {
      id: 'p5',
      label: 'Write a README (what it does, how to run it, how to test it). Push to a new GitHub repo.',
      min: 15,
    },
    { id: 'ex', label: 'Solve the 2 exercises (they use today’s skills together).', min: 30, auto: 'exercises' },
    { id: 'quiz', label: 'Take the week review quiz.', min: 10, auto: 'quiz' },
  ],
  extra: [{ label: 'Optional extra practice: pick any CS50P problem set problem you skipped', href: pset(4) }],
  notes: md(`
## Project: github_info

A command line tool: «python github_info.py octocat» prints a short summary of a GitHub user and saves the raw JSON to «data/octocat.json».

### Folder layout

~~~
github-info/
  github_info.py
  test_github_info.py
  requirements.txt
  README.md
  .gitignore
~~~

### What the code should have

~~~python
def fetch_user(get, username):
    """Call get(url). Return the dict on 200. Raise ValueError('user not found') on 404,
    ValueError('HTTP <code>') on other errors."""

def summarize(data):
    """Return a short string such as: 'The Octocat - 8 public repos - 12000 followers'."""

def save_json(data, path):
    """Create the folder if needed and write the data as indented JSON."""

def main():
    """Read the username from sys.argv, call the functions, print the summary,
    and print friendly errors instead of tracebacks."""
~~~

Hints: «os.makedirs("data", exist_ok=True)» creates the folder. Pass «requests.get» (with a timeout, for example via a lambda) as «get» in «main()», and a fake in tests.

### Acceptance checklist

- Running without a username prints a usage message and exits.
- An unknown user prints a friendly message, not a traceback.
- A network failure prints a friendly message (catch «requests.RequestException»).
- «pytest» passes with at least: success, 404, 500, summarize output, save_json writes a file (use «tmp_path»).
- README explains setup in 4 steps or fewer.
- No keys or secrets in the code.

### Stretch (only if you have energy)

- Accept several usernames and print a table.
- Cache results in «data/» and skip the network if the file is fresh.
- Use «argparse» instead of «sys.argv».
- Show the rate limit from the response headers.

### Git commands

~~~bash
git init
git add .
git commit -m "github-info CLI with tests"
git branch -M main
git remote add origin https://github.com/YOUR_NAME/github-info.git
git push -u origin main
~~~

### Do it without AI first

Write each function yourself. When you are stuck for 20 minutes, paste your code and the error to an assistant and ask for an explanation, not a rewrite.
`),
  quiz: [
    {
      q: md('Which loop prints key and value of a dictionary «d»?'),
      options: [
        'for k, v in d: ...',
        'for k, v in d.items(): ...',
        'for k, v in d.values(): ...',
        'for k, v in enumerate(d.keys(), d.values()): ...',
      ],
      answer: 1,
      why: md('«.items()» gives key/value pairs.'),
    },
    {
      q: md('A function has no «return» statement. What does calling it give back?'),
      options: ['0', '""', 'None', 'An error'],
      answer: 2,
      why: 'Every function returns None unless you return something.',
    },
    {
      q: md('Which is the best way to catch a bad number typed by a user?'),
      options: [
        'try: int(x) except: pass',
        'try: int(x) except ValueError: ...',
        'if int(x) == ValueError: ...',
        'assert int(x)',
      ],
      answer: 1,
      why: 'Catch the specific error you expect.',
    },
    {
      q: md('What does «open("data.json", "a")» do?'),
      options: [
        'Reads the file',
        'Erases the file and writes',
        'Appends to the end of the file',
        'Opens it in binary',
      ],
      answer: 2,
      why: md('«"a"» appends, «"w"» overwrites, «"r"» reads.'),
    },
    {
      q: md('An API returns JSON text. Which call turns that string into a Python dict?'),
      options: ['json.dumps(text)', 'json.loads(text)', 'str(text)', 'dict(text)'],
      answer: 1,
      why: md('«loads» (load string) parses; «dumps» (dump string) produces text.'),
    },
    {
      q: md('In a method definition, what must the first parameter be?'),
      options: ['this', 'self (by convention)', 'cls always', 'No parameter'],
      answer: 1,
      why: md('Python passes the instance automatically as the first argument.'),
    },
    {
      q: 'You pass the HTTP-calling function into your function instead of calling requests directly. What is the benefit?',
      options: [
        'It runs faster',
        'Tests can pass a fake, so they do not need the internet',
        'It avoids needing JSON',
        'It hides errors',
      ],
      answer: 1,
      why: 'This is called dependency injection and it makes code testable.',
    },
    {
      q: 'Which should never be committed to GitHub?',
      options: ['README.md', 'requirements.txt', 'Your API key or a .env file', 'Your tests'],
      answer: 2,
      why: 'Keep secrets in environment variables and add .env and .venv to .gitignore.',
    },
  ],
  exercises: [
    {
      id: 'd6-load',
      title: 'Load scores from a file',
      prompt: md(
        'Write «load_scores(path)». The file has lines like «Sam,90». **Return** a dictionary of name to int score. Skip blank lines and bad lines (wrong number of commas, or a score that is not a whole number). If a name appears twice, keep the **higher** score.\n\nIf the file does not exist, return an empty dictionary instead of crashing.'
      ),
      hint: md('Wrap «open(path)» in «try / except FileNotFoundError: return {}». Inside the loop use «try / except ValueError: continue» as in Day 2.'),
      starter: raw`def load_scores(path):
    # your code here
    pass
`,
      solution: raw`def load_scores(path):
    scores = {}
    try:
        with open(path) as f:
            for line in f:
                try:
                    name, score = line.strip().split(",")
                    value = int(score)
                except ValueError:
                    continue
                name = name.strip()
                if name not in scores or value > scores[name]:
                    scores[name] = value
    except FileNotFoundError:
        return {}
    return scores
`,
      tests: raw`import os
p = "d6_scores.txt"
with open(p, "w") as f:
    f.write("Sam,90\n\nAna,x\nbad\nLi, 75\nSam,95\nSam,80\nA,1,2\n")
f = fn("load_scores")
check("mixed file", lambda: f(p), {"Sam": 95, "Li": 75})
check("missing file gives {}", lambda: f("no_such_file_d6.txt"), {})
os.remove(p)
`,
    },
    {
      id: 'd6-board',
      title: 'A Leaderboard class',
      prompt: md(
        'Write a class «Leaderboard» with:\n\n- «add(name, score)»: remember the **best** score for each name\n- «top(n)»: return a list of «(name, score)» tuples for the best «n» players, highest score first. If scores tie, order by name (A before B).\n- «len(board)»: number of different players'
      ),
      hint: md('Keep a dict «self.scores». In «top», use «sorted(self.scores.items(), key=lambda item: (-item[1], item[0]))» and slice with «[:n]».'),
      starter: raw`class Leaderboard:
    # your code here
    pass
`,
      solution: raw`class Leaderboard:
    def __init__(self):
        self.scores = {}

    def add(self, name, score):
        if name not in self.scores or score > self.scores[name]:
            self.scores[name] = score

    def top(self, n):
        ranked = sorted(self.scores.items(), key=lambda item: (-item[1], item[0]))
        return ranked[:n]

    def __len__(self):
        return len(self.scores)
`,
      tests: raw`Leaderboard = fn("Leaderboard")
b = Leaderboard()
b.add("Sam", 5)
b.add("Ana", 9)
b.add("Sam", 7)
b.add("Sam", 3)
check("best score per player", lambda: b.top(2), [("Ana", 9), ("Sam", 7)])
check("top(1)", lambda: b.top(1), [("Ana", 9)])
check("top bigger than players", lambda: len(b.top(10)), 2)
check("len counts players", lambda: len(b), 2)
t = Leaderboard()
t.add("B", 5)
t.add("A", 5)
check("ties ordered by name", lambda: t.top(2), [("A", 5), ("B", 5)])
check("empty board", lambda: Leaderboard().top(3), [])
`,
    },
  ],
};
