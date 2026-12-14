import { md, lecture, pset } from './util.mjs';

const raw = String.raw;

export default {
  id: 'd4',
  n: 4,
  date: 'Thu Dec 17',
  stage: 'python',
  title: 'Classes and objects',
  goal: 'Write Python classes with the right syntax. You know OOP from Java; today is the Python spelling.',
  minutes: 150,
  plan: [
    {
      id: 'watch8',
      label: 'Watch CS50P Lecture 8 (Object-Oriented Programming) at 1.25x. Type the examples.',
      min: 45,
      links: [{ label: 'Lecture 8: Object-Oriented Programming', href: lecture(8) }],
    },
    { id: 'notes', label: 'Read the cheat sheet below once.', min: 10 },
    { id: 'ex', label: 'Solve the 5 coding exercises yourself.', min: 70, auto: 'exercises' },
    { id: 'quiz', label: 'Take the quiz.', min: 10, auto: 'quiz' },
    { id: 'git', label: 'Commit today’s code to GitHub.', min: 10 },
  ],
  extra: [{ label: 'Optional extra practice: CS50P Problem Set 8', href: pset(8) }],
  notes: md(`
## Python classes, for someone who knows Java

~~~python
class Dog:
    species = "dog"                 # class attribute (shared by all dogs)

    def __init__(self, name):       # constructor; «self» is Java’s «this», written out
        self.name = name            # instance attribute

    def bark(self):                 # every method takes «self» first
        return f"{self.name} says woof"

    def __str__(self):              # what print(dog) shows (like toString)
        return f"Dog({self.name})"

d = Dog("Rex")                      # no «new» keyword
d.bark()
print(d)
~~~

### Differences from Java

- No type declarations, no «public/private» keywords. A leading underscore («_balance») means “please do not touch”.
- Forgetting «self» in a method gives a confusing «TypeError» about too many arguments.
- «__init__» is not a return-type method: do not «return» anything from it.

### Raising errors in methods

~~~python
class Account:
    def __init__(self, balance=0):
        self.balance = balance

    def withdraw(self, amount):
        if amount > self.balance:
            raise ValueError("insufficient funds")
        self.balance -= amount
~~~

### Inheritance

~~~python
class Puppy(Dog):                   # Puppy extends Dog
    def __init__(self, name):
        super().__init__(name)      # call the parent constructor
        self.age = 0
~~~

### Handy special methods

| Method | When Python calls it |
| --- | --- |
| «__str__» | «print(obj)» and «str(obj)» |
| «__repr__» | the developer view, in the REPL |
| «__len__» | «len(obj)» |
| «__eq__» | «obj == other» |

### Dataclass shortcut (you will see this in AI code)

~~~python
from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int
~~~

It writes «__init__», «__repr__» and «__eq__» for you.
`),
  quiz: [
    {
      q: md('In Python, what is the constructor method called?'),
      options: ['constructor', '__init__', '__new__ only', 'init'],
      answer: 1,
      why: md('«__init__(self, ...)» runs when you write «Dog("Rex")».'),
    },
    {
      q: md('What is «self»?'),
      options: [
        'A keyword that makes a method private',
        'The object the method was called on (like Java’s this)',
        'The class itself',
        'A reserved global variable',
      ],
      answer: 1,
      why: md('It is just the first parameter, by convention called «self», holding the instance.'),
    },
    {
      q: md('You define «def bark():» inside a class (no self) and call «d.bark()». What happens?'),
      options: [
        'Works fine',
        'TypeError: bark() takes 0 positional arguments but 1 was given',
        'NameError',
        'It prints None',
      ],
      answer: 1,
      why: md('Python passes the instance as the first argument automatically, so the method must accept «self».'),
    },
    {
      q: md('Which method decides what «print(obj)» shows?'),
      options: ['__repr__ only', '__print__', '__str__', '__show__'],
      answer: 2,
      why: md('«print» uses «__str__» (and falls back to «__repr__» if «__str__» is missing).'),
    },
    {
      q: md('How do you create a subclass «Puppy» of «Dog»?'),
      options: [
        'class Puppy extends Dog:',
        'class Puppy(Dog):',
        'class Puppy : Dog',
        'class Puppy inherits Dog:',
      ],
      answer: 1,
      why: md('The parent class goes in parentheses.'),
    },
    {
      q: md('Two objects «a = Counter()» and «b = Counter()» each set «self.count = 0» in «__init__». If you do «a.count += 1», what is «b.count»?'),
      options: ['1', '0', 'Error', 'None'],
      answer: 1,
      why: md('Instance attributes belong to each object separately, so «b.count» stays 0.'),
    },
  ],
  exercises: [
    {
      id: 'd4-dog',
      title: 'A Dog class',
      prompt: md(
        'Write a class «Dog». Its constructor takes a «name» and stores it as «self.name». Add a method «bark()» that **returns** the string «"<name> says woof"».\n\nExample: «Dog("Rex").bark()» returns «"Rex says woof"».'
      ),
      hint: md('«def __init__(self, name):» then «self.name = name». The method is «def bark(self):» with «return f"{self.name} says woof"».'),
      starter: raw`class Dog:
    # your code here
    pass
`,
      solution: raw`class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        return f"{self.name} says woof"
`,
      tests: raw`Dog = fn("Dog")
d = Dog("Rex")
check("name attribute", lambda: d.name, "Rex")
check("bark", lambda: d.bark(), "Rex says woof")
check("another dog", lambda: Dog("Ana").bark(), "Ana says woof")
`,
    },
    {
      id: 'd4-counter',
      title: 'A Counter class',
      prompt: md(
        'Write a class «Counter» with:\n\n- «count» starting at 0\n- «inc(n=1)» that adds «n» to «count»\n- «reset()» that sets «count» back to 0\n\nTwo counters must not share their counts.'
      ),
      hint: md('Set «self.count = 0» in «__init__». Methods change «self.count».'),
      starter: raw`class Counter:
    # your code here
    pass
`,
      solution: raw`class Counter:
    def __init__(self):
        self.count = 0

    def inc(self, n=1):
        self.count += n

    def reset(self):
        self.count = 0
`,
      tests: raw`Counter = fn("Counter")
a = Counter()
b = Counter()
check("starts at 0", lambda: a.count, 0)
a.inc()
a.inc(5)
check("inc adds", lambda: a.count, 6)
check("counters do not share state", lambda: b.count, 0)
a.reset()
check("reset", lambda: a.count, 0)
`,
    },
    {
      id: 'd4-account',
      title: 'A bank Account',
      prompt: md(
        'Write a class «Account» with a constructor «Account(owner, balance=0)» that stores both, and these methods:\n\n- «deposit(amount)»: add to the balance. Raise «ValueError» if «amount» is not positive.\n- «withdraw(amount)»: subtract from the balance. Raise «ValueError» if «amount» is more than the balance, or not positive.\n\nA failed call must leave the balance unchanged.'
      ),
      hint: md('Check the bad cases first and «raise ValueError("...")». Only change «self.balance» after the checks pass.'),
      starter: raw`class Account:
    # your code here
    pass
`,
      solution: raw`class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        if amount > self.balance:
            raise ValueError("insufficient funds")
        self.balance -= amount
`,
      tests: raw`Account = fn("Account")
a = Account("Sam", 100)
check("owner", lambda: a.owner, "Sam")
a.deposit(50)
check("deposit", lambda: a.balance, 150)
a.withdraw(30)
check("withdraw", lambda: a.balance, 120)
check("default balance is 0", lambda: Account("X").balance, 0)
check("overdraw raises ValueError", lambda: raises(ValueError, lambda: a.withdraw(1000)), True)
check("balance unchanged after failed withdraw", lambda: a.balance, 120)
check("deposit of 0 raises ValueError", lambda: raises(ValueError, lambda: a.deposit(0)), True)
check("negative withdraw raises ValueError", lambda: raises(ValueError, lambda: a.withdraw(-5)), True)
`,
    },
    {
      id: 'd4-point',
      title: 'A Point with __str__',
      prompt: md(
        'Write a class «Point» with «x» and «y» attributes. Add:\n\n- «__str__» so that «str(Point(1, 2))» is «"(1, 2)"»\n- «distance_to_origin()» that returns the straight-line distance as a float («math.hypot» or «(x**2 + y**2) ** 0.5»)'
      ),
      hint: md('«def __str__(self): return f"({self.x}, {self.y})"».'),
      starter: raw`class Point:
    # your code here
    pass
`,
      solution: raw`import math


class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def __str__(self):
        return f"({self.x}, {self.y})"

    def distance_to_origin(self):
        return math.hypot(self.x, self.y)
`,
      tests: raw`Point = fn("Point")
p = Point(3, 4)
check("x and y", lambda: (p.x, p.y), (3, 4))
check("str", lambda: str(Point(1, 2)), "(1, 2)")
check("distance 3-4-5", lambda: p.distance_to_origin(), 5.0)
check("distance of origin", lambda: Point(0, 0).distance_to_origin(), 0.0)
`,
    },
    {
      id: 'd4-stack',
      title: 'A Stack (interview classic)',
      prompt: md(
        'Write a class «Stack» (last in, first out) with:\n\n- «push(item)»\n- «pop()» removes and returns the last pushed item. Raise «IndexError» if the stack is empty.\n- «peek()» returns the last item without removing it. Raise «IndexError» if empty.\n- «is_empty()» returns «True» or «False»\n- «len(stack)» gives the number of items (write «__len__»)'
      ),
      hint: md('Keep a list in «self.items». Use «append» and «pop()» on the list. Check «if not self.items:» before popping or peeking.'),
      starter: raw`class Stack:
    # your code here
    pass
`,
      solution: raw`class Stack:
    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        if not self.items:
            raise IndexError("pop from empty stack")
        return self.items.pop()

    def peek(self):
        if not self.items:
            raise IndexError("peek at empty stack")
        return self.items[-1]

    def is_empty(self):
        return len(self.items) == 0

    def __len__(self):
        return len(self.items)
`,
      tests: raw`Stack = fn("Stack")
s = Stack()
check("new stack is empty", lambda: s.is_empty(), True)
s.push(1)
s.push(2)
s.push(3)
check("len after pushes", lambda: len(s), 3)
check("peek shows last", lambda: s.peek(), 3)
check("peek does not remove", lambda: len(s), 3)
check("pop returns last", lambda: s.pop(), 3)
check("pop order", lambda: [s.pop(), s.pop()], [2, 1])
check("empty again", lambda: s.is_empty(), True)
check("pop on empty raises IndexError", lambda: raises(IndexError, lambda: s.pop()), True)
check("peek on empty raises IndexError", lambda: raises(IndexError, lambda: s.peek()), True)
`,
    },
  ],
};
