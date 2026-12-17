import { md } from './util.mjs';

const raw = String.raw;

export default {
  id: 'd8',
  n: 8,
  date: 'Mon Dec 21',
  stage: 'llm',
  title: 'Prompts that return data you can use',
  goal: 'Make the model answer in a fixed JSON shape, parse it, and check it. Today you get the model to write test cases for a function.',
  minutes: 150,
  plan: [
    {
      id: 'tutorial',
      label: 'Do the first chapters of Anthropic’s free interactive prompt tutorial (the ideas apply to any model). Stop after 40 minutes.',
      min: 40,
      links: [
        {
          label: 'Anthropic prompt engineering interactive tutorial',
          href: 'https://github.com/anthropics/prompt-eng-interactive-tutorial',
        },
      ],
    },
    { id: 'notes', label: 'Read the cheat sheet below once.', min: 10 },
    {
      id: 'pc',
      label: 'On your PC: write gen_cases.py. Give it the spec of one small function (for example “is_leap_year(year)”). Ask the model for 6 test cases as JSON with “args” and “expected”. Parse the reply and print the cases. If the JSON is broken, retry once.',
      min: 45,
    },
    {
      id: 'ex',
      label: 'Solve the 3 exercises. They are the parser, the checker and the prompt builder for your project.',
      min: 40,
      auto: 'exercises',
    },
    { id: 'quiz', label: 'Take the quiz.', min: 10, auto: 'quiz' },
  ],
  extra: [
    { label: 'Hamel Husain: Your AI product needs evals (read before Day 9)', href: 'https://hamel.dev/blog/posts/evals/' },
  ],
  notes: md(`
## Getting data out of a model

A model writes text. Your program needs data. The bridge is a prompt that says exactly what shape to return, plus code that **checks** what came back. Never trust the shape.

### A prompt that works

~~~text
You write test cases for Python functions.
Return ONLY JSON, no other text, in this shape:
{"cases": [{"args": [1, 2], "expected": 3}]}

Spec: add(a, b) returns the sum of a and b.
~~~

Why it works: a role, one clear output format, an example of the shape, and the actual task last.

### Few-shot: show, don't describe

Give 1 to 3 finished examples before the real task. Models copy the pattern.

~~~text
Spec: double(n) returns n times 2
Answer: {"cases": [{"args": [2], "expected": 4}]}

Spec: is_even(n) returns True when n is even
Answer:
~~~

### Parse defensively

~~~python
import json

def parse(text):
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return None
~~~

Models often wrap JSON in a markdown fence or add a sentence before it. Strip that first, or find the first «{» and the last «}».

### Check the shape, then retry

1. Parse. If it fails, ask again once (maybe with “Your last answer was not valid JSON. Return only JSON.”).
2. Validate: right keys, right types.
3. If it still fails, log it and move on. Do not crash the whole run.

### Built-in help

Most providers also offer a “JSON mode” or a way to pass a schema so the shape is enforced. Look for “structured outputs” in your provider’s docs. Even with it on, keep your own check: it is cheap.

### Prompt habits

- Put the task last and the rules first.
- Say what to do, not only what to avoid.
- Keep every prompt version in git. A prompt is code.
- Change one thing at a time, so you know what helped. (You will measure this on Day 11.)
`),
  quiz: [
    {
      q: md('The model’s reply is a sentence followed by a JSON block. What should your code do first?'),
      options: [
        'Pass the whole reply to «json.loads» and hope',
        'Extract the JSON part, then parse it, and handle failure',
        'Increase the temperature',
        'Throw the reply away and crash',
      ],
      answer: 1,
      why: md('Models add chatter. Pull out the JSON, parse it, and have a plan for when that fails.'),
    },
    {
      q: md('Why show the model one or two finished examples (few-shot) in the prompt?'),
      options: [
        'It makes the call cheaper',
        'Models copy the pattern, so the output shape becomes more consistent',
        'It lets you skip validation',
        'It changes the model’s weights permanently',
      ],
      answer: 1,
      why: md('Examples pin down the format better than a description. They do not change the model and do not replace validation.'),
    },
    {
      q: md('JSON parses fine but is missing the «"expected"» key. What caught the problem?'),
      options: [
        '«json.loads» raised an error',
        'Nothing yet. You need a validation step for the shape',
        'The provider’s API guarantees the keys',
        'Setting temperature to 0',
      ],
      answer: 1,
      why: md('Valid JSON is not the same as the right JSON. Validate keys and types yourself.'),
    },
    {
      q: md('You change the prompt, the model, and the temperature at once, and results improve. What is the problem?'),
      options: [
        'None, improvement is improvement',
        'You do not know which change helped',
        'Temperature cannot be changed with the prompt',
        'You must always change the model first',
      ],
      answer: 1,
      why: md('Change one thing at a time and measure, or you cannot learn from the result.'),
    },
    {
      q: md('Where should the actual task go in a long prompt?'),
      options: [
        'Last, after the rules and examples',
        'In the middle, hidden for security',
        'Anywhere, order never matters',
        'In a separate API key',
      ],
      answer: 0,
      why: md('Rules and examples first, then the task, is a reliable layout. Order can matter, so keep it consistent and test it.'),
    },
  ],
  exercises: [
    {
      id: 'd8-parse',
      title: 'Parse a model reply',
      prompt: md(
        'Write «parse_json_reply(text)». «text» is what a model sent back. It may be plain JSON, JSON inside a markdown fence, or JSON with a sentence before or after it.\n\n**Return** the parsed value (a dict or a list). If there is no valid JSON, return «None».\n\nExamples:\n- «\'{"a": 1}\'» returns «{"a": 1}»\n- «"Sure! Here you go: {\\"a\\": 1} Hope that helps."» returns «{"a": 1}»'
      ),
      hint: md('Try «json.loads(text.strip())» first. If it fails, find the first «{» or «[» and the last «}» or «]» and try to parse that slice. Strip fence lines that start with three backticks. Return «None» if everything fails.'),
      starter: raw`import json


def parse_json_reply(text):
    # your code here
    pass
`,
      solution: raw`import json


def parse_json_reply(text):
    text = text.strip()
    lines = [ln for ln in text.splitlines() if not ln.strip().startswith(chr(96) * 3)]
    text = "\n".join(lines).strip()
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass
    starts = [i for i in (text.find("{"), text.find("[")) if i != -1]
    ends = [i for i in (text.rfind("}"), text.rfind("]")) if i != -1]
    if not starts or not ends:
        return None
    try:
        return json.loads(text[min(starts):max(ends) + 1])
    except json.JSONDecodeError:
        return None
`,
      tests: raw`f = fn("parse_json_reply")
T = chr(96) * 3
check("plain JSON", lambda: f('{"a": 1}'), {"a": 1})
check("fenced JSON", lambda: f(T + 'json\n{"a": 1}\n' + T), {"a": 1})
check("sentence before and after", lambda: f('Sure! Here you go: {"a": [1, 2]} Hope that helps.'), {"a": [1, 2]})
check("a list", lambda: f('[1, 2, 3]'), [1, 2, 3])
check("no JSON at all", lambda: f("I cannot do that."), None)
check("broken JSON", lambda: f('{"a": 1,'), None)
`,
    },
    {
      id: 'd8-validate',
      title: 'Validate the test cases',
      prompt: md(
        'Write «validate_cases(data)». The model was asked for «{"cases": [{"args": [...], "expected": ...}, ...]}». **Return a list of error strings**, one per problem. Return an empty list when all is fine.\n\nProblems to report (one error each):\n- «data» is not a dict, or has no «"cases"» key (stop there: just 1 error)\n- «"cases"» is not a list (just 1 error)\n- a case is not a dict, or is missing «"args"» or «"expected"», or «"args"» is not a list (1 error per bad case)\n\nThe exact wording of the messages does not matter. The count does.'
      ),
      hint: md('Check the outer shape first and «return» early. Then «for i, case in enumerate(data["cases"]):» and append one message per bad case, for example «f"case {i} is bad"».'),
      starter: raw`def validate_cases(data):
    # your code here
    pass
`,
      solution: raw`def validate_cases(data):
    if not isinstance(data, dict) or "cases" not in data:
        return ["data must be a dict with a 'cases' key"]
    cases = data["cases"]
    if not isinstance(cases, list):
        return ["'cases' must be a list"]
    errors = []
    for i, case in enumerate(cases):
        if (
            not isinstance(case, dict)
            or "args" not in case
            or "expected" not in case
            or not isinstance(case["args"], list)
        ):
            errors.append(f"case {i} is not valid")
    return errors
`,
      tests: raw`f = fn("validate_cases")
good = {"cases": [{"args": [1], "expected": 2}, {"args": [], "expected": None}]}
check("valid data has no errors", lambda: len(f(good)), 0)
check("not a dict", lambda: len(f([1, 2])), 1)
check("missing cases key", lambda: len(f({"other": 1})), 1)
check("cases is not a list", lambda: len(f({"cases": "x"})), 1)
check("one bad case (missing expected)", lambda: len(f({"cases": [{"args": [1]}]})), 1)
check("two bad cases", lambda: len(f({"cases": [{"args": 1, "expected": 1}, 5, {"args": [1], "expected": 1}]})), 2)
check("returns a list", lambda: isinstance(f(good), list), True)
`,
    },
    {
      id: 'd8-prompt',
      title: 'Build a few-shot prompt',
      prompt: md(
        'Write «build_prompt(spec, examples)». «examples» is a list of «(spec, answer)» pairs.\n\n**Return** one string. For every example write two lines and then a blank line:\n\n~~~\nSpec: <example spec>\nAnswer: <example answer>\n~~~\n\nAfter all examples, end with the real task: «Spec: <spec>» then a line «Answer:» (no trailing newline after «Answer:»).\n\nWith no examples the result is just «"Spec: X\\nAnswer:"».'
      ),
      hint: md('Start with «out = ""». For each pair: «out += f"Spec: {s}\\nAnswer: {a}\\n\\n"». Finish with «out += f"Spec: {spec}\\nAnswer:"».'),
      starter: raw`def build_prompt(spec, examples):
    # your code here
    pass
`,
      solution: raw`def build_prompt(spec, examples):
    out = ""
    for s, a in examples:
        out += f"Spec: {s}\nAnswer: {a}\n\n"
    out += f"Spec: {spec}\nAnswer:"
    return out
`,
      tests: raw`f = fn("build_prompt")
check("no examples", lambda: f("add(a, b)", []), "Spec: add(a, b)\nAnswer:")
check("one example", lambda: f("neg(n)", [("double(n)", "ok")]), "Spec: double(n)\nAnswer: ok\n\nSpec: neg(n)\nAnswer:")
check("two examples keep order", lambda: f("z", [("a", "1"), ("b", "2")]), "Spec: a\nAnswer: 1\n\nSpec: b\nAnswer: 2\n\nSpec: z\nAnswer:")
`,
    },
  ],
};
