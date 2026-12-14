import { md, lecture, pset } from './util.mjs';

const raw = String.raw;

export default {
  id: 'd5',
  n: 5,
  date: 'Fri Dec 18',
  stage: 'python',
  title: 'Unit tests: your QA edge',
  goal: 'Write tests that catch real bugs. This is where your testing background becomes a hiring advantage for AI roles.',
  minutes: 150,
  plan: [
    {
      id: 'watch5',
      label: 'Watch CS50P Lecture 5 (Unit Tests) at 1.25x. Type the examples.',
      min: 35,
      links: [{ label: 'Lecture 5: Unit Tests', href: lecture(5) }],
    },
    { id: 'notes', label: 'Read the cheat sheet below once.', min: 10 },
    {
      id: 'pc',
      label: 'On your PC: in a venv, pip install pytest. Write test_day1.py with at least 6 asserts for your Day 1 functions (even, fizzbuzz, count_words). Run pytest and see green.',
      min: 30,
    },
    {
      id: 'ex',
      label: 'Solve the 4 “catch the bug” exercises. You write the tests; the page checks that they catch broken versions.',
      min: 45,
      auto: 'exercises',
    },
    { id: 'quiz', label: 'Take the quiz.', min: 10, auto: 'quiz' },
    { id: 'git', label: 'Commit today’s code to GitHub.', min: 10 },
  ],
  extra: [
    { label: 'Optional extra practice: CS50P Problem Set 5', href: pset(5) },
    { label: 'pytest documentation', href: 'https://docs.pytest.org/' },
  ],
  notes: md(`
## Syntax cheat sheet

### assert and pytest

~~~python
# calc.py
def add(a, b):
    return a + b

# test_calc.py  (file name starts with test_, function names start with test_)
from calc import add

def test_add():
    assert add(2, 3) == 5
    assert add(-1, 1) == 0
~~~

Run all tests from the terminal: «pytest». One file: «pytest test_calc.py». Verbose: «pytest -v».

### Expecting an error

~~~python
import pytest

def test_divide_by_zero():
    with pytest.raises(ValueError):
        divide(1, 0)
~~~

### Many cases, one test

~~~python
import pytest

@pytest.mark.parametrize("n, expected", [(2, True), (0, True), (3, False), (-4, True)])
def test_is_even(n, expected):
    assert is_even(n) == expected
~~~

### Testing printed output

~~~python
def test_greet(capsys):
    greet("Sam")
    assert capsys.readouterr().out == "Hello, Sam\\n"
~~~

### What good test cases look like (you know this from QA)

- **Normal:** a typical input.
- **Empty or zero:** «[]», «""», «0», «None».
- **Boundaries:** the exact limit, one below, one above.
- **Negative or odd values.**
- **Error paths:** inputs that should raise.
- **Order and duplicates** for lists.

Test one behavior per assertion and name tests by what they prove: «test_withdraw_more_than_balance_raises».

### Today’s exercises: mutation-style

You write a test function that receives the function under test as a parameter: «def test_is_even(f):». The page runs it against the correct version (must pass) and against broken versions (must fail). Your tests are only good if they catch the bugs.

### Why AI teams care

LLM apps are untested by default, and outputs vary. People who can design test cases, fixtures and eval sets are rare and valuable. You will build an LLM evaluation project in January that uses exactly this skill.
`),
  quiz: [
    {
      q: md('What must a pytest test file and test function be named?'),
      options: [
        'Anything ending in .py',
        'File test_*.py or *_test.py, function starting with test_',
        'File tests.py, function run_*',
        'File must contain the word pytest',
      ],
      answer: 1,
      why: md('pytest discovers files named «test_*.py» (or «*_test.py») and functions starting with «test_».'),
    },
    {
      q: md('What happens when an «assert» condition is false?'),
      options: [
        'The program prints a warning',
        'It raises AssertionError and the test fails',
        'The condition is ignored',
        'pytest retries it',
      ],
      answer: 1,
      why: md('A failed assert raises «AssertionError», which pytest reports as a failed test.'),
    },
    {
      q: md('You want to check that «divide(1, 0)» raises «ValueError». What is the pytest way?'),
      options: [
        'assert divide(1, 0) == ValueError',
        'with pytest.raises(ValueError): divide(1, 0)',
        'try: divide(1, 0) except: pass',
        'assert not divide(1, 0)',
      ],
      answer: 1,
      why: md('«pytest.raises» passes only if that exception is raised inside the block.'),
    },
    {
      q: md('For a function that accepts ages from 18 to 65 inclusive, which inputs are the best boundary tests?'),
      options: ['30 only', '17, 18, 65, 66', '0 and 100', '18 and 65 only'],
      answer: 1,
      why: 'Test just below, on, and just above each boundary.',
    },
    {
      q: md('What does «@pytest.mark.parametrize» do?'),
      options: [
        'Runs a test in parallel',
        'Runs one test function with many input/expected pairs',
        'Skips a test',
        'Measures how long a test takes',
      ],
      answer: 1,
      why: 'It avoids copy-pasting the same test for each case.',
    },
    {
      q: 'Why do exercises today check your tests against broken versions of the function?',
      options: [
        'To make the page slower',
        'A test that passes on broken code is not protecting you',
        'Broken code runs faster',
        'It is required by Python',
      ],
      answer: 1,
      why: 'This idea is called mutation testing: good tests fail when the code is wrong.',
    },
  ],
  exercises: [
    {
      id: 'd5-even',
      title: 'Catch the bugs in is_even',
      prompt: md(
        'The function under test is «is_even(n)»: it should return «True» for even integers (including 0 and negatives) and «False» for odd ones.\n\nWrite «test_is_even(f)» where «f» is the version to test. Use «assert». Your test must **pass** on the correct version and **fail** on all 3 broken versions.\n\nThink: zero, negatives, and numbers that are even but not a multiple of 4.'
      ),
      hint: md('Assert both «True» cases and «False» cases: «f(2)», «f(0)», «f(-4)», «f(6)» should be true; «f(3)», «f(-3)» should be false.'),
      starter: raw`def test_is_even(f):
    # write asserts here, for example: assert f(2) is True
    pass
`,
      solution: raw`def test_is_even(f):
    assert f(2) is True
    assert f(0) is True
    assert f(-4) is True
    assert f(6) is True
    assert f(3) is False
    assert f(-3) is False
`,
      tests: raw`good = lambda n: n % 2 == 0
bugs = [
    lambda n: n % 2 == 1,
    lambda n: n > 0 and n % 2 == 0,
    lambda n: n % 4 == 0,
]
t = fn("test_is_even")
check("passes on the correct version", lambda: (t(good), "ok")[1], "ok")
for i, bug in enumerate(bugs):
    check("catches broken version %d" % (i + 1), lambda bug=bug: raises(Exception, lambda: t(bug)), True)
`,
    },
    {
      id: 'd5-clamp',
      title: 'Catch the bugs in clamp',
      prompt: md(
        '«clamp(x, lo, hi)» returns «x» but not below «lo» and not above «hi». Write «test_clamp(f)» that passes on the correct version and fails on all 4 broken ones.\n\nBoundaries matter: test below, inside, above, and exactly on each limit.'
      ),
      hint: md('Five asserts are enough: inside, below, above, exactly lo, exactly hi.'),
      starter: raw`def test_clamp(f):
    # write asserts here
    pass
`,
      solution: raw`def test_clamp(f):
    assert f(5, 0, 10) == 5
    assert f(-5, 0, 10) == 0
    assert f(15, 0, 10) == 10
    assert f(0, 0, 10) == 0
    assert f(10, 0, 10) == 10
`,
      tests: raw`def good(x, lo, hi):
    return max(lo, min(x, hi))

def no_lower(x, lo, hi):
    return min(x, hi)

def no_upper(x, lo, hi):
    return max(lo, x)

def off_by_one_hi(x, lo, hi):
    if x < lo:
        return lo
    if x >= hi:
        return hi - 1
    return x

def wrong_fallback(x, lo, hi):
    return x if lo <= x <= hi else lo

t = fn("test_clamp")
check("passes on the correct version", lambda: (t(good), "ok")[1], "ok")
for name, bug in [("no lower limit", no_lower), ("no upper limit", no_upper), ("off by one at hi", off_by_one_hi), ("returns lo when above hi", wrong_fallback)]:
    check("catches: " + name, lambda bug=bug: raises(Exception, lambda: t(bug)), True)
`,
    },
    {
      id: 'd5-divide',
      title: 'Catch the bugs in divide',
      prompt: md(
        '«divide(a, b)» should return «a / b», and raise **«ValueError»** when «b» is zero.\n\nWrite «test_divide(f)». Check normal results, a non-whole result, and that zero raises exactly «ValueError» (not «ZeroDivisionError», not «None»).\n\nTip: use «try / except ValueError / else» from Day 2. A test that expects an error must fail if no error happens.'
      ),
      hint: md('~~~\ntry:\n    f(1, 0)\nexcept ValueError:\n    pass\nelse:\n    assert False, "should raise"\n~~~'),
      starter: raw`def test_divide(f):
    # write asserts here
    pass
`,
      solution: raw`def test_divide(f):
    assert f(6, 3) == 2
    assert f(7, 2) == 3.5
    try:
        f(1, 0)
    except ValueError:
        pass
    else:
        assert False, "should raise ValueError"
`,
      tests: raw`def good(a, b):
    if b == 0:
        raise ValueError("b must not be 0")
    return a / b

def zero_division(a, b):
    return a / b

def returns_none(a, b):
    if b == 0:
        return None
    return a / b

def int_division(a, b):
    if b == 0:
        raise ValueError("b must not be 0")
    return a // b

t = fn("test_divide")
check("passes on the correct version", lambda: (t(good), "ok")[1], "ok")
for name, bug in [("raises ZeroDivisionError", zero_division), ("returns None instead of raising", returns_none), ("uses integer division", int_division)]:
    check("catches: " + name, lambda bug=bug: raises(Exception, lambda: t(bug)), True)
`,
    },
    {
      id: 'd5-fizz',
      title: 'Catch the bugs in fizzbuzz',
      prompt: md(
        '«fizzbuzz(n)» is the one from Day 1 (list of strings for 1 to n). Write «test_fizzbuzz(f)» that passes on the correct version and fails on all 4 broken ones.\n\nThink about: the empty case, the length, the type of plain numbers, multiples of 15, and which of 3 and 5 is Fizz or Buzz.'
      ),
      hint: md('Assert «f(0) == []», «f(5) == ["1", "2", "Fizz", "4", "Buzz"]», «f(15)[-1] == "FizzBuzz"», and «len(f(7)) == 7».'),
      starter: raw`def test_fizzbuzz(f):
    # write asserts here
    pass
`,
      solution: raw`def test_fizzbuzz(f):
    assert f(0) == []
    assert f(5) == ["1", "2", "Fizz", "4", "Buzz"]
    assert f(15)[-1] == "FizzBuzz"
    assert len(f(7)) == 7
`,
      tests: raw`def good(n):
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

def fifteen_is_fizz(n):
    out = []
    for i in range(1, n + 1):
        if i % 3 == 0:
            out.append("Fizz")
        elif i % 5 == 0:
            out.append("Buzz")
        else:
            out.append(str(i))
    return out

def misses_last(n):
    return good(max(n - 1, 0))

def numbers_as_ints(n):
    return [x if x in ("Fizz", "Buzz", "FizzBuzz") else int(x) for x in good(n)]

def swapped(n):
    return [{"Fizz": "Buzz", "Buzz": "Fizz"}.get(x, x) for x in good(n)]

t = fn("test_fizzbuzz")
check("passes on the correct version", lambda: (t(good), "ok")[1], "ok")
for name, bug in [("15 is Fizz", fifteen_is_fizz), ("misses the last number", misses_last), ("plain numbers are ints", numbers_as_ints), ("Fizz and Buzz swapped", swapped)]:
    check("catches: " + name, lambda bug=bug: raises(Exception, lambda: t(bug)), True)
`,
    },
  ],
};
