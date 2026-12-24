// Pseudocode runner for PyQuest: Cambridge IGCSE 0478 and AS & A Level 9618 pseudocode.
// lex() → parse() → run() (a tree-walking interpreter) and toPython() (the same program in Python 3).
// INPUT: run() takes the inputs typed so far; when it needs one more it stops with status 'input',
// and the page runs the program again from the start with the new value added. RANDOM is seeded per Run,
// so every re-run takes the same path. Nothing leaves the browser.

const KW = new Set(('DECLARE CONSTANT ARRAY OF INTEGER REAL CHAR STRING BOOLEAN DATE INPUT OUTPUT PRINT IF THEN ELSE ENDIF ' +
  'CASE OTHERWISE ENDCASE FOR TO STEP NEXT WHILE DO ENDWHILE REPEAT UNTIL PROCEDURE ENDPROCEDURE CALL FUNCTION RETURNS ' +
  'RETURN ENDFUNCTION BYREF BYVAL AND OR NOT TRUE FALSE DIV MOD OPENFILE READFILE WRITEFILE CLOSEFILE').split(' '));
const TYPES = new Set(['INTEGER', 'REAL', 'CHAR', 'STRING', 'BOOLEAN']);
const ENDERS = {IF: 'ENDIF', WHILE: 'ENDWHILE', FOR: 'NEXT', REPEAT: 'UNTIL', CASE: 'ENDCASE', PROCEDURE: 'ENDPROCEDURE', FUNCTION: 'ENDFUNCTION'};
const OPENERS = Object.fromEntries(Object.entries(ENDERS).map(([a, b]) => [b, a]));
export const BUILTINS = ['LENGTH', 'LCASE', 'UCASE', 'TO_UPPER', 'TO_LOWER', 'SUBSTRING', 'MID', 'LEFT', 'RIGHT', 'ROUND', 'RANDOM', 'RAND',
  'INT', 'DIV', 'MOD', 'NUM_TO_STR', 'STR_TO_NUM', 'IS_NUM', 'ASC', 'CHR', 'EOF'];
const BUILTIN_SET = new Set(BUILTINS);
const MAX_STEPS = 3000000;
const MAX_OUT = 4000;
const MAX_LOG = 5000;

export class PseudoError extends Error {
  constructor(line, message, hint = '') { super(message); this.line = line; this.hint = hint; }
}
const fail = (line, message, hint) => { throw new PseudoError(line, message, hint); };

/* ---------------- lexer ---------------- */
export function lex(src) {
  const toks = [];
  let i = 0, line = 1;
  const n = src.length;
  const push = (t, v, extra) => toks.push({t, v, line, ...extra});
  while (i < n) {
    const c = src[i];
    if (c === '\n') { push('nl', '\n'); i++; line++; continue; }
    if (c === ' ' || c === '\t' || c === '\r' || c === ' ') { i++; continue; }
    if (c === '/' && src[i + 1] === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(src[i + 1] || ''))) {
      let j = i;
      while (j < n && /[0-9]/.test(src[j])) j++;
      let real = false;
      if (src[j] === '.' && /[0-9]/.test(src[j + 1] || '')) { real = true; j++; while (j < n && /[0-9]/.test(src[j])) j++; }
      push('num', Number(src.slice(i, j)), {real, raw: src.slice(i, j)});
      i = j; continue;
    }
    if (c === '"' || c === '“' || c === '”') {
      let j = i + 1;
      while (j < n && src[j] !== '"' && src[j] !== '”' && src[j] !== '“' && src[j] !== '\n') j++;
      if (j >= n || src[j] === '\n') fail(line, 'This string has no closing quote mark.', 'End the text with " on the same line.');
      push('str', src.slice(i + 1, j)); i = j + 1; continue;
    }
    if (c === "'" || c === '‘' || c === '’') {
      let j = i + 1;
      while (j < n && src[j] !== "'" && src[j] !== '’' && src[j] !== '‘' && src[j] !== '\n') j++;
      if (j >= n || src[j] === '\n') fail(line, 'This character has no closing quote mark.', "A CHAR is one character in single quotes, like 'A'.");
      const v = src.slice(i + 1, j);
      if ([...v].length !== 1) fail(line, `'${v}' is not a single character.`, `Single quotes hold one CHAR. Use double quotes for a STRING: "${v}".`);
      push('char', v); i = j + 1; continue;
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i;
      while (j < n && /[A-Za-z0-9_]/.test(src[j])) j++;
      const w = src.slice(i, j);
      if (KW.has(w)) push('kw', w);
      else push('id', w, {kwLike: KW.has(w.toUpperCase())});
      i = j; continue;
    }
    const two = src.slice(i, i + 2);
    if (two === '<-') { push('op', '←'); i += 2; continue; }
    if (two === '<=' || two === '>=' || two === '<>') { push('op', two); i += 2; continue; }
    if (two === '==') fail(line, '== is Python. In pseudocode, = compares two values.', 'Write IF X = 5 THEN');
    if (two === '!=') fail(line, '!= is Python. In pseudocode, "not equal" is <>.', 'Write IF X <> 5 THEN');
    const uni = {'←': '←', '≤': '<=', '≥': '>=', '≠': '<>', '×': '*', '÷': '/'};
    if (uni[c]) { push('op', uni[c]); i++; continue; }
    if ('=<>+-*/^&()[],:'.includes(c)) { push('op', c); i++; continue; }
    if (c === '%') fail(line, '% is Python. In pseudocode, the remainder is MOD.', 'Write X MOD 2, or MOD(X, 2).');
    if (c === '#') fail(line, '# does not start a comment in pseudocode.', 'Comments start with //');
    fail(line, `The character ${c} is not used in pseudocode.`);
  }
  push('nl', '\n');
  push('eof', '');
  return toks;
}

/* ---------------- parser ---------------- */
const show = k => k.t === 'eof' ? 'the end of the program' : k.t === 'nl' ? 'the end of the line' :
  k.t === 'str' ? `"${k.v}"` : k.t === 'char' ? `'${k.v}'` : k.t === 'num' ? k.raw : k.v;

class Parser {
  constructor(toks) { this.t = toks; this.i = 0; this.routines = new Map(); this.inRoutine = null; }
  peek(o = 0) { return this.t[Math.min(this.i + o, this.t.length - 1)]; }
  next() { return this.t[this.i++]; }
  kw(v, o = 0) { const k = this.peek(o); return k.t === 'kw' && k.v === v; }
  op(v, o = 0) { const k = this.peek(o); return k.t === 'op' && k.v === v; }
  skipNl() { while (this.peek().t === 'nl') this.i++; }
  expectKw(v, why) {
    const k = this.peek();
    if (k.t === 'kw' && k.v === v) return this.next();
    if (k.t === 'id' && k.v.toUpperCase() === v) fail(k.line, `Write ${v} in capitals.`, 'Pseudocode keywords are always in capitals.');
    fail(k.line, `Expected ${v}${why ? ' ' + why : ''}, but found ${show(k)}.`);
  }
  expectOp(v, why) {
    const k = this.peek();
    if (k.t === 'op' && k.v === v) return this.next();
    fail(k.line, `Expected ${v}${why ? ' ' + why : ''}, but found ${show(k)}.`);
  }
  ident(what = 'a name') {
    const k = this.peek();
    if (k.t === 'id') return this.next();
    if (k.t === 'kw') fail(k.line, `${k.v} is a keyword, so it can't be used as ${what}.`, 'Choose another name, like Total or Count.');
    fail(k.line, `Expected ${what}, but found ${show(k)}.`);
  }
  endLine() {
    const k = this.peek();
    if (k.t === 'nl') { this.i++; return; }
    if (k.t === 'eof') return;
    if (k.t === 'kw' && (k.v === 'THEN' || k.v === 'ELSE' || OPENERS[k.v] || k.v === 'OTHERWISE')) return; // e.g. IF ... THEN ... ENDIF on one line
    fail(k.line, `Unexpected ${show(k)} here.`, 'Each statement goes on its own line.');
  }

