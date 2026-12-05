// "Picture it" diagrams for IGCSE CS lessons: one labelled SVG per lesson where a picture beats a paragraph.
// Plain SVG strings (no images, no scripts), coloured by CSS in visual.css so they follow the site theme.
const W = 640;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const box = (x, y, w, h, label, cls = 'b', sub = '') => `<g class="${cls}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/><text x="${x + w / 2}" y="${y + h / 2 + (sub ? -3 : 5)}" text-anchor="middle">${esc(label)}</text>${sub ? `<text class="s" x="${x + w / 2}" y="${y + h / 2 + 14}" text-anchor="middle">${esc(sub)}</text>` : ''}</g>`;
const txt = (x, y, s, cls = '', anchor = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${esc(s)}</text>`;
function arr(x1, y1, x2, y2, cls = 'l') {
  const a = Math.atan2(y2 - y1, x2 - x1), h = 9, s = .45;
  const p = [[x2, y2], [x2 - h * Math.cos(a - s), y2 - h * Math.sin(a - s)], [x2 - h * Math.cos(a + s), y2 - h * Math.sin(a + s)]].map(q => q.map(n => n.toFixed(1)).join(',')).join(' ');
  return `<g class="${cls}"><line x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}"/><polygon points="${p}"/></g>`;
}
const svg = (h, body, label) => `<svg class="dg" viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;

// logic gate symbols, drawn with inputs on the left and the output on the right
function gate(kind, x, y) {
  const w = 70, h = 50, out = x + w + (kind.startsWith('N') ? 12 : 0);
  let body = '';
  const and = `M${x} ${y}h${w - h / 2}a${h / 2} ${h / 2} 0 0 1 0 ${h}h-${w - h / 2}z`;
  const or = `M${x - 4} ${y}q${w * .55} 0 ${w + 4} ${h / 2}q-${w * .45} ${h / 2} -${w + 4} ${h / 2}q${w * .22} -${h / 2} 0 -${h}z`;
  if (kind === 'NOT') body = `<path d="M${x} ${y}l${w - 12} ${h / 2}l-${w - 12} ${h / 2}z"/><circle cx="${x + w - 6}" cy="${y + h / 2}" r="6"/>`;
  else if (kind === 'AND' || kind === 'NAND') body = `<path d="${and}"/>`;
  else body = `<path d="${or}"/>${kind === 'XOR' ? `<path class="open" d="M${x - 14} ${y}q${w * .22} ${h / 2} 0 ${h}"/>` : ''}`;
  if (kind === 'NAND' || kind === 'NOR') body += `<circle cx="${x + w + 6}" cy="${y + h / 2}" r="6"/>`;
  const ins = kind === 'NOT' ? [y + h / 2] : [y + 14, y + h - 14];
  const wires = ins.map(iy => `<line x1="${x - 34}" y1="${iy}" x2="${x + (kind === 'NOT' ? 0 : 6)}" y2="${iy}"/>`).join('') + `<line x1="${kind === 'NOT' ? x + w : out}" y1="${y + h / 2}" x2="${out + 30}" y2="${y + h / 2}"/>`;
  return `<g class="gate"><g class="w">${wires}</g>${body}</g>${txt(x + w / 2 - 4, y + h + 22, kind, 'k')}`;
}

export const DIAGRAMS = {
  '1.1': {title: 'Binary place values', caption: 'Each bit is worth double the one to its right. Add the place values where there is a 1. Split the byte into two nibbles to read it in hex.', svg: svg(230, (() => {
    const v = [128, 64, 32, 16, 8, 4, 2, 1], bits = [1, 0, 1, 1, 0, 1, 0, 1];
    return v.map((n, i) => `${txt(64 + i * 66, 34, n, 'm')}${box(36 + i * 66, 46, 56, 56, bits[i], bits[i] ? 'a' : 'b')}`).join('')
      + txt(320, 132, '128 + 32 + 16 + 4 + 1 = 181', 'big')
      + `<g class="brace"><path d="M40 150v10h256v-10M304 150v10h256v-10"/></g>`
      + txt(168, 186, '1011 = 11 = B', 'm') + txt(432, 186, '0101 = 5', 'm') + txt(320, 218, '10110101₂ = 181₁₀ = B5₁₆', 'k');
  })(), 'An 8-bit binary number with place values 128 to 1, showing 10110101 equals 181 and B5 in hex')},

  '1.2': {title: 'Sampling a sound wave', caption: 'The sound wave is measured at regular intervals. A higher sample rate takes more samples per second; a higher sample resolution gives each sample more bits. Both improve accuracy and increase file size.', svg: svg(220, (() => {
    let path = 'M30 110', bars = '';
    for (let x = 30; x <= 610; x += 4) path += `L${x} ${(110 - 70 * Math.sin((x - 30) / 58) * Math.cos((x - 30) / 190)).toFixed(1)}`;
    for (let x = 50; x <= 600; x += 40) { const y = 110 - 70 * Math.sin((x - 30) / 58) * Math.cos((x - 30) / 190); bars += `<line x1="${x}" y1="110" x2="${x}" y2="${y.toFixed(1)}"/><circle cx="${x}" cy="${y.toFixed(1)}" r="4.5"/>`; }
    return `<line class="axis" x1="30" y1="110" x2="615" y2="110"/><path class="wave" d="${path}"/><g class="samp">${bars}</g>${txt(320, 206, 'each dot = one sample, stored as a binary number', 'k')}`;
  })(), 'A sound wave with regular sample points marked along it')},

  '1.3': {title: 'File size and compression', caption: 'Work out file sizes from the formula, then shrink them. Lossless compression (like RLE) rebuilds the original exactly; lossy compression removes data people are unlikely to notice.', svg: svg(220,
    box(20, 20, 600, 50, 'Image size (bits) = width × height × colour depth', 'a')
    + box(20, 92, 290, 108, '', 'b') + txt(165, 120, 'Lossless: run-length encoding', 'h') + txt(165, 152, 'AAAAABBBCC', 'm') + txt(165, 182, '→  5A 3B 2C', 'm')
    + box(330, 92, 290, 108, '', 'b') + txt(475, 120, 'Lossy', 'h') + txt(475, 152, 'lower resolution or colour depth,', '') + txt(475, 176, 'remove sounds people cannot hear', ''),
    'The image file size formula with run-length encoding and lossy compression examples')},

  '2.1': {title: 'Inside a packet', caption: 'Data is split into packets. Each packet can take a different route; the packet number lets the receiver put them back in order, and the trailer lets it check for errors.', svg: svg(210,
    box(20, 30, 220, 80, 'Header', 'a', 'sender IP · receiver IP · packet no.') + box(240, 30, 250, 80, 'Payload', 'b', 'the actual data') + box(490, 30, 130, 80, 'Trailer', 'c', 'error check')
    + arr(40, 150, 600, 150) + txt(320, 180, 'packets travel separately and are reassembled in order (packet switching)', 'k'),
    'A packet made of a header, payload and trailer')},

  '2.2': {title: 'Parity check', caption: 'With even parity the sender sets the parity bit so the byte has an even number of 1s. If one bit flips in transmission, the count becomes odd and the error is detected.', svg: svg(210, (() => {
    const sent = [1, 1, 0, 1, 0, 0, 1, 0], got = [1, 1, 0, 0, 0, 0, 1, 0];
    const row = (b, y, flip) => b.map((x, i) => box(150 + i * 56, y, 48, 44, x, i === 0 ? 'c' : flip === i ? 'bad' : x ? 'a' : 'b')).join('');
    return txt(70, 58, 'Sent', 'h') + row(sent, 32) + txt(70, 138, 'Received', 'h') + row(got, 112, 3) + txt(174, 190, 'parity bit', 'k') + txt(500, 190, '3 ones: odd → error detected', 'k');
  })(), 'A byte sent with even parity and received with one bit flipped')},

  '2.3': {title: 'Symmetric and asymmetric encryption', caption: 'Symmetric: the same key encrypts and decrypts, so the key itself must be shared safely. Asymmetric: anyone can encrypt with the public key, but only the private key can decrypt.', svg: svg(230,
    txt(20, 30, 'Symmetric', 'h', 'start') + box(20, 44, 130, 50, 'Plaintext') + arr(150, 69, 240, 69) + box(240, 44, 160, 50, 'Ciphertext', 'a') + arr(400, 69, 490, 69) + box(490, 44, 130, 50, 'Plaintext')
    + txt(195, 60, 'same key', 'k') + txt(445, 60, 'same key', 'k')
    + txt(20, 136, 'Asymmetric', 'h', 'start') + box(20, 150, 130, 50, 'Plaintext') + arr(150, 175, 240, 175) + box(240, 150, 160, 50, 'Ciphertext', 'a') + arr(400, 175, 490, 175) + box(490, 150, 130, 50, 'Plaintext')
    + txt(195, 166, 'public key', 'k') + txt(445, 166, 'private key', 'k'),
    'Symmetric encryption uses one key; asymmetric uses a public key to encrypt and a private key to decrypt')},

  '3.1': {title: 'Von Neumann architecture', caption: 'Instructions and data share one memory. The CPU fetches an instruction (address from the PC goes to the MAR along the address bus), decodes it in the CU and executes it, using the ALU for calculations.', svg: svg(270,
    `<g class="b"><rect x="20" y="20" width="360" height="230" rx="14"/></g>` + txt(40, 44, 'CPU', 'h', 'start')
    + box(40, 60, 150, 70, 'Control unit', 'a', 'CU: decodes, controls') + box(210, 60, 150, 70, 'ALU', 'a', 'arithmetic and logic')
    + ['PC', 'MAR', 'MDR', 'CIR', 'ACC'].map((r, i) => box(40 + i * 64, 160, 56, 40, r, 'c')).join('') + txt(200, 226, 'registers', 'k')
    + box(470, 40, 150, 210, 'Memory (RAM)', 'b', 'instructions and data')
    + arr(380, 90, 470, 90, 'l bus') + txt(425, 82, 'address bus', 'k') + `<g class="l bus"><line x1="380" y1="145" x2="470" y2="145"/><polygon points="380,145 389,140 389,150"/><polygon points="470,145 461,140 461,150"/></g>` + txt(425, 137, 'data bus', 'k')
    + `<g class="l bus"><line x1="380" y1="200" x2="470" y2="200"/><polygon points="380,200 389,195 389,205"/><polygon points="470,200 461,195 461,205"/></g>` + txt(425, 192, 'control bus', 'k'),
    'The CPU with control unit, ALU and registers, connected to memory by the address, data and control buses')},

  '3.3': {title: 'Primary and secondary storage', caption: 'Primary storage is directly accessed by the CPU: RAM is volatile, ROM is not. Secondary storage is non-volatile and keeps files when the power is off.', svg: svg(230,
    txt(160, 30, 'Primary', 'h') + box(30, 44, 120, 60, 'RAM', 'a', 'volatile') + box(170, 44, 120, 60, 'ROM', 'a', 'non-volatile')
    + txt(160, 140, 'CPU accesses directly', 'k')
    + txt(475, 30, 'Secondary (non-volatile)', 'h') + box(340, 44, 130, 60, 'Magnetic', 'b', 'HDD: moving platters') + box(480, 44, 140, 60, 'Optical', 'b', 'CD, DVD, Blu-ray') + box(340, 116, 280, 60, 'Solid state', 'b', 'SSD, USB stick: NAND flash, no moving parts')
    + txt(320, 214, 'faster, smaller, closer to the CPU  ←  →  slower, larger, cheaper per GB', 'k'),
    'RAM and ROM as primary storage beside magnetic, optical and solid state secondary storage')},

  '3.4': {title: 'Devices on a network', caption: 'Every device has a NIC with a unique MAC address. The router sends packets between the local network and the internet using IP addresses.', svg: svg(220,
    box(20, 30, 130, 50, 'Laptop', 'b', 'NIC · MAC') + box(20, 90, 130, 50, 'Phone', 'b', 'NIC · MAC') + box(20, 150, 130, 50, 'Printer', 'b', 'NIC · MAC')
    + arr(150, 55, 260, 105) + arr(150, 115, 260, 115) + arr(150, 175, 260, 125)
    + box(260, 80, 140, 70, 'Router', 'a', 'routes by IP address') + arr(400, 115, 480, 115) + box(480, 80, 140, 70, 'Internet', 'c', 'public IP'),
    'Local devices with NICs connect to a router that connects to the internet')},

  '4.1': {title: 'Layers of software', caption: 'Applications run on the operating system, which runs on firmware and hardware. When an interrupt arrives, the processor finishes its current instruction, saves its state and runs the interrupt service routine.', svg: svg(230,
    box(20, 20, 330, 42, 'User', 'c') + box(20, 68, 330, 42, 'Application software', 'b') + box(20, 116, 330, 42, 'Operating system', 'a') + box(20, 164, 330, 42, 'Firmware (bootloader) · Hardware', 'b')
    + txt(490, 34, 'Interrupt', 'h') + box(390, 48, 200, 36, 'interrupt signal', 'bad') + arr(490, 84, 490, 104) + box(390, 104, 200, 36, 'save state, run ISR', 'b') + arr(490, 140, 490, 160) + box(390, 160, 200, 36, 'restore and continue', 'b'),
    'Software layers from user down to hardware, and the steps when an interrupt is handled')},

  '4.2': {title: 'Compiler or interpreter?', caption: 'A compiler translates the whole program into an executable file before it runs and reports all errors at the end. An interpreter translates and runs one line at a time and stops at the first error.', svg: svg(220,
    txt(20, 30, 'Compiler', 'h', 'start') + box(20, 44, 150, 50, 'Source code') + arr(170, 69, 250, 69) + box(250, 44, 150, 50, 'Compiler', 'a', 'whole program') + arr(400, 69, 480, 69) + box(480, 44, 140, 50, 'Executable', 'c')
    + txt(20, 136, 'Interpreter', 'h', 'start') + box(20, 150, 150, 50, 'Source code') + arr(170, 175, 250, 175) + box(250, 150, 150, 50, 'Interpreter', 'a', 'line by line') + arr(400, 175, 480, 175) + box(480, 150, 140, 50, 'Runs now', 'b'),
    'A compiler turns source code into an executable; an interpreter runs it line by line')},

  '5.1': {title: 'Anatomy of a URL', caption: 'The browser sends the domain name to a DNS server, which returns the IP address of the web server. The browser then requests the page and renders the HTML it receives.', svg: svg(230,
    box(20, 30, 120, 50, 'https://', 'a') + box(140, 30, 250, 50, 'www.gisfresh.me', 'c') + box(390, 30, 230, 50, '/subjects/index.html', 'b')
    + txt(80, 104, 'protocol', 'k') + txt(265, 104, 'domain name', 'k') + txt(505, 104, 'file name / path', 'k')
    + box(20, 140, 140, 50, 'Browser') + arr(160, 165, 245, 165) + box(245, 140, 140, 50, 'DNS server', 'a', 'name → IP') + arr(385, 165, 470, 165) + box(470, 140, 150, 50, 'Web server', 'b', 'sends HTML'),
    'A URL split into protocol, domain name and path, with the DNS lookup steps')},

  '5.3': {title: 'Threats and defences', caption: 'Match each threat to how it is prevented. Exam answers need the threat described and a specific defence, not just a name.', svg: svg(230,
    [['Malware', 'anti-malware, updates'], ['Phishing', 'check sender, never click links'], ['Brute force', 'long passwords, lockouts'], ['Data interception', 'encryption'], ['DDoS', 'firewall, proxy server'], ['Hacking', 'firewall, two-step verification']]
      .map(([a, b], i) => box(20 + (i % 3) * 205, 20 + Math.floor(i / 3) * 105, 190, 90, a, i % 2 ? 'b' : 'a', b)).join(''),
    'Six cyber security threats with how to prevent each')},

  '6.1': {title: 'An automated system', caption: 'Sensors measure the environment. Analogue readings pass through an ADC, the microprocessor compares them with stored values and switches actuators. The loop repeats continuously.', svg: svg(220,
    box(20, 60, 120, 60, 'Sensor', 'b', 'e.g. temperature') + arr(140, 90, 180, 90) + box(180, 60, 90, 60, 'ADC', 'c') + arr(270, 90, 310, 90) + box(310, 50, 150, 80, 'Microprocessor', 'a', 'compare with set value') + arr(460, 90, 500, 90) + box(500, 60, 120, 60, 'Actuator', 'b', 'e.g. heater, motor')
    + `<g class="l"><path class="open" d="M560 120v50H80v-44"/><polygon points="80,121 75,131 85,131"/></g>` + txt(320, 192, 'the environment changes, and the sensor measures it again', 'k'),
    'Sensor to ADC to microprocessor to actuator, in a feedback loop')},

  '7.1': {title: 'Program development life cycle', caption: 'Analysis finds out what is needed; design plans how (structure diagrams, flowcharts, pseudocode); coding writes it; testing checks it works with test data.', svg: svg(220,
    ['Analysis', 'Design', 'Coding', 'Testing'].map((s, i) => box(20 + i * 160, 60, 130, 64, s, i % 2 ? 'b' : 'a', ['requirements', 'algorithms', 'write + iterate', 'test data'][i])).join('')
    + [0, 1, 2].map(i => arr(150 + i * 160, 92, 180 + i * 160, 92)).join('') + `<g class="l"><path class="open" d="M565 124v40H85v-34"/><polygon points="85,126 80,136 90,136"/></g>` + txt(320, 190, 'repeat when testing finds problems', 'k'),
    'The four stages: analysis, design, coding and testing, in a cycle')},

  '7.5': {title: 'Choosing test data', caption: 'For an input that must be from 1 to 100: normal data is accepted, abnormal data is rejected, extreme data is the largest and smallest accepted values, and boundary data tests either side of each limit.', svg: svg(180, (() => {
    const pts = [[-5, 'abnormal', 'bad', 60], [0, 'boundary', 'c', 140], [1, 'extreme', 'a', 210], [50, 'normal', 'a', 320], [100, 'extreme', 'a', 430], [101, 'boundary', 'c', 500], [120, 'abnormal', 'bad', 580]];
    return `<line class="axis" x1="30" y1="90" x2="610" y2="90"/><g class="okband"><rect x="200" y="78" width="240" height="24" rx="6"/></g>` + txt(320, 160, 'accepted range: 1 to 100', 'k')
      + pts.map(([n, l, c, x]) => `<g class="${c}"><circle cx="${x}" cy="90" r="7"/></g>${txt(x, 62, n, 'm')}${txt(x, 124, l, 'k')}`).join('');
  })(), 'A number line with abnormal, boundary, extreme and normal test data for a range of 1 to 100')},

  '8.1b': {title: 'Sequence, selection, iteration', caption: 'Every algorithm is built from three constructs: steps in order (sequence), a choice of path (selection: IF or CASE) and repetition (iteration: FOR, WHILE or REPEAT).', svg: svg(250,
    txt(105, 26, 'Sequence', 'h') + box(45, 40, 120, 40, 'step 1') + arr(105, 80, 105, 100) + box(45, 100, 120, 40, 'step 2') + arr(105, 140, 105, 160) + box(45, 160, 120, 40, 'step 3')
    + txt(320, 26, 'Selection', 'h') + `<g class="a"><path d="M320 40l55 30l-55 30l-55 -30z"/></g>` + txt(320, 75, 'x > 5 ?') + arr(265, 70, 240, 130) + arr(375, 70, 400, 130) + box(195, 130, 90, 40, 'Yes path', 'b') + box(355, 130, 90, 40, 'No path', 'b') + txt(240, 104, 'yes', 'k') + txt(400, 104, 'no', 'k')
    + txt(545, 26, 'Iteration', 'h') + box(485, 40, 120, 40, 'loop body') + arr(545, 80, 545, 110) + `<g class="a"><path d="M545 110l55 28l-55 28l-55 -28z"/></g>` + txt(545, 143, 'done?')
    + `<g class="l"><path class="open" d="M490 138h-16V60h11"/><polygon points="485,60 476,55 476,65"/></g>` + txt(458, 100, 'no', 'k') + arr(545, 166, 545, 200) + txt(568, 192, 'yes', 'k'),
    'Flowchart fragments for sequence, selection and iteration')},

  '8.2': {title: 'A 2D array', caption: 'A 2D array is a table of one data type. Each element is found by its row index and column index, for example Scores[2, 3]. Nested loops visit every element.', svg: svg(230, (() => {
    let g = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) g += box(160 + c * 90, 40 + r * 54, 84, 48, [[12, 7, 15, 9], [4, 18, 11, 6], [10, 3, 14, 20]][r][c], r === 1 && c === 2 ? 'a' : 'b');
    return g + [1, 2, 3, 4].map((c, i) => txt(202 + i * 90, 28, c, 'm')).join('') + [1, 2, 3].map((r, i) => txt(140, 70 + i * 54, r, 'm')).join('')
      + txt(70, 70, 'row', 'k') + txt(530, 28, '← column', 'k', 'start') + txt(320, 222, 'Scores[2, 3] = 11 (row 2, column 3)', 'k');
  })(), 'A 3 by 4 array of numbers with the element at row 2, column 3 highlighted')},

  '9.1': {title: 'Fields and records', caption: 'A table holds data about one kind of thing. Each column is a field (with a data type); each row is a record. The primary key field holds a unique value for every record.', svg: svg(230, (() => {
    const head = ['StudentID', 'Name', 'Year', 'Boarder'], rows = [['S001', 'Aisha', '10', 'TRUE'], ['S002', 'Ben', '11', 'FALSE'], ['S003', 'Chen', '10', 'FALSE']];
    let g = head.map((h, i) => box(40 + i * 140, 30, 134, 40, h, i ? 'c' : 'a')).join('');
    rows.forEach((r, j) => { g += r.map((v, i) => box(40 + i * 140, 76 + j * 44, 134, 40, v, j === 1 ? 'hl' : 'b')).join(''); });
    return g + txt(107, 222, 'primary key', 'k') + txt(320, 222, 'each row is a record · each column is a field', 'k');
  })(), 'A student table showing fields as columns, records as rows and a primary key')},

  '3.2': {title: 'Input or output?', caption: 'Input devices send data into the computer; output devices present results. Sensors are input devices, and actuators are output devices that cause movement.', svg: svg(230,
    txt(160, 26, 'Input', 'h') + ['Keyboard', 'Microphone', 'Barcode scanner', 'Touch screen', 'Sensor', '2D / 3D scanner'].map((d, i) => box(20 + (i % 2) * 145, 40 + Math.floor(i / 2) * 58, 135, 46, d, 'a')).join('')
    + txt(480, 26, 'Output', 'h') + ['Monitor', 'Speaker', 'Printer', '3D printer', 'Actuator', 'Projector'].map((d, i) => box(340 + (i % 2) * 145, 40 + Math.floor(i / 2) * 58, 135, 46, d, i === 4 ? 'c' : 'b')).join(''),
    'Common input devices on the left and output devices on the right')},

  '5.2': {title: 'How a blockchain links blocks', caption: 'Each block holds transactions, a timestamp, its own hash and the hash of the previous block. Changing an old block changes its hash, which breaks every link after it, so tampering is easy to spot.', svg: svg(200, (() => {
    const b = [['Block 1', '00a7', '0000'], ['Block 2', '3f9c', '00a7'], ['Block 3', 'b21e', '3f9c']];
    return b.map(([n, h, p], i) => `<g class="b"><rect x="${20 + i * 210}" y="30" width="180" height="130" rx="12"/></g>${txt(110 + i * 210, 56, n, 'h')}${txt(110 + i * 210, 84, 'transactions + time', 's')}${box(32 + i * 210, 96, 156, 26, 'hash ' + h, 'a')}${box(32 + i * 210, 126, 156, 26, 'previous ' + p, 'c')}`).join('')
      + arr(188, 109, 242, 139) + arr(398, 109, 452, 139) + txt(320, 188, 'each block stores the previous block’s hash', 'k');
  })(), 'Three blocks, each storing its own hash and the hash of the block before it')},

  '6.3': {title: 'Parts of an expert system', caption: 'The user answers questions through the interface. The inference engine applies the IF … THEN rules in the rule base to the facts in the knowledge base, then reaches and explains a conclusion.', svg: svg(220,
    box(20, 80, 120, 56, 'User') + arr(140, 108, 190, 108) + box(190, 80, 140, 56, 'Interface', 'b', 'questions, answers') + arr(330, 108, 380, 108) + box(380, 80, 150, 56, 'Inference engine', 'a', 'reasons')
    + box(380, 10, 150, 50, 'Knowledge base', 'c', 'facts') + box(380, 158, 150, 50, 'Rule base', 'c', 'IF … THEN rules') + arr(455, 60, 455, 78) + arr(455, 158, 455, 138),
    'User, interface, inference engine, knowledge base and rule base of an expert system')},

  '7.2': {title: 'A structure diagram', caption: 'Decomposition breaks a problem into smaller sub-problems. A structure diagram shows the system at the top and each level splits it into parts that can be designed, coded and tested separately.', svg: svg(220,
    box(230, 14, 180, 46, 'School library system', 'a')
    + [['Members', 40], ['Loans', 250], ['Catalogue', 460]].map(([n, x]) => box(x, 96, 140, 42, n, 'b') + `<g class="l"><line x1="320" y1="60" x2="${x + 70}" y2="96"/></g>`).join('')
    + [['add', 20], ['remove', 100], ['issue', 230], ['return', 310]].map(([n, x]) => box(x, 170, 70, 36, n, 'c')).join('')
    + `<g class="l"><line x1="110" y1="138" x2="55" y2="170"/><line x1="110" y1="138" x2="135" y2="170"/><line x1="320" y1="138" x2="265" y2="170"/><line x1="320" y1="138" x2="345" y2="170"/></g>`,
    'A structure diagram splitting a library system into members, loans and catalogue')},

  '7.4': {title: 'Validation and verification', caption: 'Validation is an automatic check that data is reasonable and follows rules. Verification checks that data has been copied or entered accurately. Neither proves the data is correct.', svg: svg(230,
    txt(195, 26, 'Validation (is it sensible?)', 'h') + [['Range', '1 to 100'], ['Length', '8 characters'], ['Type', 'whole number'], ['Presence', 'not empty'], ['Format', 'XX99'], ['Check digit', 'last digit']].map(([a, b], i) => box(20 + (i % 3) * 120, 40 + Math.floor(i / 3) * 70, 112, 58, a, 'a', b)).join('')
    + txt(520, 26, 'Verification (copied right?)', 'h') + box(410, 40, 210, 58, 'Double entry', 'b', 'type it twice, compare') + box(410, 110, 210, 58, 'Visual check', 'b', 'compare with the source'),
    'Six validation checks and two verification checks')},

  '7.6': {title: 'Reading a trace table', caption: 'A trace table records the value of each variable after every step. Dry-running like this finds logic errors and shows what an algorithm outputs.', svg: svg(240, (() => {
    const head = ['Count', 'Total', 'OUTPUT'], rows = [['1', '5', ''], ['2', '12', ''], ['3', '15', ''], ['', '', '15']];
    let g = box(20, 30, 250, 180, '', 'b') + `<text class="m" x="36" y="62">Total ← 0</text><text class="m" x="36" y="88">FOR Count ← 1 TO 3</text><text class="m" x="56" y="114">INPUT Num</text><text class="m" x="56" y="140">Total ← Total + Num</text><text class="m" x="36" y="166">NEXT Count</text><text class="m" x="36" y="192">OUTPUT Total</text>`;
    g += head.map((h, i) => box(310 + i * 105, 30, 100, 34, h, 'a')).join('');
    rows.forEach((r, j) => { g += r.map((v, i) => box(310 + i * 105, 68 + j * 36, 100, 32, v, j === 3 && i === 2 ? 'hl' : 'b')).join(''); });
    return g + txt(462, 226, 'inputs: 5, 7, 3', 'k');
  })(), 'A short algorithm beside its trace table')},

  '8.1a': {title: 'Data types', caption: 'Choose the data type that fits the value: whole numbers are INTEGER, numbers with decimals are REAL, a single character is CHAR, text is STRING and TRUE or FALSE is BOOLEAN.', svg: svg(170,
    [['INTEGER', '42'], ['REAL', '3.75'], ['CHAR', "'A'"], ['STRING', '"Fresh"'], ['BOOLEAN', 'TRUE']].map(([t, e], i) => box(20 + i * 122, 40, 112, 90, t, i % 2 ? 'b' : 'a', e)).join('') + txt(320, 160, 'name, data type, example value', 'k'),
    'Five data types with an example value for each')},

  '8.1c': {title: 'String handling', caption: 'Strings in Cambridge pseudocode start at position 1. SUBSTRING takes the string, the start position and the number of characters.', svg: svg(230, (() => {
    const w = 'COMPUTER';
    let g = [...w].map((ch, i) => box(110 + i * 54, 30, 48, 48, ch, i >= 3 && i < 6 ? 'a' : 'b') + txt(134 + i * 54, 98, i + 1, 'k')).join('');
    return g + txt(60, 60, 'Word', 'h') + `<text class="m" x="110" y="140">LENGTH(Word)            → 8</text><text class="m" x="110" y="166">SUBSTRING(Word, 4, 3)   → "PUT"</text><text class="m" x="110" y="192">LCASE(Word)             → "computer"</text>`;
  })(), 'The word COMPUTER with positions 1 to 8 and examples of LENGTH, SUBSTRING and LCASE')},

  '8.1d': {title: 'Procedures and functions', caption: 'Both are named blocks of code you call by name, often with parameters. A function returns a value to the line that called it; a procedure does not.', svg: svg(240,
    box(20, 20, 290, 200, '', 'b') + `<text class="m" x="36" y="50">PROCEDURE Greet(Name : STRING)</text><text class="m" x="56" y="76">OUTPUT "Hi ", Name</text><text class="m" x="36" y="102">ENDPROCEDURE</text><text class="m" x="36" y="150">CALL Greet("Sam")</text>` + txt(165, 200, 'does a job, returns nothing', 'k')
    + box(330, 20, 290, 200, '', 'a') + `<text class="m" x="346" y="50">FUNCTION Square(N : INTEGER)</text><text class="m" x="366" y="76">RETURNS INTEGER</text><text class="m" x="366" y="102">RETURN N * N</text><text class="m" x="346" y="128">ENDFUNCTION</text><text class="m" x="346" y="166">Area ← Square(5)</text>` + txt(475, 200, 'returns a value (here 25)', 'k'),
    'A procedure that outputs a greeting beside a function that returns a square')},

  '8.3': {title: 'Working with a file', caption: 'Open the file in the right mode, read or write one line at a time, then close it. Opening a file FOR WRITE replaces anything already in it.', svg: svg(180,
    box(20, 60, 150, 56, 'OPENFILE', 'a', 'FOR READ / FOR WRITE') + arr(170, 88, 220, 88) + box(220, 30, 180, 50, 'READFILE', 'b', 'into a variable') + box(220, 96, 180, 50, 'WRITEFILE', 'b', 'from a variable') + arr(400, 88, 450, 88) + box(450, 60, 170, 56, 'CLOSEFILE', 'a')
    + txt(320, 168, 'data stored in a file is kept after the program ends', 'k'),
    'Open a file, read or write, then close it')},

  '9.3': {title: 'Anatomy of an SQL query', caption: 'SELECT chooses the fields, FROM names the table, WHERE filters the records and ORDER BY sorts them (ASC or DESC).', svg: svg(220,
    box(20, 30, 210, 44, 'SELECT Name, Year', 'a') + box(20, 80, 210, 44, 'FROM Students', 'b') + box(20, 130, 210, 44, 'WHERE Year = 10', 'c') + box(20, 180, 210, 34, 'ORDER BY Name ASC;', 'b')
    + txt(250, 57, 'which fields to show', 'k', 'start') + txt(250, 107, 'which table', 'k', 'start') + txt(250, 157, 'which records', 'k', 'start') + txt(250, 202, 'what order', 'k', 'start')
    + box(440, 60, 90, 34, 'Name', 'a') + box(530, 60, 90, 34, 'Year', 'a') + box(440, 96, 90, 32, 'Aisha', 'b') + box(530, 96, 90, 32, '10') + box(440, 130, 90, 32, 'Chen', 'b') + box(530, 130, 90, 32, '10') + txt(530, 186, 'result', 'k'),
    'An SQL query split into SELECT, FROM, WHERE and ORDER BY, with its result')},

  '10.3': {title: 'From expression to circuit', caption: 'X = (A AND B) OR NOT C. Draw a gate for each operator: the AND gate takes A and B, the NOT gate takes C, and the OR gate combines their outputs.', svg: svg(220, (() => {
    const and = 'M180 30h45a25 25 0 0 1 0 50h-45z', not = 'M180 130l40 25l-40 25z', or = 'M376 62q38 0 74 35q-36 35 -74 35q15 -35 0 -70z';
    return `<g class="gate"><path d="${and}"/><path d="${not}"/><circle cx="226" cy="155" r="6"/><path d="${or}"/></g>`
      + `<g class="w"><line x1="80" y1="44" x2="180" y2="44"/><line x1="80" y1="66" x2="180" y2="66"/><line x1="80" y1="155" x2="180" y2="155"/><path class="open" d="M250 55 H330 V80 H383"/><path class="open" d="M232 155 H330 V114 H383"/><line x1="450" y1="97" x2="540" y2="97"/></g>`
      + txt(66, 49, 'A', 'h') + txt(66, 71, 'B', 'h') + txt(66, 160, 'C', 'h') + txt(556, 102, 'X', 'h') + txt(215, 105, 'AND', 'k') + txt(205, 200, 'NOT', 'k') + txt(412, 150, 'OR', 'k');
  })(), 'A logic circuit for X equals A AND B, OR NOT C')},

  '10.4': {title: 'Truth table for the circuit', caption: 'List every input combination in binary order (000 to 111). Work out each gate as a column, then the output. For X = (A AND B) OR NOT C, X is 1 whenever C is 0, or when A and B are both 1.', svg: svg(330, (() => {
    const head = ['A', 'B', 'C', 'A AND B', 'NOT C', 'X'];
    let g = head.map((h, i) => box(40 + i * 95, 10, 90, 32, h, i === 5 ? 'a' : 'c')).join('');
    for (let r = 0; r < 8; r++) {
      const A = r >> 2 & 1, B = r >> 1 & 1, C = r & 1, ab = A & B, nc = 1 - C, x = ab | nc;
      g += [A, B, C, ab, nc, x].map((v, i) => box(40 + i * 95, 46 + r * 34, 90, 30, v, i === 5 && x ? 'a' : 'b')).join('');
    }
    return g;
  })(), 'A truth table with columns A, B, C, A AND B, NOT C and X')},
  '10.1': {title: 'NOT, AND, OR', caption: 'NOT flips its input. AND outputs 1 only when both inputs are 1. OR outputs 1 when at least one input is 1. Learn the symbols exactly: you will draw them.', svg: svg(150, gate('NOT', 70, 30) + gate('AND', 290, 30) + gate('OR', 510, 30), 'Logic gate symbols for NOT, AND and OR')},
  '10.2': {title: 'NAND, NOR, XOR', caption: 'NAND and NOR are AND and OR followed by NOT (note the small circle). XOR outputs 1 when the inputs are different.', svg: svg(150, gate('NAND', 70, 30) + gate('NOR', 290, 30) + gate('XOR', 510, 30), 'Logic gate symbols for NAND, NOR and XOR')},
  '6.2': {title: 'What makes a robot', caption: 'A robot has a mechanical structure, electrical components (sensors, a microprocessor and actuators) and is programmable. Sensors give input, the microprocessor runs the program and actuators move the robot.', svg: svg(210,
    `<g class="b"><rect x="14" y="14" width="612" height="150" rx="18"/></g>` + txt(320, 36, 'mechanical structure (the frame)', 'k')
    + box(40, 60, 160, 70, 'Sensors', 'a', 'input: detect') + box(240, 60, 160, 70, 'Microprocessor', 'hl', 'runs the program') + box(440, 60, 160, 70, 'Actuators', 'a', 'output: move')
    + arr(200, 95, 238, 95) + arr(400, 95, 438, 95)
    + txt(320, 192, 'Used in industry, transport, agriculture, medicine, the home and entertainment.', 'k'),
    'A robot as sensors feeding a microprocessor that drives actuators, inside a mechanical structure')},

  '7.3': {title: 'A linear search', caption: 'A linear search checks each item in turn, from the first, until it finds the value or reaches the end of the list. It works on unsorted lists but can be slow for long ones.', svg: svg(200, (() => {
    const L = [7, 3, 9, 12, 5, 8, 1, 4];
    let g = txt(320, 24, 'Find 5', 'h');
    L.forEach((v, i) => { const x = 40 + i * 72; g += box(x, 70, 64, 52, String(v), i === 4 ? 'hl' : i < 4 ? 'bad' : 'b') + txt(x + 32, 144, `[${i + 1}]`, 's') + (i <= 4 ? txt(x + 32, 58, i === 4 ? 'found' : '≠ 5', 'k') : ''); });
    return g + arr(48, 176, 356, 176, 'l bus') + txt(420, 180, 'check each in turn', 'k', 'start');
  })(), 'A list of eight numbers searched from the left until 5 is found at position 5')},

  '7.7': {title: 'Spot the logic error', caption: 'Common logic errors are a wrong starting value, a wrong loop limit, a wrong operator (such as < instead of <=) and a statement in the wrong place. Dry-run the algorithm with a trace table to find them.', svg: svg(220,
    `<g class="b"><rect x="20" y="16" width="330" height="188" rx="12"/></g>`
    + ['Total ← 0', 'FOR Count ← 1 TO 9', '   INPUT Number', '   Total ← Total + Number', 'NEXT Count', 'OUTPUT Total / 10'].map((s, i) => (i === 1 ? `<g class="bad"><rect x="30" y="${30 + i * 28}" width="310" height="26" rx="6"/></g>` : '') + txt(42, 48 + i * 28, s, 'm', 'start')).join('')
    + arr(350, 72, 386, 72) + box(390, 46, 230, 52, 'should be 1 TO 10', 'hl', 'the loop must read 10 numbers')
    + txt(390, 132, 'Also look for:', 'h', 'start') + ['a wrong starting value', 'a wrong operator: < or <=', 'a statement in the wrong place'].map((s, i) => txt(390, 156 + i * 20, '• ' + s, 'k', 'start')).join(''),
    'Pseudocode with the loop limit highlighted as the error and its correction')},

  '9.2': {title: 'Choosing a primary key', caption: 'A primary key holds a unique value for every record, so each record can be found exactly. Names, prices and dates are poor keys because two records can share the same value.', svg: svg(210, (() => {
    const R = [['StudentID', 'Name', 'Form'], ['S001', 'Aisha', '10A'], ['S002', 'Chen', '10B'], ['S003', 'Chen', '10A']];
    return R.map((r, j) => r.map((c, i) => box(30 + i * 130, 20 + j * 40, 126, 36, c, j === 0 ? 'a' : i === 0 ? 'hl' : i === 1 && j > 1 ? 'bad' : 'b')).join('')).join('')
      + txt(440, 60, 'StudentID: unique,', 'h', 'start') + txt(440, 80, 'so it is the primary key', 'k', 'start') + txt(440, 130, 'Name repeats (Chen),', 'h', 'start') + txt(440, 150, 'so it cannot be the key', 'k', 'start')
      + txt(225, 196, 'Every record has a different StudentID.', 'k');
  })(), 'A table where StudentID is unique but Name repeats')},

  '9.4': {title: 'AND, OR and SUM in a query', caption: 'WHERE Form = \'10A\' AND Score > 50 keeps only the records where both conditions are true. SUM(Score) adds up the Score field for those records; COUNT would count them instead.', svg: svg(250, (() => {
    const R = [['Name', 'Form', 'Score'], ['Aisha', '10A', '72'], ['Ben', '10B', '64'], ['Chen', '10A', '45'], ['Dina', '10A', '78']];
    const hit = j => j === 1 || j === 4;
    return box(20, 12, 600, 40, 'SELECT SUM(Score) FROM Results WHERE Form = \'10A\' AND Score > 50;', 'b')
      + R.map((r, j) => r.map((c, i) => box(20 + i * 104, 66 + j * 34, 100, 30, c, j === 0 ? 'a' : hit(j) ? 'hl' : 'b')).join('')).join('')
      + txt(350, 120, 'Aisha and Dina match both', 'k', 'start') + txt(350, 140, 'conditions (10A and over 50)', 'k', 'start')
      + box(350, 168, 130, 44, 'SUM = 150', 'hl') + box(490, 168, 130, 44, 'COUNT = 2', 'a') + txt(415, 232, 'result', 's') + txt(555, 232, 'if COUNT(*) instead', 's');
  })(), 'A query with AND and SUM, the matching rows highlighted and the result 150')},

  '10.5': {title: 'From words to a logic expression', caption: 'Pick out each input and what 1 means for it, then turn the linking words into gates: “and” → AND, “or” → OR, “not” → NOT. Brackets show which part is worked out first.', svg: svg(220,
    box(20, 10, 600, 56, '', 'b') + txt(320, 33, 'The alarm X sounds if the door is open AND the system is armed,', 'h') + txt(320, 54, 'OR the panic button is pressed.', 'h')
    + box(40, 86, 170, 50, 'A = 1', 'a', 'door is open') + box(235, 86, 170, 50, 'B = 1', 'a', 'system is armed') + box(430, 86, 170, 50, 'C = 1', 'a', 'button is pressed')
    + [125, 320, 515].map(x => arr(x, 138, 320 + (x - 320) * .3, 162)).join('') + box(170, 164, 300, 46, 'X = (A AND B) OR C', 'hl'),
    'A sentence about an alarm turned into inputs A, B and C and the expression X = (A AND B) OR C')},
};

export function diagramFor(subId) {
  const d = DIAGRAMS[subId];
  return d ? `<figure class="picture"><figcaption><span>Picture it</span>${esc(d.title)}</figcaption>${d.svg}<p>${esc(d.caption)}</p></figure>` : '';
}
