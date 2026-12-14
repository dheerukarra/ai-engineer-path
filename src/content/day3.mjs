import { md, lecture, pset } from './util.mjs';

const raw = String.raw;

export default {
  id: 'd3',
  n: 3,
  date: 'Wed Dec 16',
  stage: 'python',
  title: 'Libraries, JSON and calling APIs',
  goal: 'Import libraries, parse JSON, and call a real web API from Python. This is the base skill for every AI project.',
  minutes: 150,
  plan: [
    {
      id: 'watch4',
      label: 'Watch CS50P Lecture 4 (Libraries) at 1.25x. Type the examples.',
      min: 45,
      links: [{ label: 'Lecture 4: Libraries', href: lecture(4) }],
    },
    { id: 'notes', label: 'Read the cheat sheet below once.', min: 10 },
    {
      id: 'pc',
      label: 'On your PC: make a folder, create a venv, pip install requests, and run the GitHub API script from the cheat sheet. Print the name and public repo count for “octocat”.',
      min: 20,
    },
    { id: 'ex', label: 'Solve the 5 coding exercises yourself.', min: 45, auto: 'exercises' },
    { id: 'quiz', label: 'Take the quiz.', min: 10, auto: 'quiz' },
    { id: 'git', label: 'Commit today’s code to GitHub.', min: 10 },
  ],
  extra: [
    { label: 'Optional extra practice: CS50P Problem Set 4', href: pset(4) },
    { label: 'requests documentation', href: 'https://requests.readthedocs.io/' },
  ],
  notes: md(`
## Syntax cheat sheet

### Importing

~~~python
import random
random.randint(1, 6)            # 1 to 6, both included
random.choice(["a", "b"])

from statistics import mean, median
mean([1, 2, 3, 4])              # 2.5

import sys
sys.argv                        # command line arguments; sys.argv[0] is the script name
~~~

### Install packages in a virtual environment (Mac/Linux, then Windows)

~~~bash
python -m venv .venv
source .venv/bin/activate        # Windows: .venv\\Scripts\\activate
pip install requests
pip freeze > requirements.txt    # save the list of packages
pip install -r requirements.txt  # install them elsewhere
~~~

### JSON is just dictionaries and lists

~~~python
import json
data = json.loads('{"name": "Ada", "langs": ["py", "c"]}')   # string to Python
data["name"]                     # "Ada"
data["langs"][0]                 # "py"
json.dumps(data, indent=2)       # Python to string
with open("out.json", "w") as f:
    json.dump(data, f, indent=2)       # straight to a file
with open("out.json") as f:
    again = json.load(f)               # straight from a file
~~~

### Calling an API (this is Postman, in code)

~~~python
import requests

r = requests.get("https://api.github.com/users/octocat", timeout=10)
r.status_code          # 200 ok, 404 not found, 401 not allowed, 429 too many requests
r.raise_for_status()   # raises an error for 4xx and 5xx
data = r.json()        # response body as a dict or list
print(data["name"], data["public_repos"])

requests.post(url, json={"prompt": "hi"}, headers={"Authorization": "Bearer ..."})
~~~

Wrap network calls in try/except:

~~~python
try:
    r = requests.get(url, timeout=10)
    r.raise_for_status()
except requests.RequestException as e:
    print("request failed:", e)
~~~

### A script you can run from the terminal

~~~python
import sys
import requests

def main():
    if len(sys.argv) != 2:
        sys.exit("Usage: python github_info.py USERNAME")
    r = requests.get(f"https://api.github.com/users/{sys.argv[1]}", timeout=10)
    r.raise_for_status()
    data = r.json()
    print(data["name"], data["public_repos"])

main()
~~~

Run it: «python github_info.py octocat».

### Never put API keys in code

~~~python
import os
key = os.environ["OPENAI_API_KEY"]    # set in your terminal, never in the file
~~~

Add a «.env» file or «.venv» to «.gitignore». A leaked key on GitHub gets used by strangers within minutes.

### Testable code trick

Pass the function that makes the request into your function (as in exercise 5). Then tests can pass a fake instead of using the internet.
`),
  quiz: [
    {
      q: md('What can «random.randint(1, 6)» return?'),
      options: ['1 to 5', '1 to 6, including 6', '0 to 6', 'Only 1 or 6'],
      answer: 1,
      why: md('Unlike «range», «randint» includes both ends.'),
    },
    {
      q: md('What does «r.json()» give you in «requests»?'),
      options: [
        'A raw string',
        'A Python dict or list parsed from the response body',
        'The status code',
        'A file',
      ],
      answer: 1,
      why: md('It parses the JSON body into dicts and lists.'),
    },
    {
      q: md('An API answers with status code 404. What does it mean?'),
      options: ['Success', 'Not found', 'Not allowed (no key)', 'Too many requests'],
      answer: 1,
      why: md('404 not found, 401/403 not allowed, 429 too many requests, 5xx server problem.'),
    },
    {
      q: md('What does «r.raise_for_status()» do?'),
      options: [
        'Prints the status code',
        'Retries the request',
        'Raises an exception for 4xx and 5xx responses',
        'Closes the connection',
      ],
      answer: 2,
      why: md('It turns an error response into an exception that you can catch with «except requests.RequestException».'),
    },
    {
      q: md('You run «python script.py octocat». What is «sys.argv»?'),
      options: [
        '["octocat"]',
        '["script.py", "octocat"]',
        '["python", "script.py", "octocat"]',
        '"octocat"',
      ],
      answer: 1,
      why: md('«sys.argv[0]» is the script name, so the first argument is «sys.argv[1]».'),
    },
    {
      q: 'Where should an API key live?',
      options: [
        'Hard-coded at the top of your script',
        'In an environment variable (not committed to GitHub)',
        'In the README so teammates find it',
        'In a public gist',
      ],
      answer: 1,
      why: md('Read it with «os.environ["NAME"]». Keys committed to GitHub get stolen quickly.'),
    },
  ],
  exercises: [
    {
      id: 'd3-top',
      title: 'Top scorer from JSON text',
      prompt: md(
        'Write «top_name(json_text)». «json_text» is a JSON string holding a list of users, each like «{"name": "Sam", "score": 3}». **Return** the name of the user with the highest score. If the list is empty, return «None».'
      ),
      hint: md('«import json», «users = json.loads(json_text)», then «max(users, key=lambda u: u["score"])». Remember to handle the empty list first.'),
      starter: raw`import json


def top_name(json_text):
    # your code here
    pass
`,
      solution: raw`import json


def top_name(json_text):
    users = json.loads(json_text)
    if not users:
        return None
    best = max(users, key=lambda u: u["score"])
    return best["name"]
`,
      tests: raw`f = fn("top_name")
check("Ana has the top score", lambda: f('[{"name": "Sam", "score": 3}, {"name": "Ana", "score": 9}]'), "Ana")
check("single user", lambda: f('[{"name": "Li", "score": 1}]'), "Li")
check("empty list", lambda: f("[]"), None)
check("negative scores", lambda: f('[{"name": "A", "score": -5}, {"name": "B", "score": -2}]'), "B")
`,
    },
    {
      id: 'd3-names',
      title: 'Names from a nested response',
      prompt: md(
        'APIs return nested data. Write «extract_names(data)». «data» looks like:\n\n~~~python\n{"results": [{"name": {"first": "Ada", "last": "Lovelace"}}, ...]}\n~~~\n\n**Return** a list of full names like «["Ada Lovelace"]». If «"results"» is missing, return an empty list.'
      ),
      hint: md('Use «data.get("results", [])» so a missing key gives an empty list. Then «item["name"]["first"]» and «item["name"]["last"]».'),
      starter: raw`def extract_names(data):
    # your code here
    pass
`,
      solution: raw`def extract_names(data):
    names = []
    for item in data.get("results", []):
        n = item["name"]
        names.append(f"{n['first']} {n['last']}")
    return names
`,
      tests: raw`f = fn("extract_names")
data = {"results": [{"name": {"first": "Ada", "last": "Lovelace"}}, {"name": {"first": "Alan", "last": "Turing"}}]}
check("two people", lambda: f(data), ["Ada Lovelace", "Alan Turing"])
check("missing results", lambda: f({}), [])
check("empty results", lambda: f({"results": []}), [])
`,
    },
    {
      id: 'd3-url',
      title: 'Build a URL with a query string',
      prompt: md(
        'Write «build_url(base, params)» that returns «base» followed by «?» and the parameters, like «"https://api.x.com/users?q=cat&page=2"». If «params» is empty, return «base» unchanged.\n\nUse «urlencode» from «urllib.parse» so spaces and special characters are handled correctly.'
      ),
      hint: md('«from urllib.parse import urlencode». «urlencode({"q": "cat", "page": 2})» gives «"q=cat&page=2"».'),
      starter: raw`from urllib.parse import urlencode


def build_url(base, params):
    # your code here
    pass
`,
      solution: raw`from urllib.parse import urlencode


def build_url(base, params):
    if not params:
        return base
    return base + "?" + urlencode(params)
`,
      tests: raw`f = fn("build_url")
check("two params", lambda: f("https://api.x.com/users", {"q": "cat", "page": 2}), "https://api.x.com/users?q=cat&page=2")
check("spaces are encoded", lambda: f("https://api.x.com/s", {"q": "hello world"}), "https://api.x.com/s?q=hello+world")
check("no params", lambda: f("https://api.x.com/s", {}), "https://api.x.com/s")
`,
    },
    {
      id: 'd3-stats',
      title: 'Summary statistics',
      prompt: md(
        'Write «summary(nums)» that returns a dictionary with three keys: «"mean"» (rounded to 2 decimals), «"median"» and «"max"». Use the «statistics» module.\n\nExample: «summary([1, 2, 3, 4])» returns «{"mean": 2.5, "median": 2.5, "max": 4}».'
      ),
      hint: md('«from statistics import mean, median», then build the dict. «round(mean(nums), 2)».'),
      starter: raw`from statistics import mean, median


def summary(nums):
    # your code here
    pass
`,
      solution: raw`from statistics import mean, median


def summary(nums):
    return {"mean": round(mean(nums), 2), "median": median(nums), "max": max(nums)}
`,
      tests: raw`f = fn("summary")
check("1 2 3 4", lambda: f([1, 2, 3, 4]), {"mean": 2.5, "median": 2.5, "max": 4})
check("single value", lambda: f([5]), {"mean": 5, "median": 5, "max": 5})
check("rounding", lambda: f([1, 2, 2]), {"mean": 1.67, "median": 2, "max": 2})
`,
    },
    {
      id: 'd3-fetch',
      title: 'Fetch JSON with a fake-able request',
      prompt: md(
        'Write «fetch_json(get, url)». «get» is a function that takes a URL and returns a response object with «.status_code» and «.json()».\n\nCall «get(url)». If the status code is 200, **return** «response.json()». Otherwise **raise** «ValueError» with a message like «"HTTP 404"».\n\nIn real life you pass «requests.get». In tests we pass a fake. This is how you make network code testable.'
      ),
      hint: md('«response = get(url)», check «response.status_code != 200» and «raise ValueError(f"HTTP {response.status_code}")».'),
      starter: raw`def fetch_json(get, url):
    # your code here
    pass
`,
      solution: raw`def fetch_json(get, url):
    response = get(url)
    if response.status_code != 200:
        raise ValueError(f"HTTP {response.status_code}")
    return response.json()
`,
      tests: raw`class Fake:
    def __init__(self, code, data):
        self.status_code = code
        self._data = data

    def json(self):
        return self._data


f = fn("fetch_json")
check("200 returns the json", lambda: f(lambda url: Fake(200, {"ok": 1}), "u"), {"ok": 1})
check("404 raises ValueError", lambda: raises(ValueError, lambda: f(lambda url: Fake(404, {}), "u")), True)
check("500 raises ValueError", lambda: raises(ValueError, lambda: f(lambda url: Fake(500, {}), "u")), True)
check("passes the url to get", lambda: f(lambda url: Fake(200, {"url": url}), "http://x"), {"url": "http://x"})
`,
    },
  ],
};
