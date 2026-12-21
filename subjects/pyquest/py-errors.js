// Python errors in plain words. explainError(traceback) reads the last line of a
// (cleaned) traceback and the line it points at, and gives a short hint for students.

const TYPES = {int: 'a whole number (int)', float: 'a decimal number (float)', str: 'text (str)', list: 'a list', dict: 'a dictionary', tuple: 'a tuple', NoneType: 'None', bool: 'True or False (bool)'};
const typeName = t => TYPES[t] || 'a ' + t;
const cap = s => s[0].toUpperCase() + s.slice(1);

// [error type, test on the message, hint]. The first match wins; a hint can use
// the parts the test captured ($1, $2).
const RULES = [
  ['NameError', /name '(\w+)' is not defined/, m => `Python does not know the name ${m[1]}. Check its spelling and capitals, and make sure it is given a value before this line. If you meant the word itself, put it in quotation marks: "${m[1]}".`],
  ['UnboundLocalError', /./, () => 'This variable is changed inside the function before it has a value there. Pass the value in as a parameter, or set it inside the function first.'],

  ['IndentationError', /expected an indented block/, () => 'A line ending in a colon (:) must be followed by an indented block. Indent the next line by four spaces.'],
  ['IndentationError', /unexpected indent/, () => 'This line is indented, but nothing above asks for a block here. Line it up with the code above it.'],
  ['IndentationError', /unindent does not match/, () => 'The spaces at the start of this line do not line up with any line above. Use four spaces for each level.'],
  ['TabError', /./, () => 'Tabs and spaces are mixed in the indentation. Use four spaces for each level everywhere.'],

  ['SyntaxError', /'([([{])' was never closed/, m => `A bracket ${m[1]} opened on this line is never closed. Add the matching ${({'(':')','[':']','{':'}'})[m[1]]}.`],
  ['SyntaxError', /unmatched '([)\]}])'/, m => `There is a closing ${m[1]} with no opening bracket to match it. Remove it, or add the opening bracket.`],
  ['SyntaxError', /closing parenthesis '(.)' does not match opening parenthesis '(.)'/, m => `The bracket ${m[2]} is closed with ${m[1]}. Brackets must close with their own kind.`],
  ['SyntaxError', /unterminated (triple-quoted )?string literal/, () => 'A string is missing its closing quotation mark. Text must start and end with the same mark: "like this" or \'like this\'.'],
  ['SyntaxError', /expected ':'/, () => 'Lines starting with if, elif, else, for, while, def and class end with a colon (:).'],
  ['SyntaxError', /Maybe you meant '==' or ':='|cannot assign to (comparison|expression)/, () => 'To compare two values use ==. A single = stores a value in a variable.'],
  ['SyntaxError', /Missing parentheses in call to 'print'/, () => 'In Python 3, print needs brackets: print("Hello").'],
  ['SyntaxError', /Perhaps you forgot a comma/, () => 'Two values sit side by side with nothing between them. Separate them with a comma, or join text with +.'],
  ['SyntaxError', /invalid character/, () => 'This line has a character Python cannot read, such as a curly quotation mark (“ ”) or a symbol copied from a document. Retype it on the keyboard.'],
  ['SyntaxError', /'return' outside function/, () => 'return can only be used inside a function (an indented block under def).'],
  ['SyntaxError', /'(break|continue)' (outside|not properly in) loop/, m => `${m[1]} can only be used inside a for or while loop.`],
  ['SyntaxError', /expected 'except' or 'finally' block/, () => 'A try block must be followed by an except (or finally) block at the same indentation.'],
  ['SyntaxError', /invalid decimal literal/, () => 'A name cannot start with a digit, and a number cannot have letters in it. Check variable names such as 2nd_score.'],
  ['SyntaxError', /./, () => 'Python cannot read this line. Check the colons, brackets and quotation marks around the place marked with ^. The real mistake is sometimes on the line just before.'],

  ['TypeError', /can only concatenate str \(not "(\w+)"\) to str/, m => `+ can join text only to more text, not to ${typeName(m[1])}. To join them, turn the value into text with str() or use an f-string: f"Score: {score}". To do maths with text from input(), turn the text into a number first with int() or float().`],
  ['TypeError', /unsupported operand type\(s\) for ([^:]+): '(\w+)' and '(\w+)'/, m => (m[2] === 'str' || m[3] === 'str') ? `${m[1].trim()} was used on text and ${typeName(m[2] === 'str' ? m[3] : m[2])}. input() always gives text: turn it into a number first with int() or float().` : `${m[1].trim()} cannot be used on ${typeName(m[2])} and ${typeName(m[3])}. Check what each value holds.`],
  ['TypeError', /'(<|>|<=|>=)' not supported between instances of '(\w+)' and '(\w+)'/, m => `${cap(typeName(m[2]))} cannot be compared with ${typeName(m[3])}. If one is text from input(), turn it into a number with int() first.`],
  ['TypeError', /'(\w+)' object is not callable/, m => `${cap(typeName(m[1]))} was used like a function, with brackets after it. Check for a variable with the same name as a function (such as a variable called print or sum), or a missing * in 2(3 + 4).`],
  ['TypeError', /'str' object does not support item assignment/, () => 'Strings cannot be changed in place. Build a new string instead, for example word = word[:2] + "x" + word[3:].'],
  ['TypeError', /'tuple' object does not support item assignment/, () => 'Tuples cannot be changed once made. Use a list if the values need to change.'],
  ['TypeError', /'(\w+)' object is not subscriptable/, m => m[1] === 'NoneType' ? 'This value is None, so it has no items to index. A function that has no return gives None: check it returns its result.' : `A ${m[1]} has no positions to index with [ ]. Only strings, lists, tuples and dictionaries do.`],
  ['TypeError', /'(\w+)' object is not iterable/, m => `${cap(typeName(m[1]))} cannot be looped over. To repeat a number of times, use range(), for example for i in range(n):`],
  ['TypeError', /object of type '(\w+)' has no len\(\)/, m => `len() counts the items in a string, list or dictionary, not ${typeName(m[1])}.`],
  ['TypeError', /missing (\d+) required positional argument/, m => `The function was called with too few values. It needs ${m[1]} more: count the parameters in its def line.`],
  ['TypeError', /takes (\d+) positional arguments? but (\d+) (were|was) given/, m => `The function takes ${m[1]} value${m[1] === '1' ? '' : 's'} but was given ${m[2]}. Check the call, and remember a method inside a class needs self as its first parameter.`],
  ['TypeError', /list indices must be integers or slices, not (\w+)/, m => `A list position must be a whole number, not ${typeName(m[1])}. Use int(), or // instead of / when working out the position.`],
  ['TypeError', /'(\w+)' object cannot be interpreted as an integer/, m => `A whole number is needed here, not ${typeName(m[1])}. range() needs whole numbers: use int(), or // instead of /.`],
  ['TypeError', /./, () => 'A value of the wrong type was used here (for example text where a number is needed). Use type(value) to see what a value really is.'],

  ['IndexError', /(list|string|tuple) index out of range/, m => `That position is not in the ${m[1]}. Positions start at 0, so a ${m[1]} of 3 items has positions 0, 1 and 2. Check your range() and len(); the last item is at len(x) - 1.`],
  ['IndexError', /Cannot choose from an empty sequence/, () => 'random.choice() was given an empty list, so there is nothing to choose from.'],
  ['IndexError', /pop from empty list/, () => 'The list is empty, so there is nothing to pop. Check len(x) > 0 first.'],
  ['IndexError', /./, () => 'That position does not exist. Positions start at 0 and end at len(x) - 1.'],

  ['ZeroDivisionError', /./, () => 'You divided by zero (with /, // or %). Check the value you divide by, for example with an if before dividing.'],

  ['ValueError', /invalid literal for int\(\) with base 10: (.*)/, m => `int() can only turn whole-number text such as "42" into a number, and ${m[1]} is not one. For a decimal like "3.5" use float().`],
  ['ValueError', /could not convert string to float: (.*)/, m => `float() can only turn number text such as "3.5" into a number, and ${m[1]} is not one.`],
  ['ValueError', /too many values to unpack/, () => 'There are more values than variables on the left of =. Give one variable for each value.'],
  ['ValueError', /not enough values to unpack/, () => 'There are fewer values than variables on the left of =. Give one variable for each value.'],
  ['ValueError', /(.+) is not in list|list\.(remove|index)\(x\): x not in list/, () => 'That value is not in the list. Check with if value in my_list: before removing or finding it.'],
  ['ValueError', /substring not found/, () => 'The text you searched for is not in the string. Use .find(), which gives -1 instead of an error, or check with in first.'],
  ['ValueError', /math domain error/, () => 'This maths function cannot take that value, such as the square root of a negative number.'],
  ['ValueError', /./, () => 'The value has the right type but cannot be used here. Check the value itself.'],

  ['KeyError', /(.*)/, m => `The dictionary has no key ${m[1] || 'like that'}. Check the spelling and capitals, add the key first, or use .get(key), which gives None instead of an error.`],
  ['AttributeError', /'(\w+)' object has no attribute '(\w+)'/, m => m[1] === 'NoneType' ? `This value is None, so it has no .${m[2]}. A function with no return gives None, and so does a list method such as .sort(): it changes the list and gives back None.` : `A ${m[1]} has no .${m[2]}. Check the spelling, and which methods a ${m[1]} has: for example a list uses .append(), not .push().`],
  ['AttributeError', /./, () => 'That name after the dot does not exist. Check its spelling.'],
  ['ModuleNotFoundError', /./, () => 'That module is not available here. PyQuest has Python\'s standard library (math, random, json, csv, re and others) but no extra packages.'],
  ['ImportError', /./, () => 'That name cannot be imported from the module. Check its spelling.'],
  ['RecursionError', /./, () => 'The function calls itself without ever stopping. Check it has a base case that returns without calling itself, and that each call moves closer to it.'],
  ['AssertionError', /./, () => 'An assert statement found something False. The value is not what the test expected.'],
  ['OverflowError', /./, () => 'The number is too large for this calculation.'],
  ['FileNotFoundError', /./, () => 'There is no file with that name. Code here can only open files it has written itself first.'],
  ['EOFError', /./, () => 'input() had nothing to read.'],
];

