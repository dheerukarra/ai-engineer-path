import { md } from './util.mjs';

const raw = String.raw;

export default {
  id: 'd7',
  n: 7,
  date: 'Sun Dec 20',
  stage: 'llm',
  title: 'Your first LLM call',
  goal: 'Call an LLM from Python, read the reply, count tokens and cost, and survive errors. Today is the first block of Project 1.',
  minutes: 150,
  plan: [
    {
      id: 'dso',
      label: 'Email your school’s international student office (DSO): “Can I do CPT for an internship before I graduate, and what do you need from me?” Ten minutes, and it turns a worry into an answer.',
      min: 10,
    },
    {
      id: 'read',
      label: 'Read the quickstart of ONE provider and pick it. Skim the other two. You only need one.',
      min: 25,
      links: [
        { label: 'Anthropic (Claude) docs', href: 'https://docs.claude.com' },
        { label: 'OpenAI docs', href: 'https://platform.openai.com/docs' },
        { label: 'Google Gemini API docs', href: 'https://ai.google.dev/gemini-api/docs' },
      ],
    },
    {
      id: 'key',
      label: 'Create an API key, save it as an environment variable, and add .env to .gitignore. Never paste a key into code or chat.',
      min: 15,
    },
    {
      id: 'pc',
      label: 'On your PC: new folder, venv, pip install the provider’s SDK. Write ask.py that sends one question, prints the reply and prints the input and output token counts.',
      min: 35,
    },
    {
      id: 'ex',
      label: 'Solve the 3 exercises. They are the small pieces you will reuse in Project 1.',
      min: 35,
      auto: 'exercises',
    },
    { id: 'quiz', label: 'Take the quiz.', min: 10, auto: 'quiz' },
  ],
  extra: [
    {
      label: 'Andrej Karpathy: How I use LLMs (long, watch the parts that interest you)',
      href: 'https://www.youtube.com/watch?v=EWvNQjAaOHw',
    },
  ],
  notes: md(`
## What an LLM call really is

You send a **list of messages** over HTTPS. You get back text plus **token counts**. That is all. The model has no memory: every call must contain the whole conversation so far.

### The three providers, same idea

~~~python
# OpenAI style: pip install openai   (key in OPENAI_API_KEY)
from openai import OpenAI
client = OpenAI()
r = client.chat.completions.create(
    model="MODEL_NAME_FROM_DOCS",
    messages=[{"role": "user", "content": "Say hi"}],
)
print(r.choices[0].message.content)
print(r.usage.prompt_tokens, r.usage.completion_tokens)
~~~

~~~python
# Anthropic style: pip install anthropic   (key in ANTHROPIC_API_KEY)
import anthropic
client = anthropic.Anthropic()
m = client.messages.create(
    model="MODEL_NAME_FROM_DOCS",
    max_tokens=300,
    system="You are a concise assistant.",   # system prompt is its own field here
    messages=[{"role": "user", "content": "Say hi"}],
)
print(m.content[0].text)
print(m.usage.input_tokens, m.usage.output_tokens)
~~~

~~~python
# Google style: pip install google-genai   (key in GEMINI_API_KEY)
from google import genai
client = genai.Client()
r = client.models.generate_content(model="MODEL_NAME_FROM_DOCS", contents="Say hi")
print(r.text)
~~~

Model names change often. Always copy the current name from the provider’s docs. If one of these snippets fails, the docs win over this page.

### Keys

~~~bash
# Windows PowerShell, for this window only
$env:ANTHROPIC_API_KEY = "paste-key-here"
# then in Python
import os; os.environ["ANTHROPIC_API_KEY"]
~~~

Put «.env» in «.gitignore». A leaked key on GitHub gets abused within minutes.

### Tokens and money

- A token is about three quarters of an English word. Code and non-English text use more.
- You pay for **input tokens** and **output tokens**, and output usually costs more per token.
- Prices are quoted **per 1 million tokens**. Cost = input_tokens / 1,000,000 * input_price + output_tokens / 1,000,000 * output_price.
- Free tiers exist but their limits are small and change. Check your provider’s page. For Project 1 you will make hundreds of calls, so plan on a few dollars of credit or a local model such as Ollama.

### Messages and roles

- «system»: standing instructions (tone, rules, format).
- «user»: what the human said.
- «assistant»: what the model said earlier. You paste it back in for the next turn.

### When calls fail

- **429 rate limit** and **5xx server errors** are usually temporary: wait and retry, waiting longer each time (exponential backoff).
- **400** means your request is wrong, so retrying will not help.
- Always set a timeout and a max number of tries.

### Temperature

Lower (0) makes answers more repeatable, higher makes them more varied. Even at 0 you are not guaranteed identical output, so never write a test that depends on exact wording.
`),
  quiz: [
    {
      q: md('You call an LLM API twice. In the second call you do not include the first question or answer. What happens?'),
      options: [
        'The model remembers the first call',
        'The model has no idea about the first call',
        'The API raises an error',
        'The model remembers only the system prompt',
      ],
      answer: 1,
      why: md('The API is stateless. Your code must send the whole conversation each time.'),
    },
    {
      q: md('Prices are $3 per 1M input tokens and $15 per 1M output tokens. A call uses 2,000 input and 1,000 output tokens. What is the cost?'),
      options: ['$0.021', '$0.0105', '$0.018', '$0.21'],
      answer: 0,
      why: md('Input: 2,000 / 1,000,000 * 3 = 0.006. Output: 1,000 / 1,000,000 * 15 = 0.015. Total 0.021.'),
    },
    {
      q: md('The API returns a 429 error. What is the best first response in code?'),
      options: [
        'Crash and show the traceback',
        'Retry immediately in a tight loop',
        'Wait, then retry, waiting longer each time, up to a limit',
        'Send the same request to a different provider forever',
      ],
      answer: 2,
      why: md('429 means “too many requests”. Backing off is the standard fix. An endless tight loop makes it worse.'),
    },
    {
      q: md('Where should your API key live?'),
      options: [
        'Hard-coded in main.py so it is easy to find',
        'In an environment variable, with «.env» in «.gitignore»',
        'In the README so teammates can use it',
        'In the prompt',
      ],
      answer: 1,
      why: md('Keys in code get committed and stolen. Environment variables keep them out of the repo.'),
    },
    {
      q: md('You set temperature to 0. Which statement is the safest?'),
      options: [
        'The output will always be identical',
        'The output is more repeatable, but you still should not assert exact wording in tests',
        'The model stops using randomness and becomes correct',
        'The model ignores the system prompt',
      ],
      answer: 1,
      why: md('Low temperature reduces variation but does not guarantee identical text, so test properties of the answer instead.'),
    },
  ],
  exercises: [
    {
      id: 'd7-messages',
      title: 'Build the messages list',
      prompt: md(
        'Write «build_messages(system, history, user)».\n\n- «system» is a string (may be empty).\n- «history» is a list of earlier messages, each like «{"role": "user", "content": "hi"}».\n- «user» is the new question.\n\n**Return** a new list: first the system message (only if «system» is not empty), then every item of «history», then the new user message. Do not change «history».\n\nA message is «{"role": ..., "content": ...}».'
      ),
      hint: md('Start with «msgs = []». If «system»: append the system dict. Then «msgs.extend(history)» (or loop). Last, append the user dict. Return «msgs».'),
      starter: raw`def build_messages(system, history, user):
    # your code here
    pass
`,
      solution: raw`def build_messages(system, history, user):
    msgs = []
    if system:
        msgs.append({"role": "system", "content": system})
    msgs.extend(history)
    msgs.append({"role": "user", "content": user})
    return msgs
`,
      tests: raw`f = fn("build_messages")
check("only a user message", lambda: f("", [], "hi"), [{"role": "user", "content": "hi"}])
check("system first", lambda: f("be brief", [], "hi"), [{"role": "system", "content": "be brief"}, {"role": "user", "content": "hi"}])
h = [{"role": "user", "content": "a"}, {"role": "assistant", "content": "b"}]
check("history kept in order", lambda: f("", h, "c"), h + [{"role": "user", "content": "c"}])
f("s", h, "c")
check("does not change history", lambda: len(h), 2)
`,
    },
    {
      id: 'd7-cost',
      title: 'Cost of one call',
      prompt: md(
        'Write «cost_usd(input_tokens, output_tokens, in_price, out_price)». The prices are dollars **per 1 million tokens**. **Return** the cost in dollars, rounded to 6 decimals.\n\nExample: «cost_usd(1000, 500, 3.0, 15.0)» returns «0.0105».'
      ),
      hint: md('«input_tokens / 1_000_000 * in_price» plus the same for output. Wrap the sum in «round(..., 6)».'),
      starter: raw`def cost_usd(input_tokens, output_tokens, in_price, out_price):
    # your code here
    pass
`,
      solution: raw`def cost_usd(input_tokens, output_tokens, in_price, out_price):
    total = input_tokens / 1_000_000 * in_price + output_tokens / 1_000_000 * out_price
    return round(total, 6)
`,
      tests: raw`f = fn("cost_usd")
check("1000 in, 500 out", lambda: f(1000, 500, 3.0, 15.0), 0.0105)
check("zero tokens", lambda: f(0, 0, 3.0, 15.0), 0)
check("only input", lambda: f(2_000_000, 0, 0.15, 0.6), 0.3)
check("only output", lambda: f(0, 1_000_000, 0.15, 0.6), 0.6)
check("tiny call rounds to 6 places", lambda: f(1, 1, 3.0, 15.0), 0.000018)
`,
    },
    {
      id: 'd7-retry',
      title: 'Retry with backoff',
      prompt: md(
        'The starter defines «TransientError» (think: a 429 or a server error). Write «call_with_retry(fn, max_tries=3, wait=lambda n: None)».\n\n- Call «fn()» and **return its value**.\n- If it raises «TransientError», call «wait(n)» where «n» is the try number that just failed (1, 2, ...), then try again.\n- After «max_tries» failed tries, raise the last «TransientError».\n- Any other exception is **not** retried: let it go straight up.\n\nIn real code «wait» would be «time.sleep(2 ** n)». Here the default does nothing so tests stay fast.'
      ),
      hint: md('«for attempt in range(1, max_tries + 1):» then «try: return fn()» and «except TransientError:». If «attempt == max_tries», «raise». Otherwise «wait(attempt)».'),
      starter: raw`class TransientError(Exception):
    pass


def call_with_retry(fn, max_tries=3, wait=lambda n: None):
    # your code here
    pass
`,
      solution: raw`class TransientError(Exception):
    pass


def call_with_retry(fn, max_tries=3, wait=lambda n: None):
    for attempt in range(1, max_tries + 1):
        try:
            return fn()
        except TransientError:
            if attempt == max_tries:
                raise
            wait(attempt)
`,
      tests: raw`f = fn("call_with_retry")
TE = ns["TransientError"]

def flaky(fail_times):
    state = {"n": 0}
    def inner():
        state["n"] += 1
        if state["n"] <= fail_times:
            raise TE("try again")
        return "ok"
    return inner, state

fn1, s1 = flaky(0)
check("works first time", lambda: f(fn1), "ok")
check("called once", lambda: s1["n"], 1)

fn2, s2 = flaky(2)
waits = []
check("succeeds after 2 failures", lambda: f(fn2, 3, waits.append), "ok")
check("called 3 times", lambda: s2["n"], 3)
check("wait got 1 then 2", lambda: waits, [1, 2])

fn3, s3 = flaky(5)
check("gives up with TransientError", lambda: raises(TE, lambda: f(fn3, 3)), True)
check("tried exactly max_tries times", lambda: s3["n"], 3)

def broken():
    raise KeyError("bad request")
check("other errors are not retried", lambda: raises(KeyError, lambda: f(broken, 3)), True)
`,
    },
  ],
};
