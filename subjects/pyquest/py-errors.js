// Python errors in plain words. explainError(traceback) reads the last line of a
// (cleaned) traceback and the line it points at, and gives a short hint for students.

const TYPES = {int: 'a whole number (int)', float: 'a decimal number (float)', str: 'text (str)', list: 'a list', dict: 'a dictionary', tuple: 'a tuple', NoneType: 'None', bool: 'True or False (bool)'};
const typeName = t => TYPES[t] || 'a ' + t;
const cap = s => s[0].toUpperCase() + s.slice(1);

// Mistakes that show in the line itself, whatever Python calls them: [test on the line, hint].
// The line is tested with its text in quotation marks emptied, so words inside strings do not count.
const KEYWORDS = 'if|elif|else|for|while|def|class|return|import|from|try|except|break|continue|and|or|not|in|is|with|pass';
const LINE_RULES = [
  [/^(OUTPUT|PRINT)\b/, m => `${m[1]} is pseudocode. In Python use print(), with brackets: print("Hello").`],
  [/^INPUT\b/, () => 'INPUT is pseudocode. In Python write name = input("Your question ").'],
  [/^DECLARE\b/, () => 'DECLARE is pseudocode. Python needs no declaration: give the variable its first value, for example total = 0.'],
  [/^(ENDIF|ENDWHILE|ENDFUNCTION|ENDPROCEDURE|NEXT)\b/i, m => `Python has no ${m[1]}. A block ends where the indentation ends, so delete this line.`],
  [/^(REPEAT|UNTIL)\b/i, () => 'Python has no REPEAT and UNTIL. Use a while loop: while True: with an if and break inside, or a while with the opposite condition.'],
  [new RegExp(`^(${KEYWORDS})\\b`, 'i'), m => m[1] !== m[1].toLowerCase() && `Python words are in small letters: write ${m[1].toLowerCase()}, not ${m[1]}.`],
  [/^(function|func|procedure)\s+\w/i, m => `Python starts a function with def, not ${m[1]}: def name():`],
  [/^else\s+if\b/, () => 'Python joins else and if into one word, elif. Write elif, then the condition and a colon.'],
  [/^else\s+[^:\s]/, () => 'else has no condition: it runs when nothing above it was true. Write else: on its own, or use elif for another condition.'],
  [/^(if|while|elif)\b.*\bthen\b/i, () => 'Python has no THEN. End the condition with a colon (:) and indent the lines below it.'],
  [/&&/, () => 'Python uses the word and, not &&.'],
  [/\|\|/, () => 'Python uses the word or, not ||.'],
  [/=>|=</, m => `The two signs are the wrong way round. Write ${m[0] === '=>' ? '>=' : '<='}, with the = second.`],
  [/<>/, () => 'Python writes "not equal to" as !=, not <>.'],
  [/^\w+\s*(\+\+|--)/, m => `Python has no ${m[1]}. To change a counter by 1, write ${m[0].match(/\w+/)[0]} ${m[1][0]}= 1.`],
  [/\b(MOD|DIV)\b/, m => m[1] === 'MOD' ? 'Python writes MOD as %, for example 17 % 5.' : 'Python writes DIV as //, for example 17 // 5.'],
  [new RegExp(`^(${KEYWORDS})\\s*=[^=]`), m => `${m[1]} is a word Python uses itself, so it cannot be the name of a variable. Choose another name.`],
];

