// Short YouTube videos per day. Each id was checked to exist and allow embedding.
// core: true  -> counts toward the "Watch" plan step.
// core: false -> optional, watch only if you feel rusty on that topic.
// start / end are seconds. len is shown only where it is known (clips and very short videos).
// Corey Schafer videos are single-topic and short, so they play from the start.

const COREY = 'Corey Schafer';

export const videos = {
  d1: [
    { id: '6iF8Xb7Z3wQ', title: 'Loops and iterations: for and while', by: COREY, core: true, why: 'Covers the loop syntax you forgot, with break and continue.' },
    { id: 'daefaLgNkw0', title: 'Dictionaries: key-value pairs', by: COREY, core: true, why: 'Includes looping through keys, values and items, the part you said you forgot.' },
    { id: '9Os0o3wzS_I', title: 'Functions', by: COREY, core: true, why: 'def, parameters, defaults and return. Watch for what a function gives back.' },
    { id: 'DZwmZ8Usvnk', title: 'Conditionals and booleans: if, elif, else', by: COREY, core: false, why: 'Skip if the if/elif/else exercise feels easy.' },
    { id: 'W8KRzm-HUcc', title: 'Lists, tuples and sets', by: COREY, core: false, why: 'Skip if append, slicing and loops over lists feel fine.' },
    { id: 'k9TUPpGqYTo', title: 'Strings and f-strings', by: COREY, core: false, why: 'Quick fix for string methods and f-string formatting.' },
  ],
  d2: [
    { id: 'NIWwJbo-9_8', title: 'Using try/except blocks for error handling', by: COREY, core: true, why: 'The exact try / except / else / finally pattern from today.' },
    { id: 'Uh2ebFW8OYM', title: 'File objects: reading and writing files', by: COREY, core: true, why: 'open() with a with-block, read modes and write modes.' },
    { id: 'q5uM4VKywbA', title: 'CSV module: read, parse and write', by: COREY, core: false, why: 'Optional. Today only needs the basics, but you will meet CSV often.' },
  ],
  d3: [
    { id: '9N6a-VLBa2I', title: 'Working with JSON data using the json module', by: COREY, core: true, why: 'json.loads and json.dumps. API replies are JSON.' },
    { id: 'tb8gHvYlCFs', title: 'Requests: web pages, POST data, read JSON', by: COREY, core: true, why: 'GET a URL, check the status, read .json(). Same as Postman, in code.' },
    { id: 'CqvZ3vGoGs0', title: 'Import modules and the standard library', by: COREY, core: false, why: 'Optional. import styles and where modules come from.' },
    { id: 'Kg1Yvry_Ydk', title: 'Virtual environments (Mac and Linux version)', by: COREY, core: false, why: 'Optional. Shows the idea. On Windows the activate command differs, use the notes.' },
    { id: 'vU8Toal5b1A', title: 'Manage environment variables with a .env file', by: 'Misha Sv', core: false, why: 'Optional. Keeps API keys out of your code. You need this on Day 7.' },
  ],
  d4: [
    { id: 'ZDa-Z5JzLYM', title: 'OOP 1: classes and instances', by: COREY, core: true, why: 'self, __init__ and methods. Compare each piece with Java as you watch.' },
    { id: 's6zNIXWmj38', title: 'Dataclasses explained in 4 minutes', by: 'Code Affinity', core: true, len: '4 min', why: 'The shortcut you will see all over AI code.' },
    { id: 'RSl87lqOXDE', title: 'OOP 4: inheritance and subclasses', by: COREY, core: false, why: 'Optional. Only if the inheritance exercise feels shaky.' },
  ],
  d5: [
    { id: 'EgpLj86ZHFQ', title: 'How to write tests in Python with pytest', by: 'Tech With Tim', core: true, why: 'assert, test files and running pytest. Your QA brain will like it.' },
  ],
  d6: [
    { id: 'YBaGvDkt05Q', title: 'argparse tutorial for beginners', by: 'Tech With Nanor', core: false, why: 'Optional. Helps you read command-line arguments in the CLI tool.' },
  ],
  d7: [
    { id: 'tb9XzOihEhA', title: 'Build your first OpenAI API request in under 3 minutes', by: 'Step 1', core: true, len: '3 min', why: 'See the whole call once: key, request, reply. Then do it with your own provider.' },
    { id: 'DyL2Dai5yNw', title: 'LLM tokens explained: cost and context', by: 'Bits & Proofs', core: true, why: 'Tokens decide cost and whether your prompt fits. Ties to the cost exercise.' },
  ],
  d8: [
    { id: 'eJvYafgLh40', title: 'OpenAI structured output tutorial', by: 'FuturMinds', core: true, start: 60, end: 448, len: '6 min clip', why: 'Clip starts at "What is structured output" and ends after the response-format part.' },
  ],
  d9: [
    { id: '2wLSpZtRSos', title: 'AI evals explained in plain English', by: "Owl's Ledge", core: true, len: '3 min', why: 'The idea of an eval in three minutes. This is what Project 1 is.' },
    { id: 'RIGU1hy3UR8', title: 'How to evaluate an LLM application', by: 'Evidently AI', core: true, start: 21, end: 345, len: '5 min clip', why: 'Clip covers automated evals, comparing prompts and regression testing.' },
  ],
};