  program() {
    const body = this.block(new Set(), 'top');
    return {body, routines: this.routines};
  }
  block(enders, owner) {
    const out = [];
    for (;;) {
      this.skipNl();
      const k = this.peek();
      if (k.t === 'eof') {
        if (owner && owner !== 'top') fail(owner.line, `This ${owner.kw} has no ${ENDERS[owner.kw]}.`, `Close it with ${ENDERS[owner.kw]}.`);
        return out;
      }
      if (k.t === 'kw' && enders.has(k.v)) return out;
      const s = this.statement();
      if (s) out.push(s);
    }
  }
  statement() {
    const k = this.peek();
    const line = k.line;
    if (k.t === 'kw') {
      switch (k.v) {
        case 'DECLARE': return this.declare();
        case 'CONSTANT': {
          this.next(); const name = this.ident('a constant name');
          if (!this.op('=') && !this.op('←')) fail(line, 'Expected = after the constant name.', 'CONSTANT Pi = 3.142');
          this.next(); const expr = this.expr(); this.endLine();
          return {k: 'const', name: name.v, expr, line};
        }
        case 'INPUT': { this.next(); const target = this.target(); this.endLine(); return {k: 'input', target, line}; }
        case 'OUTPUT': case 'PRINT': {
          this.next(); const exprs = [this.expr()];
          while (this.op(',')) { this.next(); exprs.push(this.expr()); }
          this.endLine(); return {k: 'output', exprs, line};
        }
        case 'IF': return this.ifStmt();
        case 'CASE': return this.caseStmt();
        case 'FOR': return this.forStmt();
        case 'WHILE': {
          this.next(); const cond = this.expr();
          if (this.kw('DO')) this.next();
          this.endLine();
          const body = this.block(new Set(['ENDWHILE']), {kw: 'WHILE', line});
          this.next(); this.endLine();
          return {k: 'while', cond, body, line};
        }
        case 'REPEAT': {
          this.next(); this.endLine();
          const body = this.block(new Set(['UNTIL']), {kw: 'REPEAT', line});
          this.next(); const cond = this.expr(); this.endLine();
          return {k: 'repeat', body, cond, line};
        }
        case 'PROCEDURE': case 'FUNCTION': return this.routine(k.v);
        case 'CALL': {
          this.next(); const name = this.ident('a procedure name');
          const args = this.op('(') ? this.args() : [];
          this.endLine(); return {k: 'call', name: name.v, args, line};
        }
        case 'RETURN': {
          this.next();
          if (!this.inRoutine) fail(line, 'RETURN can only be used inside a FUNCTION.');
          if (this.inRoutine.kind === 'PROCEDURE') fail(line, 'A PROCEDURE does not RETURN a value.', 'Use a FUNCTION ... RETURNS type if you need to send a value back.');
          const expr = this.expr(); this.endLine(); return {k: 'return', expr, line};
        }
        case 'OPENFILE': {
          this.next(); const file = this.expr(); this.expectKw('FOR', 'after the file name');
          const m = this.peek();
          const mode = m.t === 'id' ? m.v.toUpperCase() : '';
          if (!['READ', 'WRITE', 'APPEND'].includes(mode)) fail(line, 'Open a file FOR READ, FOR WRITE or FOR APPEND.');
          this.next(); this.endLine(); return {k: 'open', file, mode, line};
        }
        case 'READFILE': {
          this.next(); const file = this.expr(); this.expectOp(',', 'between the file name and the variable');
          const target = this.target(); this.endLine(); return {k: 'readf', file, target, line};
        }
        case 'WRITEFILE': {
          this.next(); const file = this.expr(); this.expectOp(',', 'between the file name and the data');
          const expr = this.expr(); this.endLine(); return {k: 'writef', file, expr, line};
        }
        case 'CLOSEFILE': { this.next(); const file = this.expr(); this.endLine(); return {k: 'close', file, line}; }
        default:
          if (OPENERS[k.v]) fail(line, `${k.v} without a matching ${OPENERS[k.v]}.`, `Check that every ${OPENERS[k.v]} has its ${k.v}, and that blocks close in the right order.`);
          if (k.v === 'ELSE' || k.v === 'THEN') fail(line, `${k.v} without a matching IF.`);
          if (k.v === 'OTHERWISE') fail(line, 'OTHERWISE without a matching CASE.');
          fail(line, `A statement can't start with ${k.v}.`);
      }
    }
    if (k.t === 'id') {
      const up = k.v.toUpperCase();
      if (up === 'ELSEIF' || up === 'ELIF') fail(line, 'Pseudocode has no ELSEIF.', 'Write ELSE, then a new IF ... ENDIF inside it.');
      if (up === 'ENDFOR') fail(line, 'A FOR loop ends with NEXT, not ENDFOR.', 'NEXT Count');
      if (k.v === 'print' && this.op('(', 1)) fail(line, 'print( ) is Python.', 'In pseudocode write OUTPUT "Hello".');
      if (k.v === 'input' && this.op('(', 1)) fail(line, 'input( ) is Python.', 'In pseudocode write INPUT Name.');
      if (k.kwLike && !['TRUE', 'FALSE', 'DIV', 'MOD', 'AND', 'OR', 'NOT'].includes(up)) fail(line, `Write ${up} in capitals.`, 'Pseudocode keywords are always in capitals.');
      if (this.op('(', 1) && !BUILTIN_SET.has(up)) fail(line, `To run the procedure ${k.v}, write CALL ${k.v}(...).`);
      const target = this.target();
      const a = this.peek();
      if (a.t === 'op' && a.v === '=') fail(line, `Use ← to give ${target.name} a value. = only compares.`, `Type <- if you can't type ←: ${target.name} <- 0`);
      if (a.t !== 'op' || a.v !== '←') fail(line, `Expected ← after ${target.name}, but found ${show(a)}.`, `${target.name} ← value gives ${target.name} a value.`);
      this.next();
      const expr = this.expr(); this.endLine();
      return {k: 'assign', target, expr, line};
    }
    fail(line, `A statement can't start with ${show(k)}.`);
  }
  declare() {
    const line = this.next().line;
    const names = [this.ident('a variable name').v];
    while (this.op(',')) { this.next(); names.push(this.ident('a variable name').v); }
    this.expectOp(':', 'and then a data type, like DECLARE Total : INTEGER,');
    const type = this.typeSpec(true);
    this.endLine();
    return {k: 'decl', names, type, line};
  }
  typeSpec(allowArray) {
    const k = this.peek();
    if (allowArray && k.t === 'kw' && k.v === 'ARRAY') {
      this.next();
      if (this.kw('OF') && allowArray === 'param') { this.next(); return {base: this.typeSpec(false).base, dims: []}; }
      this.expectOp('[', 'after ARRAY, like ARRAY[1:10]');
      const dims = [];
      do {
        if (dims.length) this.next();
        const lo = this.expr(); this.expectOp(':', 'between the lower and upper bound, like [1:10]'); const hi = this.expr();
        dims.push([lo, hi]);
      } while (this.op(','));
      if (dims.length > 2) fail(k.line, 'Arrays here have one or two dimensions.');
      this.expectOp(']'); this.expectKw('OF', 'after the bounds, like ARRAY[1:10] OF INTEGER');
      const base = this.typeSpec(false);
      return {base: base.base, dims};
    }
    if (k.t === 'kw' && TYPES.has(k.v)) { this.next(); return {base: k.v, dims: null}; }
    if (k.t === 'kw' && k.v === 'DATE') fail(k.line, 'DATE is not supported here.', 'Store dates as a STRING, like "07/12/2026".');
    if (k.t === 'id' && TYPES.has(k.v.toUpperCase())) fail(k.line, `Write ${k.v.toUpperCase()} in capitals.`);
    const map = {int: 'INTEGER', float: 'REAL', str: 'STRING', bool: 'BOOLEAN', string: 'STRING', integer: 'INTEGER'};
    if (k.t === 'id' && map[k.v.toLowerCase()]) fail(k.line, `${k.v} is not a pseudocode data type.`, `Use ${map[k.v.toLowerCase()]}.`);
    fail(k.line, `Expected a data type (INTEGER, REAL, CHAR, STRING or BOOLEAN), but found ${show(k)}.`);
  }
  target() {
    const name = this.ident('a variable name');
    let idx = null;
    if (this.op('[')) {
      this.next(); idx = [this.expr()];
      while (this.op(',')) { this.next(); idx.push(this.expr()); }
      this.expectOp(']');
    }
    return {name: name.v, idx, line: name.line};
  }
  ifStmt() {
    const line = this.next().line;
    const cond = this.expr();
    this.skipNl();
    if (this.peek().t === 'id' && this.peek().v.toUpperCase() === 'THEN') this.expectKw('THEN');
    if (!this.kw('THEN')) fail(this.peek().line, `Expected THEN after the IF condition, but found ${show(this.peek())}.`);
    this.next();
    const then = this.block(new Set(['ELSE', 'ENDIF']), {kw: 'IF', line});
    let els = null;
    if (this.kw('ELSE')) {
      this.next();
      els = this.block(new Set(['ENDIF']), {kw: 'IF', line});
    }
    if (!this.kw('ENDIF')) fail(line, 'This IF has no ENDIF.', 'Each IF needs its own ENDIF, even after ELSE IF.');
    this.next(); this.endLine();
    return {k: 'if', cond, then, els, line};
  }
  labelStart() {
    let o = 0;
    if (this.op('-', o)) o++;
    const k = this.peek(o);
    if (!['num', 'str', 'char', 'id'].includes(k.t) && !(k.t === 'kw' && (k.v === 'TRUE' || k.v === 'FALSE'))) return false;
    if (k.t === 'id' && o) return false;
    return this.op(':', o + 1) || this.kw('TO', o + 1) || this.op(',', o + 1) && k.t !== 'id';
  }
  caseStmt() {
    const line = this.next().line;
    this.expectKw('OF', 'after CASE, like CASE OF Choice');
    const subject = this.expr();
    this.endLine();
    const branches = [];
    let other = null;
    const stop = () => { this.skipNl(); return this.kw('ENDCASE') || this.kw('OTHERWISE') || this.labelStart() || this.peek().t === 'eof'; };
    for (;;) {
      this.skipNl();
      if (this.kw('ENDCASE')) break;
      if (this.peek().t === 'eof') fail(line, 'This CASE has no ENDCASE.');
      if (this.kw('OTHERWISE')) {
        this.next(); if (this.op(':')) this.next();
        other = [];
        while (!stop()) other.push(this.statement());
        if (!this.kw('ENDCASE')) fail(this.peek().line, 'OTHERWISE must be the last choice in a CASE.');
        break;
      }
      if (!this.labelStart()) fail(this.peek().line, `Expected a CASE value like 1 : or "A" :, but found ${show(this.peek())}.`);
      const labels = [];
      do {
        if (labels.length) this.next();
        const lo = this.unary();
        let hi = null;
        if (this.kw('TO')) { this.next(); hi = this.unary(); }
        labels.push({lo, hi});
      } while (this.op(','));
      this.expectOp(':', 'after the CASE value');
      const body = [];
      while (!stop()) body.push(this.statement());
      branches.push({labels, body, line: labels[0].lo.line});
    }
    this.next(); this.endLine();
    return {k: 'case', subject, branches, other, line};
  }
  forStmt() {
    const line = this.next().line;
    const v = this.ident('a loop variable');
    if (this.op('=')) fail(line, 'Use ← in a FOR loop.', `FOR ${v.v} ← 1 TO 10`);
    this.expectOp('←', `after ${v.v}, like FOR ${v.v} ← 1 TO 10`);
    const from = this.expr();
    this.expectKw('TO', 'in the FOR loop, like FOR Count ← 1 TO 10');
    const to = this.expr();
    let step = null;
    if (this.kw('STEP')) { this.next(); step = this.expr(); }
    this.endLine();
    const body = this.block(new Set(['NEXT']), {kw: 'FOR', line});
    const nx = this.next();
    if (this.peek().t === 'id') {
      const w = this.next();
      if (w.v.toLowerCase() !== v.v.toLowerCase()) fail(nx.line, `NEXT ${w.v} does not match FOR ${v.v}.`, `End this loop with NEXT ${v.v}.`);
    }
    this.endLine();
    return {k: 'for', name: v.v, from, to, step, body, line};
  }
  routine(kind) {
    const line = this.next().line;
    if (this.inRoutine) fail(line, `A ${kind} can't be written inside another ${this.inRoutine.kind}.`, `Finish the first one with END${this.inRoutine.kind} before starting a new one.`);
    const name = this.ident(`a ${kind.toLowerCase()} name`);
    const params = [];
    if (this.op('(')) {
      this.next();
      let mode = 'BYVAL';
      while (!this.op(')')) {
        if (params.length) this.expectOp(',', 'between parameters');
        if (this.kw('BYREF') || this.kw('BYVAL')) mode = this.next().v;
        const p = this.ident('a parameter name');
        this.expectOp(':', `and a data type after ${p.v}, like ${p.v} : INTEGER,`);
        const type = this.typeSpec('param');
        params.push({name: p.v, type, byref: mode === 'BYREF'});
      }
      this.next();
    }
    let ret = null;
    if (kind === 'FUNCTION') {
      if (!this.kw('RETURNS')) fail(line, `A FUNCTION needs RETURNS and a data type, like FUNCTION ${name.v}(...) RETURNS INTEGER.`);
      this.next(); ret = this.typeSpec(false).base;
    } else if (this.kw('RETURNS')) fail(line, 'A PROCEDURE does not return a value.', 'Use FUNCTION if it returns a value.');
    this.endLine();
    const key = name.v.toLowerCase();
    if (this.routines.has(key)) fail(line, `There is already a procedure or function called ${name.v}.`);
    this.inRoutine = {kind, name: name.v};
    const body = this.block(new Set([ENDERS[kind]]), {kw: kind, line});
    this.inRoutine = null;
    this.next(); this.endLine();
    const r = {k: kind === 'FUNCTION' ? 'func' : 'proc', kind, name: name.v, params, ret, body, line};
    this.routines.set(key, r);
    return r;
  }
  args() {
    this.expectOp('(');
    const a = [];
    while (!this.op(')')) {
      if (a.length) this.expectOp(',', 'between arguments');
      a.push(this.expr());
    }
    this.next();
    return a;
  }