// [error type, test on the message, hint]. The first match wins; a hint can use
// the parts the test captured ($1, $2).
const RULES = [
  ['NameError', /name '(true|false|none|null)' is not defined/, m => `Write ${{true: 'True', false: 'False'}[m[1]] || 'None'}, with a capital letter. Python treats capitals and small letters as different.`],
  ['NameError', /name '(OUTPUT|INPUT)' is not defined/, m => `${m[1]} is pseudocode. In Python use ${m[1] === 'OUTPUT' ? 'print()' : 'input()'}.`],
  ['NameError', /name '(\w+)' is not defined\. Did you mean: '(\w+)'/, m => `Python does not know the name ${m[1]}. Did you mean ${m[2]}? Spelling and capital letters both have to match.`],
  ['NameError', /name '(\w+)' is not defined/, m => `Python does not know the name ${m[1]}. Check its spelling and capitals, and make sure it is given a value before this line. If you meant the word itself, put it in quotation marks: "${m[1]}".`],
  ['UnboundLocalError', /./, () => 'This variable is changed inside the function before it has a value there. Pass the value in as a parameter, or set it inside the function first.'],

  ['IndentationError', /expected an indented block after .* on line (\d+)/, m => `Line ${m[1]} ends with a colon, so the lines that belong to it must be indented by four spaces, starting here. If there is nothing to put there yet, write pass.`],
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
  ['SyntaxError', /invalid syntax/, (m, line) => /^print\([^"'()\d]*[a-z][^"'()]*\)?$/i.test(line) && 'If this is text to show, it needs quotation marks at both ends: print("like this").'],
  ['SyntaxError', /invalid syntax/, (m, line) => /^(elif|else)\b/.test(line) && 'elif and else must come straight after the indented block of an if, and line up with that if. Check that nothing sits between them.'],
  ['SyntaxError', /./, () => 'Python cannot read this line. Check the colons, brackets and quotation marks around the place marked with ^. The real mistake is sometimes on the line just before.'],

  ['TypeError', /can only concatenate str \(not "(\w+)"\) to str/, m => `+ can join text only to more text, not to ${typeName(m[1])}. To join them, turn the value into text with str() or use an f-string: f"Score: {score}". To do maths with text from input(), turn the text into a number first with int() or float().`],
  ['TypeError', /unsupported operand type\(s\) for .*'(function|builtin_function_or_method|method)'/, () => 'A function was used without calling it. Put brackets after its name, for example total() and not total.'],
  ['TypeError', /unsupported operand type\(s\) for .*'NoneType'/, () => 'One of the values is None. A function with no return gives None, and so does a line such as x = x.append(3) or x = print(x).'],
  ['TypeError', /cannot unpack non-iterable (\w+) object/, m => `There are two or more names on the left of =, but only one value on the right: ${typeName(m[1])}. Give one value for each name, with commas between them.`],
  ['TypeError', /unsupported operand type\(s\) for ([^:]+): '(\w+)' and '(\w+)'/, m => (m[2] === 'str' || m[3] === 'str') ? `${m[1].trim()} was used on text and ${typeName(m[2] === 'str' ? m[3] : m[2])}. input() always gives text: turn it into a number first with int() or float().` : `${m[1].trim()} cannot be used on ${typeName(m[2])} and ${typeName(m[3])}. Check what each value holds.`],
  ['TypeError', /'(<|>|<=|>=)' not supported between instances of '(\w+)' and '(\w+)'/, m => `${cap(typeName(m[2]))} cannot be compared with ${typeName(m[3])}. If one is text from input(), turn it into a number with int() first.`],
  ['TypeError', /'(\w+)' object is not callable/, m => `${cap(typeName(m[1]))} was used like a function, with brackets after it. Check for a variable with the same name as a function (such as a variable called print or sum), or a missing * in 2(3 + 4).`],
  ['TypeError', /'str' object does not support item assignment/, () => 'Strings cannot be changed in place. Build a new string instead, for example word = word[:2] + "x" + word[3:].'],
  ['TypeError', /'tuple' object does not support item assignment/, () => 'Tuples cannot be changed once made. Use a list if the values need to change.'],
  ['TypeError', /'(\w+)' object is not subscriptable/, m => m[1] === 'NoneType' ? 'This value is None, so it has no items to index. A function with no return gives None. So do .append() and .sort(): write scores.append(5) on its own line, not scores = scores.append(5).' : `A ${m[1]} has no positions to index with [ ]. Only strings, lists, tuples and dictionaries do.`],
  ['TypeError', /'(\w+)' object is not iterable/, m => `${cap(typeName(m[1]))} cannot be looped over. To repeat a number of times, use range(), for example for i in range(n):`],
  ['TypeError', /object of type '(\w+)' has no len\(\)/, m => `len() counts the items in a string, list or dictionary, not ${typeName(m[1])}.`],
  ['TypeError', /missing (\d+) required positional argument/, m => `The function was called with too few values. It needs ${m[1]} more: count the parameters in its def line.`],
  ['TypeError', /takes (\d+) positional arguments? but (\d+) (were|was) given/, m => `The function takes ${m[1]} value${m[1] === '1' ? '' : 's'} but was given ${m[2]}. Check the call, and remember a method inside a class needs self as its first parameter.`],
  ['TypeError', /list indices must be integers or slices, not (\w+)/, m => `A list position must be a whole number, not ${typeName(m[1])}. Use int(), or // instead of / when working out the position.`],
  ['TypeError', /'(\w+)' object cannot be interpreted as an integer/, m => `A whole number is needed here, not ${typeName(m[1])}. range() needs whole numbers: use int(), or // instead of /.`],
  ['TypeError', /./, () => 'A value of the wrong type was used here (for example text where a number is needed). Use type(value) to see what a value really is.'],

  ['IndexError', /list assignment index out of range/, () => 'The list has no item at that position yet, so it cannot be changed. Use .append() to add a new item to the end.'],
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
  ['AttributeError', /'(str|list|tuple|dict|set)' object has no attribute '(length|len|size|count|Length)'/, () => 'To find how many items or characters there are, use len(), with the value inside the brackets: len(word).'],
  ['AttributeError', /'list' object has no attribute '(push|add)'/, () => 'To add an item to the end of a list, use .append().'],
  ['AttributeError', /'(\w+)' object has no attribute '(\w+)'/, m => m[1] === 'NoneType' ? `This value is None, so it has no .${m[2]}. A function with no return gives None, and so does a list method such as .sort(): it changes the list and gives back None.` : `A ${m[1]} has no .${m[2]}. Check the spelling, and which methods a ${m[1]} has: for example a list uses .append(), not .push().`],
  ['AttributeError', /./, () => 'That name after the dot does not exist. Check its spelling.'],
  ['ModuleNotFoundError', /'maths'/, () => 'The module is called math, with no s: import math.'],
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
  // The student's line is printed under the last main.py frame.
  const source = at ? (text.slice(at.index).split('\n')[1] || '').trim() : '';
  let hint = '';
  if (type === 'SyntaxError') {
    const bare = source.replace(/"[^"]*"|'[^']*'/g, '""').replace(/#.*$/, '').trim();
    for (const [test, say] of LINE_RULES) if (test.test(bare) && (hint = say(bare.match(test)) || '')) break;
  }
  if (!hint) for (const [t, test, say] of RULES) if (t === type && test.test(message) && (hint = say(message.match(test), source) || '')) break;
  return {type, message, line, hint};
}

// Output that shows a common slip, whatever the task: a function that was never called, an
// object printed as it is, or None from a function with no return. '' when there is none.
export function oddOutput(got, want) {
  const out = String(got || '');
  const call = out.match(/<function (\w+) at 0x|<built-in function (\w+)>/);
  if (call) return `Your program printed the function itself. Put brackets after its name to run it: ${call[1] || call[2]}(). `;
  if (/<__main__\.\w+ object at 0x/.test(out)) return 'Your program printed the object itself. Print one of its attributes, or what one of its methods returns. ';
  if (/^None$/m.test(out) && !/^None$/m.test(String(want || ''))) return 'The None comes from printing the result of a function that has no return. Use return inside the function, or call it without print(). ';
  return '';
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
  // A list or dictionary counts only when it is written out: [n * n for n in range(5)] is worked out.
  const worked = l => /[+*/%]|\b(?!True\b|False\b|None\b)[A-Za-z_]\w*/.test(l.replace(/"[^"]*"|'[^']*'/g, '').replace(/#.*$/, '').replace(/^print/, ''));
  return lines.length > 0 && lines.every(l => literal.test(l) && !worked(l));
}