export function explainError(traceback) {
  const text = String(traceback || '').trim();
  if (!text) return null;
  const lines = text.split('\n');
  const last = lines[lines.length - 1];
  const head = last.match(/^(\w+(?:\.\w+)*):?\s?(.*)$/) || [];
  const type = (head[1] || '').split('.').pop();
  const message = head[2] || '';
  const at = [...text.matchAll(/File "main\.py", line (\d+)/g)].pop();
  const line = at ? Number(at[1]) : null;
  const rule = RULES.find(([t, test]) => t === type && test.test(message));
  const match = rule ? message.match(rule[1]) : null;
  const hint = rule ? rule[2](match) : '';
  return {type, message, line, hint};
}

// The first line where the output differs from what was expected, for a short hint.
export function outputDifference(got, want) {
  const a = String(got || '').replace(/\s+$/, '').split('\n');
  const b = String(want || '').replace(/\s+$/, '').split('\n');
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] ?? null) === (b[i] ?? null)) continue;
    if (a[i] === undefined) return {line: i + 1, missing: b[i]};
    if (b[i] === undefined) return {line: i + 1, extra: a[i]};
    const spaces = a[i].replace(/\s+/g, '') === b[i].replace(/\s+/g, '');
    const caps = a[i].toLowerCase() === b[i].toLowerCase();
    return {line: i + 1, got: a[i], want: b[i], spaces, caps};
  }
  return null;
}

// True when a program does nothing but print fixed values (print(12), print("Hi")):
// the answer typed out rather than worked out.
export function onlyPrintsLiterals(code) {
  const lines = String(code || '').split('\n').map(l => l.replace(/^\s+|\s+$/g, '')).filter(l => l && !l.startsWith('#'));
  const literal = /^print\(\s*(?:"[^"\\]*"|'[^'\\]*'|-?\d+(?:\.\d+)?|True|False|\[[^\]]*\]|\{[^}]*\})?\s*(?:,\s*(?:"[^"\\]*"|'[^'\\]*'|-?\d+(?:\.\d+)?|True|False))*\s*\)\s*(?:#.*)?$/;
  return lines.length > 0 && lines.every(l => literal.test(l));
}