  // expressions, lowest precedence first
  expr() { return this.or(); }
  or() { let a = this.and(); while (this.kw('OR')) { const line = this.next().line; a = {k: 'bin', op: 'OR', a, b: this.and(), line}; } return a; }
  and() { let a = this.not(); while (this.kw('AND')) { const line = this.next().line; a = {k: 'bin', op: 'AND', a, b: this.not(), line}; } return a; }
  not() { if (this.kw('NOT')) { const line = this.next().line; return {k: 'un', op: 'NOT', a: this.not(), line}; } return this.cmp(); }
  cmp() {
    let a = this.cat();
    while (this.peek().t === 'op' && ['=', '<>', '<', '>', '<=', '>='].includes(this.peek().v)) {
      const t = this.next(); a = {k: 'bin', op: t.v, a, b: this.cat(), line: t.line};
    }
    return a;
  }
  cat() { let a = this.add(); while (this.op('&')) { const line = this.next().line; a = {k: 'bin', op: '&', a, b: this.add(), line}; } return a; }
  add() {
    let a = this.mul();
    while (this.op('+') || this.op('-')) { const t = this.next(); a = {k: 'bin', op: t.v, a, b: this.mul(), line: t.line}; }
    return a;
  }
  mul() {
    let a = this.pow();
    while (this.op('*') || this.op('/') || this.kw('DIV') || this.kw('MOD')) { const t = this.next(); a = {k: 'bin', op: t.v, a, b: this.pow(), line: t.line}; }
    return a;
  }
  pow() {
    const a = this.unary();
    if (this.op('^')) { const line = this.next().line; return {k: 'bin', op: '^', a, b: this.pow(), line}; }
    return a;
  }
  unary() {
    if (this.op('-')) { const line = this.next().line; return {k: 'un', op: '-', a: this.unary(), line}; }
    if (this.op('+')) { this.next(); return this.unary(); }
    return this.primary();
  }
  primary() {
    const k = this.next();
    const line = k.line;
    if (k.t === 'num') return {k: 'lit', v: k.v, real: k.real, raw: k.raw, line};
    if (k.t === 'str') return {k: 'lit', v: k.v, str: true, line};
    if (k.t === 'char') return {k: 'lit', v: k.v, chr: true, line};
    if (k.t === 'kw' && (k.v === 'TRUE' || k.v === 'FALSE')) return {k: 'lit', v: k.v === 'TRUE', line};
    if (k.t === 'kw' && (k.v === 'DIV' || k.v === 'MOD') && this.op('(')) return {k: 'fn', name: k.v, args: this.args(), line};
    if (k.t === 'op' && k.v === '(') { const e = this.expr(); this.expectOp(')', 'to close the bracket'); return e; }
    if (k.t === 'id') {
      if (k.kwLike && ['AND', 'OR', 'NOT', 'TRUE', 'FALSE', 'DIV', 'MOD'].includes(k.v.toUpperCase())) fail(line, `Write ${k.v.toUpperCase()} in capitals.`);
      if (k.v === 'True' || k.v === 'False') fail(line, `${k.v} is Python. Write ${k.v.toUpperCase()}.`);
      if (this.op('(')) {
        const up = k.v.toUpperCase();
        if (BUILTIN_SET.has(up) && k.v !== up) fail(line, `Write ${up} in capitals.`);
        return {k: 'fn', name: k.v, args: this.args(), line};
      }
      if (this.op('[')) {
        this.next(); const idx = [this.expr()];
        while (this.op(',')) { this.next(); idx.push(this.expr()); }
        this.expectOp(']');
        return {k: 'var', name: k.v, idx, line};
      }
      return {k: 'var', name: k.v, idx: null, line};
    }
    if (k.t === 'nl' || k.t === 'eof') fail(line, 'This line ends before the expression is finished.');
    fail(line, `Unexpected ${show(k)} in this expression.`);
  }
}

export function parse(src) {
  return new Parser(lex(src)).program();
}

/* ---------------- interpreter ---------------- */
class NeedInput { constructor(target) { this.target = target; } }
class ReturnSig { constructor(v) { this.v = v; } }

