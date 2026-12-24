export const el = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
};
export function link(text, href, className) {
  const node = el('a', text, className);
  node.href = href;
  return node;
}
export function button(text, click, secondary = false) {
  const node = el('button', text, secondary ? 'sw-secondary' : '');
  node.type = 'button';
  node.addEventListener('click', click);
  return node;
}
export function label(text, input) {
  const node = el('label', text);
  node.append(input);
  return node;
}
export function select(options) {
  const node = el('select');
  options.forEach(([value, name]) => node.add(new Option(name, value)));
  return node;
}
export function input(initial = '', type = 'text') {
  const node = el('input');
  node.type = type;
  node.value = initial;
  return node;
}
export function textarea(text = '', rows = 5) {
  const node = el('textarea', text);
  node.rows = rows;
  node.maxLength = 12000;
  return node;
}
export function status() {
  const node = el('p', '', 'sw-status');
  node.setAttribute('role', 'status');
  return node;
}
export function details(title, body) {
  const node = el('details');
  node.append(el('summary', title), typeof body === 'string' ? el('p', body) : body);
  return node;
}
export function table(rows) {
  const node = el('table');
  const head = el('thead');
  const body = el('tbody');
  rows.forEach((values, index) => {
    const row = el('tr');
    values.forEach(value => {
      const cell = el(index ? 'td' : 'th', value);
      if (!index) cell.scope = 'col';
      row.append(cell);
    });
    if (index) body.append(row);
    else head.append(row);
  });
  node.append(head, body);
  return node;
}
