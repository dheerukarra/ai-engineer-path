import { md } from './util.mjs';

const raw = String.raw;

// Bonus practice in the style of the CS50P problem sets. Original wording.
// They do not count toward the day's progress bar; they are extra reps.
export const bonus = {
  d1: [
    {
      id: 'd1-snake',
      title: 'camelCase to snake_case',
      prompt: md(
        'Bonus, like CS50P Problem Set 2. Write «snake(name)» that turns a camelCase name into snake_case. Every capital letter becomes a lowercase letter with an underscore before it.\n\nExample: «snake("firstName")» returns «"first_name"».'
      ),
      hint: md('Loop over the characters. If «ch.isupper()», add «"_" + ch.lower()» to a result string, otherwise add «ch».'),
      starter: raw`def snake(name):
    # your code here
    pass
`,
      solution: raw`def snake(name):
    out = ""
    for ch in name:
        if ch.isupper():
            out += "_" + ch.lower()
        else:
            out += ch
    return out
`,
      tests: raw`f = fn("snake")
check("firstName", lambda: f("firstName"), "first_name")
check("userAgeInYears", lambda: f("userAgeInYears"), "user_age_in_years")
check("already lowercase", lambda: f("name"), "name")
check("empty string", lambda: f(""), "")
`,
    },
    {
      id: 'd1-vowels',
      title: 'Drop the vowels',
      prompt: md(
        'Bonus, like CS50P Problem Set 2. Write «shorten(text)» that **returns** the text with every vowel removed (a, e, i, o, u, upper or lower case). Keep everything else, including spaces and punctuation.\n\nExample: «shorten("Twitter")» returns «"Twttr"».'
      ),
      hint: md('Build a new string. Add a character only if «ch.lower()» is **not** in «"aeiou"».'),
      starter: raw`def shorten(text):
    # your code here
    pass
`,
      solution: raw`def shorten(text):
    out = ""
    for ch in text:
        if ch.lower() not in "aeiou":
            out += ch
    return out
`,
      tests: raw`f = fn("shorten")
check("Twitter", lambda: f("Twitter"), "Twttr")
check("sentence", lambda: f("What's your name?"), "Wht's yr nm?")
check("only vowels", lambda: f("AEIOUaeiou"), "")
check("empty", lambda: f(""), "")
`,
    },
    {
      id: 'd1-tally',
      title: 'Grocery tally',
      prompt: md(
        'Bonus, like CS50P Problem Set 3. Write «tally(items)». «items» is a list of item names in any case. **Return** a list of strings like «"2 APPLE"»: the count, then the name in uppercase. Sort the list alphabetically by name.\n\nExample: «tally(["apple", "Pear", "apple"])» returns «["2 APPLE", "1 PEAR"]».'
      ),
      hint: md('Count with a dictionary («counts[name] = counts.get(name, 0) + 1»), then loop over «sorted(counts)» and build the strings with an f-string.'),
      starter: raw`def tally(items):
    # your code here
    pass
`,
      solution: raw`def tally(items):
    counts = {}
    for item in items:
        name = item.upper()
        counts[name] = counts.get(name, 0) + 1
    return [f"{counts[name]} {name}" for name in sorted(counts)]
`,
      tests: raw`f = fn("tally")
check("apple, Pear, apple", lambda: f(["apple", "Pear", "apple"]), ["2 APPLE", "1 PEAR"])
check("sorted by name", lambda: f(["zebra", "ant"]), ["1 ANT", "1 ZEBRA"])
check("empty", lambda: f([]), [])
check("same item different case", lambda: f(["Egg", "EGG", "egg"]), ["3 EGG"])
`,
    },
  ],
  d2: [
    {
      id: 'd2-fuel',
      title: 'Fuel gauge',
      prompt: md(
        'Bonus, like CS50P Problem Set 3. Write «fuel(s)». «s» is a fraction like «"3/4"». **Return** the percent as a string: «"75%"». If the percent is 1 or less return «"E"», if it is 99 or more return «"F"». Round to the nearest whole percent.\n\nRaise «ValueError» when «s» is not two whole numbers with a «/», when the bottom is 0, or when the top is bigger than the bottom.'
      ),
      hint: md('Use «x, y = s.split("/")», then «int(x)» and «int(y)» inside «try». Catch «ValueError» and «ZeroDivisionError» and raise your own «ValueError». Check «x > y» after.'),
      starter: raw`def fuel(s):
    # your code here
    pass
`,
      solution: raw`def fuel(s):
    try:
        x, y = s.split("/")
        x, y = int(x), int(y)
        pct = round(x / y * 100)
    except (ValueError, ZeroDivisionError):
        raise ValueError("bad fraction")
    if x > y or x < 0:
        raise ValueError("bad fraction")
    if pct <= 1:
        return "E"
    if pct >= 99:
        return "F"
    return f"{pct}%"
`,
      tests: raw`f = fn("fuel")
check("3/4", lambda: f("3/4"), "75%")
check("1/3", lambda: f("1/3"), "33%")
check("1/100 is empty", lambda: f("1/100"), "E")
check("99/100 is full", lambda: f("99/100"), "F")
check("5/4 raises ValueError", lambda: raises(ValueError, lambda: f("5/4")), True)
check("cat raises ValueError", lambda: raises(ValueError, lambda: f("cat")), True)
check("1/0 raises ValueError", lambda: raises(ValueError, lambda: f("1/0")), True)
check("a/b raises ValueError", lambda: raises(ValueError, lambda: f("a/b")), True)
check("1/2/3 raises ValueError", lambda: raises(ValueError, lambda: f("1/2/3")), True)
`,
    },
    {
      id: 'd2-menu',
      title: 'Taqueria total',
      prompt: md(
        'Bonus, like CS50P Problem Set 3. Write «order_total(order, menu)». «menu» is a dictionary of item name (Title Case) to price. «order» is a list of item names typed in any case. **Return** the total price rounded to 2 decimals.\n\nItems that are not on the menu are skipped, no crash. Use «try/except KeyError».'
      ),
      hint: md('For each name use «name.title()» to match the menu keys. Wrap «menu[key]» in «try: ... except KeyError: continue».'),
      starter: raw`def order_total(order, menu):
    # your code here
    pass
`,
      solution: raw`def order_total(order, menu):
    total = 0
    for name in order:
        try:
            total += menu[name.title()]
        except KeyError:
            continue
    return round(total, 2)
`,
      tests: raw`f = fn("order_total")
menu = {"Taco": 3.0, "Burrito": 7.5, "Super Burrito": 8.5}
check("two items, mixed case", lambda: f(["taco", "BURRITO"], menu), 10.5)
check("unknown item is skipped", lambda: f(["super burrito", "pizza"], menu), 8.5)
check("empty order", lambda: f([], menu), 0)
check("same item three times", lambda: f(["taco", "taco", "taco"], menu), 9.0)
`,
    },
    {
      id: 'd2-sumfile',
      title: 'Sum a file',
      prompt: md(
        'Bonus, like CS50P Problem Set 6. Write «sum_file(path)». The file has one number per line. **Return** the sum of all the numbers (ints or decimals). Skip blank lines and lines that are not numbers. If the file does not exist, return 0.'
      ),
      hint: md('«with open(path) as f:» then «for line in f:». Use «float(line)» inside «try/except ValueError». Put the whole thing inside another «try/except FileNotFoundError».'),
      starter: raw`def sum_file(path):
    # your code here
    pass
`,
      solution: raw`def sum_file(path):
    total = 0
    try:
        with open(path) as f:
            for line in f:
                try:
                    total += float(line)
                except ValueError:
                    continue
    except FileNotFoundError:
        return 0
    return total
`,
      tests: raw`f = fn("sum_file")
with open("bonus_sum.txt", "w") as fh:
    fh.write("1\n2.5\nabc\n\n3\n")
check("skips bad and blank lines", lambda: f("bonus_sum.txt"), 6.5)
check("missing file gives 0", lambda: f("no_such_file.txt"), 0)
with open("bonus_empty.txt", "w") as fh:
    fh.write("")
check("empty file", lambda: f("bonus_empty.txt"), 0)
`,
    },
  ],
  d3: [
    {
      id: 'd3-farewell',
      title: 'Adieu, adieu',
      prompt: md(
        'Bonus, like CS50P Problem Set 4. Write «farewell(names)». **Return** a goodbye line:\n\n- no names: «""»\n- one name: «"Adieu, adieu, to Ada"»\n- two names: «"Adieu, adieu, to Ada and Bob"»\n- three or more: «"Adieu, adieu, to Ada, Bob, and Cy"» (comma before the «and»)'
      ),
      hint: md('Branch on «len(names)». For 3 or more: «", ".join(names[:-1])» then «", and " + names[-1]».'),
      starter: raw`def farewell(names):
    # your code here
    pass
`,
      solution: raw`def farewell(names):
    if not names:
        return ""
    start = "Adieu, adieu, to "
    if len(names) == 1:
        return start + names[0]
    if len(names) == 2:
        return start + names[0] + " and " + names[1]
    return start + ", ".join(names[:-1]) + ", and " + names[-1]
`,
      tests: raw`f = fn("farewell")
check("no names", lambda: f([]), "")
check("one name", lambda: f(["Ada"]), "Adieu, adieu, to Ada")
check("two names", lambda: f(["Ada", "Bob"]), "Adieu, adieu, to Ada and Bob")
check("three names", lambda: f(["Ada", "Bob", "Cy"]), "Adieu, adieu, to Ada, Bob, and Cy")
check("four names", lambda: f(["A", "B", "C", "D"]), "Adieu, adieu, to A, B, C, and D")
`,
    },
    {
      id: 'd3-cart',
      title: 'Cart total from JSON',
      prompt: md(
        'Bonus, practice for API data. Write «cart_total(text)». «text» is a JSON **string** like «\'{"items": [{"price": 2.5, "qty": 2}, {"price": 1.0, "qty": 3}]}\'». **Return** the total of «price * qty» over all items. If there is no «"items"» key, return 0.'
      ),
      hint: md('«import json», then «data = json.loads(text)». Use «data.get("items", [])» and loop over it.'),
      starter: raw`def cart_total(text):
    # your code here
    pass
`,
      solution: raw`import json


def cart_total(text):
    data = json.loads(text)
    total = 0
    for item in data.get("items", []):
        total += item["price"] * item["qty"]
    return total
`,
      tests: raw`f = fn("cart_total")
check("two items", lambda: f('{"items": [{"price": 2.5, "qty": 2}, {"price": 1.0, "qty": 3}]}'), 8.0)
check("empty items", lambda: f('{"items": []}'), 0)
check("no items key", lambda: f('{"other": 1}'), 0)
check("one item", lambda: f('{"items": [{"price": 10, "qty": 1}]}'), 10)
`,
    },
    {
      id: 'd3-topwords',
      title: 'Most common words',
      prompt: md(
        'Bonus, a «collections» exercise. Write «top_words(text, n)». Lowercase the text, split on whitespace, and **return** a list of «(word, count)» tuples for the «n» most common words. Break ties alphabetically.\n\nExample: «top_words("b a b a c", 2)» returns «[("a", 2), ("b", 2)]».'
      ),
      hint: md('«from collections import Counter». «sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:n]» sorts by count (high first), then word.'),
      starter: raw`def top_words(text, n):
    # your code here
    pass
`,
      solution: raw`from collections import Counter


def top_words(text, n):
    counts = Counter(text.lower().split())
    return sorted(counts.items(), key=lambda kv: (-kv[1], kv[0]))[:n]
`,
      tests: raw`f = fn("top_words")
check("tie goes alphabetical", lambda: f("b a b a c", 2), [("a", 2), ("b", 2)])
check("case is ignored", lambda: f("Go go GO stop", 1), [("go", 3)])
check("n bigger than words", lambda: f("x y", 5), [("x", 1), ("y", 1)])
check("empty text", lambda: f("", 3), [])
`,
    },
  ],
  d4: [
    {
      id: 'd4-jar',
      title: 'Cookie jar',
      prompt: md(
        'Bonus, like CS50P Problem Set 8. Write a class «Jar». «Jar(capacity=12)» starts empty.\n\n- «deposit(n)» adds n cookies. If that goes over the capacity, raise «ValueError» and change nothing.\n- «withdraw(n)» removes n cookies. If there are fewer than n, raise «ValueError» and change nothing.\n- Properties «size» (cookies now) and «capacity».\n- «str(jar)» is one «"#"» per cookie.'
      ),
      hint: md('Keep «self._size» and «self._capacity». Make «size» and «capacity» read-only with «@property». Check the rule **before** changing «_size».'),
      starter: raw`class Jar:
    # your code here
    pass
`,
      solution: raw`class Jar:
    def __init__(self, capacity=12):
        if capacity < 0:
            raise ValueError("bad capacity")
        self._capacity = capacity
        self._size = 0

    def __str__(self):
        return "#" * self._size

    def deposit(self, n):
        if self._size + n > self._capacity:
            raise ValueError("too many cookies")
        self._size += n

    def withdraw(self, n):
        if n > self._size:
            raise ValueError("not enough cookies")
        self._size -= n

    @property
    def capacity(self):
        return self._capacity

    @property
    def size(self):
        return self._size
`,
      tests: raw`Jar = fn("Jar")
j = Jar(5)
check("new jar is empty", lambda: j.size, 0)
check("capacity", lambda: j.capacity, 5)
j.deposit(3)
check("size after deposit 3", lambda: j.size, 3)
check("str shows one # per cookie", lambda: str(j), "###")
check("deposit over capacity raises ValueError", lambda: raises(ValueError, lambda: j.deposit(3)), True)
check("failed deposit changes nothing", lambda: j.size, 3)
j.withdraw(2)
check("size after withdraw 2", lambda: j.size, 1)
check("withdraw too many raises ValueError", lambda: raises(ValueError, lambda: j.withdraw(5)), True)
check("default capacity is 12", lambda: Jar().capacity, 12)
`,
    },
    {
      id: 'd4-temp',
      title: 'Temperature with a setter',
      prompt: md(
        'Bonus, properties practice. Write a class «Temperature». «Temperature(25)» stores degrees Celsius.\n\n- «celsius» can be read and set. Anything below -273.15 raises «ValueError» (in «__init__» too), and the old value stays.\n- «fahrenheit» is **read-only** and is computed from Celsius («c * 9 / 5 + 32»).'
      ),
      hint: md('Store «self._celsius». Add «@property def celsius» and «@celsius.setter» that checks the limit. In «__init__» assign «self.celsius = celsius» so the setter runs. «fahrenheit» gets only «@property».'),
      starter: raw`class Temperature:
    # your code here
    pass
`,
      solution: raw`class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32
`,
      tests: raw`T = fn("Temperature")
t = T(25)
check("celsius is stored", lambda: t.celsius, 25)
check("fahrenheit of 25C", lambda: t.fahrenheit, 77.0)
t.celsius = 100
check("fahrenheit of 100C", lambda: t.fahrenheit, 212.0)
check("too cold in __init__ raises ValueError", lambda: raises(ValueError, lambda: T(-300)), True)
def too_cold():
    t.celsius = -500
check("too cold in setter raises ValueError", lambda: raises(ValueError, too_cold), True)
check("failed set keeps the old value", lambda: t.celsius, 100)
check("fahrenheit is read-only", lambda: raises(AttributeError, lambda: setattr(t, "fahrenheit", 1)), True)
`,
    },
    {
      id: 'd4-shapes',
      title: 'Shapes and inheritance',
      prompt: md(
        'Bonus, inheritance practice. Write:\n\n- «Shape» with a method «area()» that raises «NotImplementedError».\n- «Rect(w, h)», a «Shape», whose «area()» is «w * h».\n- «Square(side)», a «Rect» (call «super().__init__»).\n- A function «total_area(shapes)» that returns the sum of all the areas.'
      ),
      hint: md('«class Rect(Shape):» and «class Square(Rect):». In «Square.__init__» call «super().__init__(side, side)».'),
      starter: raw`class Shape:
    # your code here
    pass
`,
      solution: raw`class Shape:
    def area(self):
        raise NotImplementedError


class Rect(Shape):
    def __init__(self, w, h):
        self.w = w
        self.h = h

    def area(self):
        return self.w * self.h


class Square(Rect):
    def __init__(self, side):
        super().__init__(side, side)


def total_area(shapes):
    return sum(s.area() for s in shapes)
`,
      tests: raw`Shape, Rect, Square, total = fn("Shape"), fn("Rect"), fn("Square"), fn("total_area")
check("Rect(2, 3).area()", lambda: Rect(2, 3).area(), 6)
check("Square(4).area()", lambda: Square(4).area(), 16)
check("a Square is a Rect", lambda: isinstance(Square(2), Rect), True)
check("a Rect is a Shape", lambda: isinstance(Rect(1, 1), Shape), True)
check("Shape().area() raises NotImplementedError", lambda: raises(NotImplementedError, lambda: Shape().area()), True)
check("total_area([Rect(2, 3), Square(2)])", lambda: total([Rect(2, 3), Square(2)]), 10)
check("total_area([])", lambda: total([]), 0)
`,
    },
  ],
};