function mulberry(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export function fmt(v) {
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
  if (typeof v === 'number') return Number.isInteger(v) ? String(v) : String(parseFloat(v.toPrecision(12)));
  if (v && v.arr) return '[array]';
  return String(v);
}
const typeOf = v => typeof v === 'boolean' ? 'BOOLEAN' : typeof v === 'number' ? (Number.isInteger(v) ? 'INTEGER' : 'REAL') :
  typeof v === 'string' ? ([...v].length === 1 ? 'CHAR' : 'STRING') : 'ARRAY';
const showVal = v => typeof v === 'string' ? `"${v}"` : fmt(v);
function fits(type, v) {
  switch (type) {
    case 'INTEGER': return typeof v === 'number' && Number.isInteger(v);
    case 'REAL': return typeof v === 'number';
    case 'STRING': return typeof v === 'string';
    case 'CHAR': return typeof v === 'string' && [...v].length === 1;
    case 'BOOLEAN': return typeof v === 'boolean';
    default: return true;
  }
}
function defaultFor(type) { return type === 'STRING' ? '' : type === 'CHAR' ? ' ' : type === 'BOOLEAN' ? false : type === 'REAL' ? 0 : 0; }

export function run(prog, opt = {}) {
  const inputs = opt.inputs || [];
  const rand = mulberry(opt.seed ?? 1);
  const disk = {...(opt.files || {})};
  const events = [];
  const trace = [];
  const log = []; // one entry per statement reached, for stepping through the run
  const notes = new Map();
  const handles = new Map();
  let inPos = 0, steps = 0, outCount = 0, depth = 0;
  const globals = {vars: new Map(), parent: null};
  const routines = prog.routines;

  const note = (key, line, text) => { if (!notes.has(key)) notes.set(key, {line, text}); };
  const tick = line => {
    if (log.length < MAX_LOG) {
      const last = log[log.length - 1];
      if (!last || last.line !== line || last.tr !== trace.length || last.ev !== events.length) log.push({line, tr: trace.length, ev: events.length});
    }
    if (++steps > MAX_STEPS) fail(line, 'The program ran for too long, so it was stopped.', 'Check that every loop can end: does the condition ever change?');
  };
  const lookup = (env, name) => { const key = name.toLowerCase(); for (let e = env; e; e = e.parent) if (e.vars.has(key)) return e.vars.get(key); return null; };
  const record = (line, name, v) => { if (trace.length < 6000) trace.push({line, name, v: fmt(v)}); };
  const out = (line, s) => {
    if (++outCount > MAX_OUT) fail(line, 'The program printed too many lines, so it was stopped.', 'Check that your loop ends.');
    events.push({t: 'out', s}); if (trace.length < 6000) trace.push({line, out: s});
  };

  function makeArray(type, dims, line, env) {
    const b = dims.map(([lo, hi]) => {
      const l = evalE(lo, env), h = evalE(hi, env);
      if (!Number.isInteger(l) || !Number.isInteger(h)) fail(line, 'Array bounds must be whole numbers.');
      if (h < l) fail(line, `The upper bound ${h} is below the lower bound ${l}.`);
      if ((h - l + 1) > 1e6) fail(line, 'That array is too big.');
      return [l, h];
    });
    const size = b.reduce((s, [l, h]) => s * (h - l + 1), 1);
    if (size > 1e6) fail(line, 'That array is too big.');
    return {arr: true, type, dims: b, data: new Array(size)};
  }
  const copyArray = a => ({arr: true, type: a.type, dims: a.dims.map(d => [...d]), data: [...a.data]});
  function offset(a, idx, line, name) {
    if (idx.length !== a.dims.length) fail(line, `${name} has ${a.dims.length} dimension${a.dims.length > 1 ? 's' : ''}, so it needs ${a.dims.length} index${a.dims.length > 1 ? 'es' : ''}, like ${name}[${a.dims.map(() => '1').join(', ')}].`);
    let off = 0;
    idx.forEach((i, d) => {
      const [lo, hi] = a.dims[d];
      if (typeof i !== 'number' || !Number.isInteger(i)) fail(line, `An array index must be a whole number, not ${showVal(i)}.`);
      if (i < lo || i > hi) fail(line, `${name}[${idx.map(fmt).join(', ')}] is outside the array: ${name} goes from ${a.dims.map(([l, h]) => `${l} to ${h}`).join(', ')}.`, 'Check the loop limits and the index.');
      off = off * (hi - lo + 1) + (i - lo);
    });
    return off;
  }

  function cellFor(target, env, line) {
    let cell = lookup(env, target.name);
    if (!cell) {
      if (routines.has(target.name.toLowerCase())) fail(line, `${target.name} is a procedure or function, not a variable.`);
      if (target.idx) fail(line, `${target.name} is not declared as an array.`, `DECLARE ${target.name} : ARRAY[1:10] OF INTEGER`);
      cell = {name: target.name, type: null, value: undefined, implicit: true};
      env.vars.set(target.name.toLowerCase(), cell);
      note('decl:' + target.name.toLowerCase(), line, `${target.name} was used without DECLARE. Cambridge expects every variable to be declared, like DECLARE ${target.name} : INTEGER.`);
    }
    return cell;
  }
  function store(target, v, env, line) {
    const cell = cellFor(target, env, line);
    if (cell.constant) fail(line, `${cell.name} is a CONSTANT, so its value can't change.`);
    if (target.idx) {
      if (!cell.value || !cell.value.arr) fail(line, `${cell.name} is not an array.`);
      const idx = target.idx.map(e => evalE(e, env));
      const a = cell.value;
      const off = offset(a, idx, line, cell.name);
      v = check(a.type, v, `${cell.name}[${idx.map(fmt).join(', ')}]`, line);
      a.data[off] = v;
      record(line, `${cell.name}[${idx.map(fmt).join(',')}]`, v);
      return;
    }
    if (cell.value && cell.value.arr) {
      if (!(v && v.arr)) fail(line, `${cell.name} is an array. Give a value to one element, like ${cell.name}[1] ← ${fmt(v)}.`);
      cell.value = copyArray(v); return;
    }
    if (v && v.arr) fail(line, `${cell.name} is not an array, so it can't hold one.`);
    cell.value = check(cell.type, v, cell.name, line);
    record(line, cell.name, cell.value);
  }
  function check(type, v, name, line) {
    if (!type || fits(type, v)) return v;
    if (type === 'INTEGER' && typeof v === 'number') fail(line, `${name} is an INTEGER, but ${fmt(v)} is not a whole number.`, `Declare ${name.replace(/\[.*/, '')} as REAL, or use ROUND(x, 0) or INT(x).`);
    if (type === 'CHAR' && typeof v === 'string') fail(line, `${name} is a CHAR, so it holds one character, not ${showVal(v)}.`, 'Declare it as STRING to hold text.');
    if (type === 'STRING' && typeof v === 'number') fail(line, `${name} is a STRING, but ${fmt(v)} is a number.`, `Use NUM_TO_STR(${fmt(v)}) to turn a number into text.`);
    const t = typeOf(v);
    fail(line, `${name} is declared as ${type}, but ${showVal(v)} is ${/^[AEIOU]/.test(t) ? 'an' : 'a'} ${t}.`);
  }
  function convertIn(text, type, name, line, where) {
    const t = text.trim();
    if (type === 'INTEGER') { if (!/^[-+]?\d+$/.test(t)) fail(line, `${name} is an INTEGER, but ${where} gave "${text}".`, 'Type a whole number, like 7.'); return Number(t); }
    if (type === 'REAL') { if (t === '' || isNaN(Number(t))) fail(line, `${name} is REAL, but ${where} gave "${text}".`, 'Type a number, like 2.5.'); return Number(t); }
    if (type === 'BOOLEAN') { const u = t.toUpperCase(); if (u !== 'TRUE' && u !== 'FALSE') fail(line, `${name} is BOOLEAN, so type TRUE or FALSE.`); return u === 'TRUE'; }
    if (type === 'CHAR') { if ([...text].length !== 1) fail(line, `${name} is a CHAR, so type exactly one character.`); return text; }
    if (type === 'STRING') return text;
    return t !== '' && !isNaN(Number(t)) && /^[-+]?(\d+\.?\d*|\.\d+)$/.test(t) ? Number(t) : text;
  }
  function targetType(target, env) {
    const cell = lookup(env, target.name);
    if (!cell) return null;
    return target.idx ? cell.value?.type ?? null : cell.type;
  }

  function evalE(e, env) {
    switch (e.k) {
      case 'lit': return e.v;
      case 'var': {
        const cell = lookup(env, e.name);
        if (!cell) {
          if (routines.has(e.name.toLowerCase())) fail(e.line, `${e.name} is a ${routines.get(e.name.toLowerCase()).kind}. Call it with brackets: ${e.name}(...).`);
          if (KW.has(e.name.toUpperCase())) fail(e.line, `Write ${e.name.toUpperCase()} in capitals.`);
          fail(e.line, `${e.name} has not been given a value yet.`, `Declare it and give it a value first, like ${e.name} ← 0.`);
        }
        if (e.idx) {
          if (!cell.value || !cell.value.arr) fail(e.line, `${cell.name} is not an array.`);
          const idx = e.idx.map(x => evalE(x, env));
          const v = cell.value.data[offset(cell.value, idx, e.line, cell.name)];
          if (v === undefined) fail(e.line, `${cell.name}[${idx.map(fmt).join(', ')}] has no value yet.`, 'Give every element a value before you use it.');
          return v;
        }
        if (cell.value === undefined) fail(e.line, `${cell.name} has been declared but has no value yet.`, `Give it a starting value first, like ${cell.name} ← 0.`);
        return cell.value;
      }
      case 'un': {
        const v = evalE(e.a, env);
        if (e.op === '-') { if (typeof v !== 'number') fail(e.line, `Can't make ${showVal(v)} negative: it is not a number.`); return -v; }
        if (typeof v !== 'boolean') fail(e.line, `NOT needs TRUE or FALSE, not ${showVal(v)}.`);
        return !v;
      }
      case 'bin': return binary(e, env);
      case 'fn': return callFn(e, env);
    }
  }
  function num(v, e, side) {
    if (typeof v !== 'number') {
      if (e.op === '+' && typeof v === 'string') fail(e.line, 'Use & to join strings, not +.', 'OUTPUT "Hello " & Name');
      fail(e.line, `${e.op} needs numbers, but ${side} is ${showVal(v)}.`, typeof v === 'string' ? 'Was it read with INPUT into an undeclared variable? DECLARE it as INTEGER or REAL.' : '');
    }
    return v;
  }
  function binary(e, env) {
    if (e.op === 'AND' || e.op === 'OR') {
      const a = evalE(e.a, env);
      if (typeof a !== 'boolean') fail(e.line, `${e.op} joins two conditions, but the left side is ${showVal(a)}.`, 'Write each comparison in full: X > 1 AND X < 10.');
      if (e.op === 'AND' && !a) return false;
      if (e.op === 'OR' && a) return true;
      const b = evalE(e.b, env);
      if (typeof b !== 'boolean') fail(e.line, `${e.op} joins two conditions, but the right side is ${showVal(b)}.`, 'Write each comparison in full: X > 1 AND X < 10.');
      return b;
    }
    const a = evalE(e.a, env), b = evalE(e.b, env);
    switch (e.op) {
      case '&': {
        if (a && a.arr || b && b.arr) fail(e.line, 'Can\'t join a whole array.');
        return fmt(a) + fmt(b);
      }
      case '+': return num(a, e, 'the left side') + num(b, e, 'the right side');
      case '-': return num(a, e, 'the left side') - num(b, e, 'the right side');
      case '*': return num(a, e, 'the left side') * num(b, e, 'the right side');
      case '/': { num(a, e, 'the left side'); if (num(b, e, 'the right side') === 0) fail(e.line, 'Division by zero.'); return a / b; }
      case '^': return Math.pow(num(a, e, 'the left side'), num(b, e, 'the right side'));
      case 'DIV': case 'MOD': return divmod(e.op, a, b, e.line);
      default: return compare(e.op, a, b, e.line);
    }
  }
  function divmod(op, a, b, line) {
    if (!Number.isInteger(a) || !Number.isInteger(b)) fail(line, `${op} works on whole numbers, not ${showVal(Number.isInteger(a) ? b : a)}.`);
    if (b === 0) fail(line, 'Division by zero.');
    const q = Math.floor(a / b);
    return op === 'DIV' ? q : a - b * q;
  }
  function compare(op, a, b, line) {
    const ta = typeof a, tb = typeof b;
    if (ta !== tb) fail(line, `Can't compare ${showVal(a)} (${typeOf(a)}) with ${showVal(b)} (${typeOf(b)}).`, ta === 'string' || tb === 'string' ? 'A number in quotes is text. Was it read with INPUT into an undeclared variable?' : '');
    if (ta === 'boolean' && op !== '=' && op !== '<>') fail(line, `TRUE and FALSE can only be compared with = or <>.`);
    switch (op) {
      case '=': return a === b;
      case '<>': return a !== b;
      case '<': return a < b;
      case '>': return a > b;
      case '<=': return a <= b;
      case '>=': return a >= b;
    }
  }
  function str(v, line, fn) { if (typeof v !== 'string') fail(line, `${fn} needs a STRING, not ${showVal(v)}.`); return v; }
  function int(v, line, fn) { if (typeof v !== 'number' || !Number.isInteger(v)) fail(line, `${fn} needs a whole number here, not ${showVal(v)}.`); return v; }
  function callFn(e, env) {
    const up = e.name.toUpperCase();
    const r = routines.get(e.name.toLowerCase());
    if (r) {
      if (r.kind === 'PROCEDURE') fail(e.line, `${r.name} is a PROCEDURE, so it gives no value back.`, `Run it on its own line with CALL ${r.name}(...).`);
      return invoke(r, e.args, env, e.line);
    }
    if (!BUILTIN_SET.has(up)) fail(e.line, `There is no function called ${e.name}.`, 'Write a FUNCTION with that name first, or check the spelling.');
    const n = e.args.length;
    const want = {LENGTH: 1, LCASE: 1, UCASE: 1, TO_UPPER: 1, TO_LOWER: 1, SUBSTRING: 3, MID: 3, LEFT: 2, RIGHT: 2, ROUND: 2, RANDOM: 0, RAND: 1, INT: 1, DIV: 2, MOD: 2, NUM_TO_STR: 1, STR_TO_NUM: 1, IS_NUM: 1, ASC: 1, CHR: 1, EOF: 1}[up];
    if (n !== want) fail(e.line, `${up} takes ${want} value${want === 1 ? '' : 's'} in its brackets, not ${n}.`, {SUBSTRING: 'SUBSTRING(Text, Start, Length)', MID: 'MID(Text, Start, Length)', ROUND: 'ROUND(Value, Places)', LEFT: 'LEFT(Text, Count)', RIGHT: 'RIGHT(Text, Count)', RANDOM: 'RANDOM() gives a number from 0 to 1.'}[up] || '');
    const a = e.args.map(x => evalE(x, env));
    const L = e.line;
    switch (up) {
      case 'LENGTH': return [...str(a[0], L, up)].length;
      case 'LCASE': case 'TO_LOWER': return str(a[0], L, up).toLowerCase();
      case 'UCASE': case 'TO_UPPER': return str(a[0], L, up).toUpperCase();
      case 'SUBSTRING': case 'MID': {
        const s = [...str(a[0], L, up)], st = int(a[1], L, up), len = int(a[2], L, up);
        if (st < 1 || len < 0 || st + len - 1 > s.length) fail(L, `${up}("${a[0]}", ${st}, ${len}) goes past the ends of the string (length ${s.length}).`, 'The first character is at position 1.');
        return s.slice(st - 1, st - 1 + len).join('');
      }
      case 'LEFT': case 'RIGHT': {
        const s = [...str(a[0], L, up)], c = int(a[1], L, up);
        if (c < 0 || c > s.length) fail(L, `${up}("${a[0]}", ${c}) asks for more characters than the string has (${s.length}).`);
        return (up === 'LEFT' ? s.slice(0, c) : s.slice(s.length - c)).join('');
      }
      case 'ROUND': {
        if (typeof a[0] !== 'number') fail(L, 'ROUND needs a number.');
        const f = 10 ** int(a[1], L, up), x = Number((a[0] * f).toPrecision(12));
        return Math.sign(x) * Math.round(Math.abs(x)) / f;
      }
      case 'RANDOM': return rand();
      case 'RAND': { if (typeof a[0] !== 'number') fail(L, 'RAND needs a number.'); return rand() * a[0]; }
      case 'INT': { if (typeof a[0] !== 'number') fail(L, `INT needs a number, not ${showVal(a[0])}.`); return Math.trunc(a[0]); }
      case 'DIV': case 'MOD': return divmod(up, a[0], a[1], L);
      case 'NUM_TO_STR': if (typeof a[0] !== 'number') fail(L, 'NUM_TO_STR needs a number.'); return fmt(a[0]);
      case 'STR_TO_NUM': { const t = str(a[0], L, up).trim(); if (t === '' || isNaN(Number(t))) fail(L, `"${a[0]}" is not a number.`, 'Check it first with IS_NUM.'); return Number(t); }
      case 'IS_NUM': { const t = str(a[0], L, up).trim(); return t !== '' && !isNaN(Number(t)); }
      case 'ASC': { const s = str(a[0], L, up); if ([...s].length !== 1) fail(L, 'ASC needs one character.'); return s.codePointAt(0); }
      case 'CHR': return String.fromCodePoint(int(a[0], L, up));
      case 'EOF': {
        const h = handles.get(str(a[0], L, up));
        if (!h) fail(L, `"${a[0]}" is not open.`, `OPENFILE "${a[0]}" FOR READ first.`);
        if (h.mode !== 'READ') fail(L, 'EOF only works on a file opened FOR READ.');
        return h.pos >= h.lines.length;
      }
    }
  }
  function invoke(r, argExprs, env, line) {
    if (argExprs.length !== r.params.length) fail(line, `${r.name} takes ${r.params.length} parameter${r.params.length === 1 ? '' : 's'}, but ${argExprs.length} ${argExprs.length === 1 ? 'was' : 'were'} given.`);
    if (++depth > 400) fail(line, 'Too many calls inside calls (the recursion never stops?).', 'Check the base case of your recursive function.');
    const local = {vars: new Map(), parent: globals};
    r.params.forEach((p, i) => {
      const ex = argExprs[i];
      if (p.byref) {
        if (ex.k !== 'var' || ex.idx) fail(line, `${p.name} is BYREF, so pass a variable, not a value.`);
        const cell = lookup(env, ex.name);
        if (!cell) fail(line, `${ex.name} has not been declared.`);
        local.vars.set(p.name.toLowerCase(), cell);
        return;
      }
      let v = evalE(ex, env);
      if (!!(v && v.arr) !== !!p.type.dims) fail(line, p.type.dims ? `${p.name} is an ARRAY parameter, so pass an array.` : `${p.name} is ${/^[AEIOU]/.test(p.type.base) ? 'an' : 'a'} ${p.type.base}, so pass one value, not a whole array.`);
      if (v && v.arr) v = copyArray(v);
      else v = check(p.type.base, v, p.name, line);
      local.vars.set(p.name.toLowerCase(), {name: p.name, type: v && v.arr ? null : p.type.base, value: v});
      if (!(v && v.arr)) record(line, p.name, v);
    });
    try {
      execBlock(r.body, local);
    } catch (s) {
      if (s instanceof ReturnSig) { depth--; return check(r.ret, s.v, `The value ${r.name} returns`, line); }
      throw s;
    }
    depth--;
    if (r.kind === 'FUNCTION') fail(r.line, `FUNCTION ${r.name} finished without a RETURN.`, 'Every FUNCTION must RETURN a value.');
    return undefined;
  }
  function cond(e, env, what) {
    const v = evalE(e, env);
    if (typeof v !== 'boolean') fail(e.line, `The ${what} must be TRUE or FALSE, but it is ${showVal(v)}.`, 'Compare something, like Count > 10.');
    return v;
  }
  function file(e, env, line) {
    const name = evalE(e, env);
    if (typeof name !== 'string') fail(line, 'A file name is a STRING, like "scores.txt".');
    return name;
  }

  function execBlock(list, env) { for (const s of list) exec(s, env); }
  function exec(s, env) {
    tick(s.line);
    switch (s.k) {
      case 'decl':
        for (const name of s.names) {
          const key = name.toLowerCase();
          if (routines.has(key)) fail(s.line, `${name} is already the name of a procedure or function.`);
          if (env.vars.get(key)?.constant) fail(s.line, `${name} is already a CONSTANT.`);
          env.vars.set(key, {name, type: s.type.dims ? null : s.type.base, value: s.type.dims ? makeArray(s.type.base, s.type.dims, s.line, env) : undefined});
        }
        return;
      case 'const': {
        const key = s.name.toLowerCase();
        if (env.vars.get(key)?.constant) fail(s.line, `${s.name} is already a CONSTANT.`);
        const v = evalE(s.expr, env);
        env.vars.set(key, {name: s.name, type: null, value: v, constant: true});
        record(s.line, s.name, v);
        return;
      }
      case 'assign': store(s.target, evalE(s.expr, env), env, s.line); return;
      case 'input': {
        if (inPos >= inputs.length) throw new NeedInput({name: s.target.name + (s.target.idx ? '[…]' : ''), type: targetType(s.target, env), line: s.line});
        const text = inputs[inPos++];
        events.push({t: 'in', s: text});
        const type = targetType(s.target, env);
        store(s.target, convertIn(text, type, s.target.name, s.line, 'the input'), env, s.line);
        return;
      }
      case 'output': out(s.line, s.exprs.map(e => { const v = evalE(e, env); if (v && v.arr) fail(s.line, 'OUTPUT one element at a time, like Scores[1].'); return fmt(v); }).join('')); return;
      case 'if': if (cond(s.cond, env, 'IF condition')) execBlock(s.then, env); else if (s.els) execBlock(s.els, env); return;
      case 'case': {
        const v = evalE(s.subject, env);
        for (const b of s.branches) {
          const hit = b.labels.some(({lo, hi}) => {
            const l = evalE(lo, env);
            if (hi === null) return typeof l === typeof v && l === v;
            const h = evalE(hi, env);
            return typeof l === typeof v && v >= l && v <= h;
          });
          if (hit) { execBlock(b.body, env); return; }
        }
        if (s.other) execBlock(s.other, env);
        return;
      }
      case 'for': {
        const from = evalE(s.from, env), to = evalE(s.to, env), step = s.step ? evalE(s.step, env) : 1;
        for (const [v, w] of [[from, 'start'], [to, 'end'], [step, 'STEP']]) if (typeof v !== 'number') fail(s.line, `The FOR loop's ${w} must be a number, not ${showVal(v)}.`);
        if (step === 0) fail(s.line, 'STEP 0 would loop for ever.');
        const target = {name: s.name, idx: null};
        for (let i = from; step > 0 ? i <= to : i >= to; i += step) {
          tick(s.line);
          store(target, i, env, s.line);
          execBlock(s.body, env);
        }
        return;
      }
      case 'while': while (cond(s.cond, env, 'WHILE condition')) { tick(s.line); execBlock(s.body, env); } return;
      case 'repeat': do { tick(s.line); execBlock(s.body, env); } while (!cond(s.cond, env, 'UNTIL condition')); return;
      case 'proc': case 'func': return;
      case 'call': {
        const r = routines.get(s.name.toLowerCase());
        if (!r) fail(s.line, `There is no procedure called ${s.name}.`, 'Write PROCEDURE ' + s.name + ' ... ENDPROCEDURE first, or check the spelling.');
        if (r.kind === 'FUNCTION') fail(s.line, `${r.name} is a FUNCTION. Use its value instead of CALL, like Result ← ${r.name}(...).`);
        invoke(r, s.args, env, s.line);
        return;
      }
      case 'return': throw new ReturnSig(evalE(s.expr, env));
      case 'open': {
        const name = file(s.file, env, s.line);
        if (handles.has(name)) fail(s.line, `"${name}" is already open.`, 'CLOSEFILE it first.');
        if (s.mode === 'READ') {
          if (!(name in disk)) fail(s.line, `There is no file called "${name}".`, 'Add it under Files, or write it first with OPENFILE ... FOR WRITE.');
          const lines = disk[name].split('\n');
          if (lines.length && lines[lines.length - 1] === '') lines.pop();
          handles.set(name, {mode: 'READ', lines, pos: 0});
        } else {
          const lines = s.mode === 'APPEND' && name in disk ? disk[name].split('\n') : [];
          if (lines.length && lines[lines.length - 1] === '') lines.pop();
          handles.set(name, {mode: s.mode, lines});
        }
        return;
      }
      case 'readf': {
        const name = file(s.file, env, s.line);
        const h = handles.get(name);
        if (!h) fail(s.line, `"${name}" is not open.`, `OPENFILE "${name}" FOR READ first.`);
        if (h.mode !== 'READ') fail(s.line, `"${name}" was opened FOR ${h.mode}, so it can't be read.`);
        if (h.pos >= h.lines.length) fail(s.line, `There are no more lines in "${name}".`, `Check EOF("${name}") before each READFILE.`);
        store(s.target, convertIn(h.lines[h.pos++], targetType(s.target, env), s.target.name, s.line, `"${name}"`), env, s.line);
        return;
      }
      case 'writef': {
        const name = file(s.file, env, s.line);
        const h = handles.get(name);
        if (!h) fail(s.line, `"${name}" is not open.`, `OPENFILE "${name}" FOR WRITE first.`);
        if (h.mode === 'READ') fail(s.line, `"${name}" was opened FOR READ, so it can't be written to.`);
        h.lines.push(fmt(evalE(s.expr, env)));
        return;
      }
      case 'close': {
        const name = file(s.file, env, s.line);
        const h = handles.get(name);
        if (!h) fail(s.line, `"${name}" is not open.`);
        if (h.mode !== 'READ') disk[name] = h.lines.map(l => l + '\n').join('');
        handles.delete(name);
        return;
      }
    }
  }

  let status = 'done', error = null, need = null;
  try {
    execBlock(prog.body, globals);
  } catch (e) {
    if (e instanceof NeedInput) { status = 'input'; need = e.target; }
    else if (e instanceof PseudoError) { status = 'error'; error = e; }
    else if (e instanceof ReturnSig) { status = 'error'; error = new PseudoError(0, 'RETURN outside a FUNCTION.'); }
    else if (e instanceof RangeError) { status = 'error'; error = new PseudoError(0, 'Too many calls inside calls.', 'Check the base case of your recursive function.'); }
    else throw e;
  }
  for (const [name, h] of handles) {
    if (h.mode !== 'READ') disk[name] = h.lines.map(l => l + '\n').join('');
    if (status === 'done') note('open:' + name, 0, `"${name}" was not closed. End with CLOSEFILE "${name}".`);
  }
  return {status, events, error, need, trace, log, notes: [...notes.values()], files: disk, steps};
}

/* ---------------- trace table ---------------- */
export function traceTable(trace, limit = 400) {
  const cols = [];
  const seen = new Set();
  let hasOut = false;
  for (const t of trace) {
    if (t.out !== undefined) { hasOut = true; continue; }
    if (!seen.has(t.name)) { seen.add(t.name); cols.push(t.name); }
  }
  if (hasOut) cols.push('OUTPUT');
  const rows = [];
  let row = null;
  for (const t of trace) {
    const key = t.out !== undefined ? 'OUTPUT' : t.name;
    const val = t.out !== undefined ? t.out : t.v;
    if (!row || key in row) { row = {}; rows.push(row); if (rows.length > limit) break; }
    row[key] = val;
  }
  const cut = rows.length > limit;
  if (cut) rows.length = limit;
  return {cols, rows, cut};
}

/* ---------------- Python ---------------- */
const PY_KW = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield print input len str int float round open range list'.split(' '));
const PY_PREC = {OR: 1, AND: 2, NOT: 3, '=': 4, '<>': 4, '<': 4, '>': 4, '<=': 4, '>=': 4, '&': 5, '+': 6, '-': 6, '*': 7, '/': 7, DIV: 7, MOD: 7, neg: 8, '^': 9};
const PY_OP = {OR: 'or', AND: 'and', '=': '==', '<>': '!=', '<': '<', '>': '>', '<=': '<=', '>=': '>=', '&': '+', '+': '+', '-': '-', '*': '*', '/': '/', DIV: '//', MOD: '%', '^': '**'};

export function toPython(prog) {
  const names = new Map(); // lower → display name
  const lines = [];
  const need = new Set();
  const globalTypes = new Map();
  const nameOf = n => {
    const key = n.toLowerCase();
    if (!names.has(key)) names.set(key, PY_KW.has(n) ? n + '_' : n);
    return names.get(key);
  };
  const scan = (list, types) => {
    for (const s of list) {
      if (s.k === 'decl') for (const n of s.names) { nameOf(n); types.set(n.toLowerCase(), s.type); }
      if (s.k === 'const') { nameOf(s.name); types.set(s.name.toLowerCase(), {base: s.expr.str ? 'STRING' : s.expr.chr ? 'CHAR' : null, dims: null}); }
      for (const b of [s.then, s.els, s.body, s.other, ...(s.branches || []).map(x => x.body)]) if (Array.isArray(b) && s.k !== 'proc' && s.k !== 'func') scan(b, types);
    }
  };
  scan(prog.body, globalTypes);

  function E(e, scope, parent = 0, right = false) {
    switch (e.k) {
      case 'lit':
        if (typeof e.v === 'boolean') return e.v ? 'True' : 'False';
        if (typeof e.v === 'string') return JSON.stringify(e.v);
        return e.raw ?? String(e.v);
      case 'var': {
        const n = nameOf(e.name);
        if (!e.idx) return n;
        const t = scope.type(e.name);
        return n + e.idx.map((x, i) => `[${idx(x, t?.dims?.[i], scope)}]`).join('');
      }
      case 'un': {
        if (e.op === 'NOT') return wrap(`not ${E(e.a, scope, 3)}`, 3, parent);
        return wrap(`-${E(e.a, scope, 8)}`, 8, parent);
      }
      case 'bin': {
        const p = PY_PREC[e.op];
        if (e.op === '&') {
          const s = x => isText(x, scope) ? E(x, scope, 6) : `str(${E(x, scope)})`;
          return wrap(`${s(e.a)} + ${s(e.b)}`, 6, parent, right);
        }
        const cmp = p === 4;
        const a = E(e.a, scope, cmp ? 5 : e.op === '^' ? p + 1 : p);
        const b = E(e.b, scope, cmp ? 5 : e.op === '^' ? p : p + 1, true);
        return wrap(`${a} ${PY_OP[e.op]} ${b}`, p, parent);
      }
      case 'fn': return fn(e, scope, parent);
    }
  }
  const wrap = (s, p, parent) => p < parent ? `(${s})` : s;
  // Arrays keep pseudocode's own index numbers: a list one longer than the upper bound, so Scores[1] is scores[1].
  const idx = (x, dim, scope) => {
    if (dim && dim[0].k === 'lit' && dim[0].v > 1) return `${E(x, scope, 6)} - ${dim[0].v}`;
    return E(x, scope);
  };
  function isText(x, scope) {
    if (x.k === 'lit') return typeof x.v === 'string';
    if (x.k === 'bin' && x.op === '&') return true;
    if (x.k === 'var') { const t = scope.type(x.name); return t && (t.base === 'STRING' || t.base === 'CHAR'); }
    if (x.k === 'fn') return ['LCASE', 'UCASE', 'TO_UPPER', 'TO_LOWER', 'SUBSTRING', 'MID', 'LEFT', 'RIGHT', 'NUM_TO_STR', 'CHR'].includes(x.name.toUpperCase()) || scope.retType(x.name) === 'STRING';
    return false;
  }
  function fn(e, scope, parent) {
    const up = e.name.toUpperCase();
    const a = e.args;
    const r = prog.routines.get(e.name.toLowerCase());
    if (r) return `${nameOf(r.name)}(${a.map(x => E(x, scope)).join(', ')})`;
    const atom = x => E(x, scope, 10);
    switch (up) {
      case 'LENGTH': return `len(${E(a[0], scope)})`;
      case 'LCASE': case 'TO_LOWER': return `${atom(a[0])}.lower()`;
      case 'UCASE': case 'TO_UPPER': return `${atom(a[0])}.upper()`;
      case 'SUBSTRING': case 'MID': {
        const lit = x => x.k === 'lit' && typeof x.v === 'number';
        const s = lit(a[1]) ? String(a[1].v - 1) : `${E(a[1], scope, 6)} - 1`;
        if (lit(a[2]) && a[2].v === 1) return `${atom(a[0])}[${s}]`;
        const end = lit(a[1]) && lit(a[2]) ? String(a[1].v - 1 + a[2].v) : lit(a[2]) ? `${E(a[1], scope, 6)} + ${a[2].v - 1}` : `${s} + ${E(a[2], scope, 7)}`;
        return `${atom(a[0])}[${s === '0' ? '' : s}:${end}]`;
      }
      case 'LEFT': return `${atom(a[0])}[:${E(a[1], scope)}]`;
      case 'RIGHT': return `${atom(a[0])}[len(${E(a[0], scope)}) - ${E(a[1], scope, 7)}:]`;
      case 'ROUND': return `round(${E(a[0], scope)}, ${E(a[1], scope)})`;
      case 'RANDOM': need.add('random'); return 'random.random()';
      case 'RAND': need.add('random'); return wrap(`random.random() * ${E(a[0], scope, 8)}`, 7, parent);
      case 'INT': return `int(${E(a[0], scope)})`;
      case 'DIV': return wrap(`${E(a[0], scope, 7)} // ${E(a[1], scope, 8)}`, 7, parent);
      case 'MOD': return wrap(`${E(a[0], scope, 7)} % ${E(a[1], scope, 8)}`, 7, parent);
      case 'NUM_TO_STR': return `str(${E(a[0], scope)})`;
      case 'STR_TO_NUM': return `float(${E(a[0], scope)})`;
      case 'IS_NUM': need.add('is_num'); return `is_num(${E(a[0], scope)})`;
      case 'ASC': return `ord(${E(a[0], scope)})`;
      case 'CHR': return `chr(${E(a[0], scope)})`;
      case 'EOF': need.add('eof'); need.add('files'); return `eof(files[${E(a[0], scope)}])`;
      default: return `${nameOf(e.name)}(${a.map(x => E(x, scope)).join(', ')})`;
    }
  }
  const pyDefault = t => t === 'STRING' ? '""' : t === 'CHAR' ? '" "' : t === 'BOOLEAN' ? 'False' : t === 'REAL' ? '0.0' : '0';
  const convert = (t, inner) => t === 'INTEGER' ? `int(${inner})` : t === 'REAL' ? `float(${inner})` : t === 'BOOLEAN' ? `${inner}.strip().upper() == "TRUE"` : inner;
  const T = (target, scope) => E({k: 'var', name: target.name, idx: target.idx}, scope);
  const tType = (target, scope) => { const t = scope.type(target.name); return t ? t.base : null; };

  function S(list, scope, ind) {
    const pad = '    '.repeat(ind);
    const start = lines.length;
    for (const s of list) {
      switch (s.k) {
        case 'decl':
          for (const n of s.names) {
            if (!s.type.dims) { lines.push(`${pad}${nameOf(n)} = ${pyDefault(s.type.base)}`); continue; }
            const size = d => d[0].k === 'lit' && d[0].v > 1 ? `${E(d[1], scope, 6)} - ${d[0].v} + 1` : d[1].k === 'lit' ? String(d[1].v + 1) : `${E(d[1], scope, 6)} + 1`;
            const [d1, d2] = s.type.dims;
            const def = pyDefault(s.type.base);
            const times = d => { const z = size(d); return z.includes(' ') ? `(${z})` : z; };
            lines.push(`${pad}${nameOf(n)} = ${d2 ? `[[${def}] * ${times(d2)} for _ in range(${size(d1)})]` : `[${def}] * ${times(d1)}`}`);
          }
          break;
        case 'const': lines.push(`${pad}${nameOf(s.name)} = ${E(s.expr, scope)}`); break;
        case 'assign': lines.push(`${pad}${T(s.target, scope)} = ${E(s.expr, scope)}`); break;
        case 'input': lines.push(`${pad}${T(s.target, scope)} = ${convert(tType(s.target, scope), 'input()')}`); break;
        case 'output': lines.push(`${pad}print(${s.exprs.map(x => E(x, scope)).join(', ')}${s.exprs.length > 1 ? ', sep=""' : ''})`); break;
        case 'if': {
          lines.push(`${pad}if ${E(s.cond, scope)}:`);
          S(s.then, scope, ind + 1);
          let els = s.els;
          while (els && els.length === 1 && els[0].k === 'if') {
            lines.push(`${pad}elif ${E(els[0].cond, scope)}:`);
            S(els[0].then, scope, ind + 1);
            els = els[0].els;
          }
          if (els) { lines.push(`${pad}else:`); S(els, scope, ind + 1); }
          break;
        }
        case 'case': {
          const subj = E(s.subject, scope, 5);
          s.branches.forEach((b, i) => {
            const test = b.labels.map(({lo, hi}) => hi ? `${E(lo, scope, 5)} <= ${subj} <= ${E(hi, scope, 5)}` : `${subj} == ${E(lo, scope, 5)}`).join(' or ');
            lines.push(`${pad}${i ? 'elif' : 'if'} ${test}:`);
            S(b.body, scope, ind + 1);
          });
          if (s.other) { lines.push(`${pad}${s.branches.length ? 'else' : 'if True'}:`); S(s.other, scope, ind + 1); }
          break;
        }
        case 'for': {
          const neg = s.step && ((s.step.k === 'un' && s.step.op === '-') || (s.step.k === 'lit' && s.step.v < 0));
          const unknown = s.step && !neg && s.step.k !== 'lit';
          const end = s.to.k === 'lit' && typeof s.to.v === 'number' ? String(s.to.v + (neg ? -1 : 1)) : `${E(s.to, scope, 6)} ${neg ? '-' : '+'} 1`;
          const endExpr = unknown ? `${E(s.to, scope, 6)} + (1 if ${E(s.step, scope, 4)} > 0 else -1)` : end;
          const st = s.step ? `, ${E(s.step, scope)}` : '';
          const from = E(s.from, scope);
          lines.push(`${pad}for ${nameOf(s.name)} in range(${from === '0' && !st ? '' : from + ', '}${endExpr}${st}):`);
          S(s.body, scope, ind + 1);
          break;
        }
        case 'while': lines.push(`${pad}while ${E(s.cond, scope)}:`); S(s.body, scope, ind + 1); break;
        case 'repeat':
          lines.push(`${pad}while True:`);
          S(s.body, scope, ind + 1);
          lines.push(`${pad}    if ${E(s.cond, scope)}:`, `${pad}        break`);
          break;
        case 'call': lines.push(`${pad}${nameOf(s.name)}(${s.args.map(x => E(x, scope)).join(', ')})`); break;
        case 'return': lines.push(`${pad}return ${E(s.expr, scope)}`); break;
        case 'open': need.add('files'); lines.push(`${pad}files[${E(s.file, scope)}] = open(${E(s.file, scope)}, "${({READ: 'r', WRITE: 'w', APPEND: 'a'})[s.mode]}")`); break;
        case 'readf': need.add('files'); lines.push(`${pad}${T(s.target, scope)} = ${convert(tType(s.target, scope), `files[${E(s.file, scope)}].readline().rstrip("\\n")`)}`); break;
        case 'writef': need.add('files'); lines.push(`${pad}files[${E(s.file, scope)}].write(${isText(s.expr, scope) ? E(s.expr, scope, 6) : `str(${E(s.expr, scope)})`} + "\\n")`); break;
        case 'close': need.add('files'); lines.push(`${pad}files[${E(s.file, scope)}].close()`); break;
      }
    }
    if (lines.length === start) lines.push(`${pad}pass`);
  }
  const assigned = (list, set = new Map()) => {
    for (const s of list) {
      if ((s.k === 'assign' || s.k === 'input' || s.k === 'readf') && !s.target.idx) set.set(s.target.name.toLowerCase(), s.target.name);
      if (s.k === 'for') set.set(s.name.toLowerCase(), s.name);
      for (const b of [s.then, s.els, s.body, s.other, ...(s.branches || []).map(x => x.body)]) if (Array.isArray(b)) assigned(b, set);
    }
    return set;
  };
  const topNames = new Set([...globalTypes.keys(), ...assigned(prog.body.filter(s => s.k !== 'proc' && s.k !== 'func')).keys()]);
  const globalScope = {type: n => globalTypes.get(n.toLowerCase()), retType: n => prog.routines.get(n.toLowerCase())?.ret};
  const defs = [];
  for (const r of prog.routines.values()) {
    const localTypes = new Map();
    r.params.forEach(p => { nameOf(p.name); localTypes.set(p.name.toLowerCase(), p.type); });
    scan(r.body, localTypes);
    const scope = {type: n => localTypes.get(n.toLowerCase()) || globalTypes.get(n.toLowerCase()), retType: globalScope.retType};
    const from = lines.length;
    lines.push(`def ${nameOf(r.name)}(${r.params.map(p => nameOf(p.name)).join(', ')}):`);
    const byref = r.params.filter(p => p.byref && !p.type.dims).map(p => p.name);
    if (byref.length) lines.push(`    # BYREF ${byref.join(', ')}: Python can't change the caller's variable here. Return the new value instead.`);
    const glob = [...assigned(r.body)].filter(([k]) => !localTypes.has(k) && topNames.has(k)).map(([, n]) => nameOf(n));
    if (glob.length) lines.push(`    global ${glob.join(', ')}`);
    S(r.body, scope, 1);
    lines.push('');
    defs.push(lines.splice(from));
  }
  S(prog.body.filter(s => s.k !== 'proc' && s.k !== 'func'), globalScope, 0);
  const main = lines.splice(0);
  if (main.length === 1 && main[0] === 'pass') main.length = 0;
  const head = [];
  if (need.has('random')) head.push('import random', '');
  if (need.has('is_num')) head.push('def is_num(text):', '    try:', '        float(text)', '        return True', '    except ValueError:', '        return False', '');
  if (need.has('eof')) head.push('def eof(file):', '    place = file.tell()', '    end = file.read(1) == ""', '    file.seek(place)', '    return end', '');
  if (need.has('files')) head.push('files = {}', '');
  return [...head, ...defs.flat(), ...main].join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

/* ---------------- examples ---------------- */
export const EXAMPLES = [
  {id: 'hello', title: 'Hello and totals', code:
`// Totalling and counting
DECLARE Total : INTEGER
DECLARE Count : INTEGER
DECLARE Mark : INTEGER

Total ← 0
FOR Count ← 1 TO 3
    OUTPUT "Enter mark ", Count
    INPUT Mark
    Total ← Total + Mark
NEXT Count

OUTPUT "Total: ", Total
OUTPUT "Average: ", Total / 3
`},
  {id: 'validate', title: 'Range check (REPEAT)', code:
`// Validation: keep asking until the value is in range
DECLARE Age : INTEGER

REPEAT
    OUTPUT "Enter an age from 11 to 18"
    INPUT Age
    IF Age < 11 OR Age > 18
      THEN
        OUTPUT "Out of range, try again"
    ENDIF
UNTIL Age >= 11 AND Age <= 18

OUTPUT "Accepted: ", Age
`},
  {id: 'grade', title: 'Grades (CASE)', code:
`DECLARE Mark : INTEGER
DECLARE Grade : CHAR

Mark ← 67
CASE OF Mark
    90 TO 100 : Grade ← 'A'
    70 TO 89  : Grade ← 'B'
    50 TO 69  : Grade ← 'C'
    OTHERWISE : Grade ← 'U'
ENDCASE

OUTPUT "Mark ", Mark, " is grade ", Grade
`},
  {id: 'search', title: 'Linear search', code:
`DECLARE Names : ARRAY[1:5] OF STRING
DECLARE Index : INTEGER
DECLARE Found : BOOLEAN
DECLARE Wanted : STRING

Names[1] ← "Ada"
Names[2] ← "Alan"
Names[3] ← "Grace"
Names[4] ← "Linus"
Names[5] ← "Tim"

Wanted ← "Grace"
Found ← FALSE
Index ← 1
WHILE Found = FALSE AND Index <= 5 DO
    IF Names[Index] = Wanted
      THEN
        Found ← TRUE
      ELSE
        Index ← Index + 1
    ENDIF
ENDWHILE

IF Found
  THEN
    OUTPUT Wanted, " is at position ", Index
  ELSE
    OUTPUT Wanted, " was not found"
ENDIF
`},
  {id: 'bubble', title: 'Bubble sort', code:
`DECLARE Nums : ARRAY[1:6] OF INTEGER
DECLARE Temp : INTEGER
DECLARE Last : INTEGER
DECLARE Swapped : BOOLEAN
DECLARE i : INTEGER

FOR i ← 1 TO 6
    Nums[i] ← INT(RANDOM() * 100)
NEXT i

Last ← 5
REPEAT
    Swapped ← FALSE
    FOR i ← 1 TO Last
        IF Nums[i] > Nums[i + 1]
          THEN
            Temp ← Nums[i]
            Nums[i] ← Nums[i + 1]
            Nums[i + 1] ← Temp
            Swapped ← TRUE
        ENDIF
    NEXT i
    Last ← Last - 1
UNTIL NOT Swapped OR Last = 0

FOR i ← 1 TO 6
    OUTPUT Nums[i]
NEXT i
`},
  {id: 'routines', title: 'Procedures and functions', code:
`PROCEDURE Stars(Number : INTEGER)
    DECLARE Line : STRING
    DECLARE i : INTEGER
    Line ← ""
    FOR i ← 1 TO Number
        Line ← Line & "*"
    NEXT i
    OUTPUT Line
ENDPROCEDURE

FUNCTION Square(Value : INTEGER) RETURNS INTEGER
    RETURN Value * Value
ENDFUNCTION

DECLARE n : INTEGER
FOR n ← 1 TO 4
    CALL Stars(n)
NEXT n
OUTPUT "7 squared is ", Square(7)
`},
  {id: 'strings', title: 'String handling', code:
`DECLARE Word : STRING
DECLARE Reversed : STRING
DECLARE i : INTEGER

Word ← "Pseudocode"
OUTPUT "Length: ", LENGTH(Word)
OUTPUT "Upper case: ", UCASE(Word)
OUTPUT "First three: ", SUBSTRING(Word, 1, 3)

Reversed ← ""
FOR i ← LENGTH(Word) TO 1 STEP -1
    Reversed ← Reversed & SUBSTRING(Word, i, 1)
NEXT i
OUTPUT "Backwards: ", Reversed
`},
  {id: 'table', title: '2D array', code:
`DECLARE Scores : ARRAY[1:3, 1:2] OF INTEGER
DECLARE Row : INTEGER
DECLARE Col : INTEGER
DECLARE RowTotal : INTEGER

FOR Row ← 1 TO 3
    FOR Col ← 1 TO 2
        Scores[Row, Col] ← Row * 10 + Col
    NEXT Col
NEXT Row

FOR Row ← 1 TO 3
    RowTotal ← 0
    FOR Col ← 1 TO 2
        RowTotal ← RowTotal + Scores[Row, Col]
    NEXT Col
    OUTPUT "Row ", Row, " total: ", RowTotal
NEXT Row
`},
  {id: 'files', title: 'Files', code:
`DECLARE Line : STRING
DECLARE Count : INTEGER

OPENFILE "names.txt" FOR WRITE
WRITEFILE "names.txt", "Ada"
WRITEFILE "names.txt", "Grace"
WRITEFILE "names.txt", "Alan"
CLOSEFILE "names.txt"

Count ← 0
OPENFILE "names.txt" FOR READ
WHILE NOT EOF("names.txt") DO
    READFILE "names.txt", Line
    Count ← Count + 1
    OUTPUT Count, ": ", Line
ENDWHILE
CLOSEFILE "names.txt"
`}
];
