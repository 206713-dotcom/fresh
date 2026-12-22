// Ways into the course for a student who is not following it in order. Every lesson is open.

// Topics to revise, as chips above the lesson list: [address, name, lesson ids in a good order].
export const TOPICS = [
  ['if', 'If statements', ['conditions', 'booleans']],
  ['loops', 'Loops', ['loops', 'while', 'nested-loops', 'enumerate']],
  ['lists', 'Lists', ['lists', 'slicing', 'min-max-plus', 'sorting', 'comprehensions']],
  ['strings', 'Strings', ['strings', 'slicing', 'fstrings', 'string-count-plus']],
  ['input', 'User input', ['project', 'while', 'exceptions']],
  ['maths', 'Maths', ['maths', 'round-plus', 'modules', 'randomness']],
  ['functions', 'Functions', ['functions', 'recursion', 'lambda']],
  ['files', 'Files', ['file-like', 'csv']],
  ['search', 'Searching and sorting', ['binary-search-idea', 'binary-search', 'sorting', 'sorting-key']],
  ['binary', 'Binary and hex', ['binary-convert', 'hex-convert', 'binary-convert-plus', 'hex-convert-plus', 'bitwise']],
  ['errors', 'Errors', ['exceptions', 'exceptions-plus', 'testing']]
];

// The lessons each lesson leans on most, named at its top while they are unfinished.
export const BUILDS_ON = {
  conditions: ['variables'], loops: ['variables'], lists: ['variables'], functions: ['variables', 'maths'], dictionary: ['lists'],
  strings: ['variables'], project: ['variables', 'conditions'], while: ['conditions'], booleans: ['conditions'],
  tuples: ['lists'], sets: ['lists'], slicing: ['lists', 'strings'], fstrings: ['variables'],
  'nested-loops': ['loops'], sorting: ['lists'], comprehensions: ['loops', 'lists'], exceptions: ['project'],
  modules: ['functions'], randomness: ['modules', 'lists'], enumerate: ['loops', 'lists'], zip: ['loops', 'lists'],
  'sets-advanced': ['sets'], recursion: ['functions', 'conditions'], classes: ['functions'], inheritance: ['classes'],
  lambda: ['functions', 'sorting'], generators: ['functions', 'loops'], regex: ['strings'], json: ['dictionary'],
  testing: ['functions'], csv: ['loops', 'lists'], 'binary-search': ['binary-search-idea', 'while'], 'type-hints': ['functions'],
  bitwise: ['binary-convert'], 'hex-convert': ['binary-convert'], 'format-round': ['fstrings'],
  'sorting-key': ['sorting', 'functions'], 'any-all': ['lists', 'booleans'], 'lambda-func': ['functions'], 'dict-comprehension': ['comprehensions', 'dictionary'],
  'regex-intro': ['strings'], 'classes-init': ['classes'], 'file-like': ['loops', 'strings'], 'binary-search-idea': ['lists', 'maths'],
  'enumerate-plus': ['loops', 'lists'], 'zip-plus': ['lists', 'dictionary'], 'unpack-plus': ['tuples'], 'round-plus': ['maths'],
  'min-max-plus': ['lists'], 'string-count-plus': ['strings'], 'counter-plus': ['dictionary'], 'json-load-plus': ['dictionary', 'lists'],
  'json-write-plus': ['dictionary'], 'date-plus': ['modules'], 'combinations-plus': ['lists', 'modules'], 'binary-convert-plus': ['binary-convert'],
  'hex-convert-plus': ['hex-convert'], 'filter-comprehension-plus': ['comprehensions'], 'pathlib-plus': ['strings'], 'exceptions-plus': ['exceptions', 'functions']
};
