import { md, lecture, pset } from './util.mjs';

const raw = String.raw;

export default {
  id: 'd1',
  n: 1,
  date: 'Mon Dec 14',
  stage: 'python',
  title: 'Functions, conditionals, loops, lists, dictionaries',
  goal: 'Get your hands typing Python again: functions, if/else, loops, lists, dictionaries and strings, with no AI writing the code.',
  minutes: 150,
  plan: [
    {
      id: 'watch01',
      label: 'Skim CS50P Lectures 0 and 1 at 1.5x speed. Only watch the parts you do not remember.',
      min: 30,
      links: [
        { label: 'Lecture 0: Functions, Variables', href: lecture(0) },
        { label: 'Lecture 1: Conditionals', href: lecture(1) },
      ],
    },
    {
      id: 'watch2',
      label: 'Watch CS50P Lecture 2 (Loops, lists, dictionaries) at 1.25x. Type along with the code.',
      min: 40,
      links: [{ label: 'Lecture 2: Loops', href: lecture(2) }],
    },
    {
      id: 'notes',
      label: 'Read the syntax cheat sheet below once.',
      min: 10,
    },
    {
      id: 'ex',
      label: 'Solve the 5 coding exercises yourself. No AI for the first draft.',
      min: 60,
      auto: 'exercises',
    },
    {
      id: 'quiz',
      label: 'Take the quiz.',
      min: 10,
      auto: 'quiz',
    },
    {
      id: 'git',
      label: 'Commit today’s code to GitHub with a message like "day 1: loops and dicts".',
      min: 10,
    },
  ],
  extra: [
    {
      label: 'Optional extra practice: CS50P Problem Set 2',
      href: pset(2),
    },
  ],
  notes: md(`
## Syntax cheat sheet

You know the logic. This sheet is the syntax you forgot.

### Variables, input and f-strings

~~~python
name = "Sam"
age = 20
print(f"{name} is {age}")      # f-string: put variables inside {}
n = int(input("Number: "))     # input() always returns a string
~~~

### Functions: «return» vs «print»

~~~python
def add(a, b=0):               # b has a default value
    return a + b               # gives the value back to the caller

def show(a, b):
    print(a + b)               # only shows it; the function returns None
~~~

### Conditionals

~~~python
if x > 10 and x < 20:
    ...
elif x == 5 or x == 6:
    ...
else:
    ...
if "a" in "cat":               # «in» works on strings, lists, dicts
    ...
~~~

Comparison: «==», «!=», «<», «>=». Boolean: «and», «or», «not». Integer division: «7 // 2» is 3, remainder: «7 % 2» is 1.

### Loops

~~~python
for i in range(3):             # 0, 1, 2
    print(i)
for x in ["a", "b"]:
    print(x)
for i, x in enumerate(["a", "b"]):   # index and item together
    print(i, x)
while n > 0:
    n -= 1                     # «continue» skips, «break» exits the loop
~~~

### Lists

~~~python
xs = [1, 2, 3]
xs.append(4)                   # add to the end
xs[0]; xs[-1]                  # first, last
xs[1:3]                        # slice: items 1 and 2
len(xs)
~~~

### Dictionaries (the one you forgot)

~~~python
d = {"a": 1, "b": 2}
d["c"] = 3                     # add or change
d.get("z", 0)                  # 0 if the key is missing (no crash)
"a" in d                       # checks keys
for key, value in d.items():   # loop both together
    print(f"{key}: {value}")
for key in d: ...              # keys only
d.values()                     # values only
~~~

### Strings

~~~python
s = "  Hello, World "
s.strip().lower()              # "hello, world"
"a,b,c".split(",")             # ["a", "b", "c"]
"-".join(["a", "b"])           # "a-b"
s[::-1]                        # reversed
~~~

### Habit to build

Write the first draft yourself, run it, read the error message, fix it. The error message is the lesson. Only then ask AI to review your code.
`),
  quiz: [
    {
      q: md('A user types «5» into «x = input("x: ")». What is «type(x)»?'),
      options: ['int', 'str', 'float', 'It depends on the number'],
      answer: 1,
      why: md('«input()» always returns a string. Convert with «int(x)» if you need a number.'),
    },
    {
      q: md('What does «list(range(2, 5))» give?'),
      options: ['[2, 3, 4, 5]', '[2, 3, 4]', '[3, 4, 5]', '[2, 5]'],
      answer: 1,
      why: md('«range(start, stop)» includes start and stops before stop.'),
    },
    {
      q: md('Given «d = {"a": 1}», what does «d.get("z", 0)» return?'),
      options: ['KeyError', 'None', '0', '"z"'],
      answer: 2,
      why: md('«.get(key, default)» returns the default when the key is missing, with no crash. «d["z"]» would raise KeyError.'),
    },
    {
      q: md('What does «print(7 // 2, 7 % 2)» print?'),
      options: ['3.5 1', '3 1', '4 1', '3 0'],
      answer: 1,
      why: md('«//» is integer division (3) and «%» is the remainder (1).'),
    },
    {
      q: md('Which loop prints both the key and value of a dictionary «d»?'),
      options: [
        'for k, v in d: print(k, v)',
        'for k, v in d.items(): print(k, v)',
        'for k, v in d.values(): print(k, v)',
        'for k in d.items(): print(k, v)',
      ],
      answer: 1,
      why: md('«.items()» gives (key, value) pairs that you can unpack into two variables.'),
    },
    {
      q: md('What does «"a,b,c".split(",")» return?'),
      options: ['"a b c"', '("a", "b", "c")', '["a", "b", "c"]', '"abc"'],
      answer: 2,
      why: md('«.split(sep)» returns a list of the pieces.'),
    },
  ],
  exercises: [
    {
      id: 'd1-even',
      title: 'Even numbers',
      prompt: md(
        'Write «even(nums)» that takes a list of integers and returns a **new list** with only the even numbers, in the same order.\n\nExample: «even([1, 2, 3, 4])» returns «[2, 4]».'
      ),
      hint: md('Start with an empty list, loop through «nums», check «n % 2 == 0», «append» the matches, then «return» the list.'),
      starter: raw`def even(nums):
    # your code here
    pass
`,
      solution: raw`def even(nums):
    result = []
    for n in nums:
        if n % 2 == 0:
            result.append(n)
    return result
`,
      tests: raw`f = fn("even")
check("even([1, 2, 3, 4])", lambda: f([1, 2, 3, 4]), [2, 4])
check("even([])", lambda: f([]), [])
check("even([7, 9])", lambda: f([7, 9]), [])
check("even([0, -2, -3])", lambda: f([0, -2, -3]), [0, -2])
orig = [2, 3]
f(orig)
check("does not change the input list", lambda: orig, [2, 3])
`,
    },
    {
      id: 'd1-show',
      title: 'Print a dictionary',
      prompt: md(
        'Write «show(d)» that **prints** each pair of the dictionary on its own line as «key: value».\n\nExample: «show({"a": 1, "b": 2})» prints\n\n~~~\na: 1\nb: 2\n~~~'
      ),
      hint: md('Loop with «for key, value in d.items():» and use an f-string inside «print».'),
      starter: raw`def show(d):
    # your code here
    pass
`,
      solution: raw`def show(d):
    for key, value in d.items():
        print(f"{key}: {value}")
`,
      tests: raw`f = fn("show")
check("show({'a': 1, 'b': 2})", lambda: printed(f, {"a": 1, "b": 2}), "a: 1\nb: 2\n")
check("show({})", lambda: printed(f, {}), "")
check("show with text values", lambda: printed(f, {"city": "Austin"}), "city: Austin\n")
`,
    },
    {
      id: 'd1-older',
      title: 'Who is older than the limit?',
      prompt: md(
        'Write «older_than(ages, limit)». «ages» is a dictionary of name to age. **Return** a list of the names whose age is **greater than** «limit», in dictionary order.\n\nExample: «older_than({"Sam": 20, "Ana": 31}, 25)» returns «["Ana"]».'
      ),
      hint: md('Same shape as the last exercise: loop over «.items()», add an «if», collect the names in a list.'),
      starter: raw`def older_than(ages, limit):
    # your code here
    pass
`,
      solution: raw`def older_than(ages, limit):
    names = []
    for name, age in ages.items():
        if age > limit:
            names.append(name)
    return names
`,
      tests: raw`f = fn("older_than")
check("Sam 20, Ana 31, limit 25", lambda: f({"Sam": 20, "Ana": 31}, 25), ["Ana"])
check("limit is strict (>)", lambda: f({"A": 25, "B": 26}, 25), ["B"])
check("nobody", lambda: f({"A": 1}, 50), [])
check("everybody, keeps order", lambda: f({"Z": 40, "A": 30}, 10), ["Z", "A"])
`,
    },
    {
      id: 'd1-words',
      title: 'Count words',
      prompt: md(
        'Write «count_words(text)» that returns a dictionary of how many times each word appears. Make words **lowercase** and split on whitespace.\n\nExample: «count_words("the cat and The dog")» returns «{"the": 2, "cat": 1, "and": 1, "dog": 1}».'
      ),
      hint: md('Use «text.lower().split()». For each word: if it is already in the dictionary add 1, otherwise start at 1. «counts.get(word, 0) + 1» does both in one line.'),
      starter: raw`def count_words(text):
    # your code here
    pass
`,
      solution: raw`def count_words(text):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts
`,
      tests: raw`f = fn("count_words")
check("the cat and The dog", lambda: f("the cat and The dog"), {"the": 2, "cat": 1, "and": 1, "dog": 1})
check("empty string", lambda: f(""), {})
check("extra spaces", lambda: f("a  a   b"), {"a": 2, "b": 1})
`,
    },
    {
      id: 'd1-fizz',
      title: 'FizzBuzz',
      prompt: md(
        'Write «fizzbuzz(n)» that returns a list of strings for the numbers 1 to n (inclusive):\n\n- multiples of 3 become «"Fizz"»\n- multiples of 5 become «"Buzz"»\n- multiples of both become «"FizzBuzz"»\n- everything else is the number as a string\n\nExample: «fizzbuzz(5)» returns «["1", "2", "Fizz", "4", "Buzz"]».'
      ),
      hint: md('Check the “both” case first, using «i % 15 == 0» (or check 3 and 5 together). Use «range(1, n + 1)» and «str(i)».'),
      starter: raw`def fizzbuzz(n):
    # your code here
    pass
`,
      solution: raw`def fizzbuzz(n):
    out = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            out.append("FizzBuzz")
        elif i % 3 == 0:
            out.append("Fizz")
        elif i % 5 == 0:
            out.append("Buzz")
        else:
            out.append(str(i))
    return out
`,
      tests: raw`f = fn("fizzbuzz")
check("fizzbuzz(5)", lambda: f(5), ["1", "2", "Fizz", "4", "Buzz"])
check("fizzbuzz(15) ends with FizzBuzz", lambda: f(15)[-1], "FizzBuzz")
check("fizzbuzz(0)", lambda: f(0), [])
check("fizzbuzz(10)", lambda: f(10), ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz"])
`,
    },
  ],
};
