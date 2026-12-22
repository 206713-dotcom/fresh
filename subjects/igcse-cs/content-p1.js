// Cambridge IGCSE Computer Science (0478, 2026–2028) – Paper 1: Computer Systems, topics 1–6
// Original study content. Schema: see app renderer (topics → subtopics/notes/keyTerms/worked/mistakes/examTips, questions, written).

import {MORE_P1} from './written-p1.js?v=2';

export const PAPER1 = [
  {
    id: '1', paper: 1, emoji: '🔢',
    title: 'Data representation',
    subtitle: 'Binary, hex, text, images, sound and compression',
    summary: 'Everything a computer stores, from numbers to photos to music, is held as binary. This topic shows how each kind of data is turned into 1s and 0s, how big the resulting files are, and how compression makes them smaller.',
    subtopics: [
      {
        id: '1.1', title: 'Number systems',
        objectives: [
          'Explain why computers store and process all data in binary',
          'Convert positive whole numbers between denary, binary and hexadecimal (up to 16 bits / 4 hex digits)',
          'Give reasons why hexadecimal is used and name places it is used, such as MAC addresses and HTML colour codes',
          'Add two positive 8-bit binary numbers and recognise when an overflow error occurs',
          'Perform logical left and right shifts and describe their effect on the value',
          'Use two’s complement to represent positive and negative whole numbers in 8-bit binary, and convert them back to denary'
        ],
        notes: [
          {
            h: 'Why computers use binary',
            body: 'A computer is built from billions of tiny electronic switches called **transistors**. Each switch has only two states: on or off. Binary is a number system with only two digits, 1 and 0, so it maps perfectly onto these two states. That is why every piece of data a computer handles (numbers, letters, pictures, sound and program instructions) must be converted into binary before it can be stored or processed.\n\nA single binary digit is called a **bit**. Humans normally count in **denary** (base 10), which uses the digits 0–9 and place values that are powers of 10. Binary is **base 2**, so its place values are powers of 2: 1, 2, 4, 8, 16, 32, 64, 128 and so on, doubling each time you move one column to the left.'
          },
          {
            h: 'Converting between denary and binary',
            body: 'To convert **binary to denary**, write the place values above the bits and add up the values wherever there is a 1.\n\nTo convert **denary to binary**, work from the largest place value down. If the place value fits into what is left of your number, write a 1 and subtract it; if not, write a 0. Keep going until you reach the 1s column. Always write the full number of bits asked for (for example 8 bits), including leading zeros.\n\nAn 8-bit number can hold denary values from 0 to 255. A 16-bit number can hold 0 to 65 535. The table shows denary 181 in 8-bit binary.',
            table: { head: ['128', '64', '32', '16', '8', '4', '2', '1'], rows: [['1', '0', '1', '1', '0', '1', '0', '1']] }
          },
          {
            h: 'Hexadecimal and why we use it',
            body: '**Hexadecimal** (hex) is base 16. It uses the digits 0–9 and then the letters A–F for the values 10–15. Its place values are 1, 16, 256 and 4096.\n\nThe key fact is that **one hex digit represents exactly four bits** (a nibble). To convert binary to hex, split the binary into groups of four from the right and convert each group. To go from hex to binary, replace each hex digit with its 4-bit pattern.\n\nHex is used because it is **shorter and easier for humans to read** than long binary strings, and people make fewer mistakes copying it. It converts to binary far more easily than denary does. Common uses include **MAC addresses**, **HTML/CSS colour codes** (e.g. `#FF8000`), **error codes**, **memory dumps** used in debugging, **IPv6 addresses** and **assembly code / machine code** listings. The computer itself still works in binary; hex is only for people.',
            code: 'Binary:   1011 0101\nNibble:     B    5\nHex:        B5\n\nHex 3F  ->  3 x 16 + 15 x 1 = 63 (denary)\nHex 3F  ->  0011 1111 (binary)'
          },
          {
            h: 'Binary addition and overflow',
            body: 'Binary addition follows four rules, working from right to left and carrying into the next column just like denary:\n\n`0 + 0 = 0`, `0 + 1 = 1`, `1 + 1 = 0 carry 1`, `1 + 1 + 1 = 1 carry 1`.\n\nAn 8-bit register can only hold values up to 255. If the result of adding two 8-bit numbers is greater than 255, a ninth bit is needed. The register has nowhere to store it, so the carry out of the left-most column is lost. This is an **overflow error**: the stored result is wrong because the value is too big for the number of bits available. In the exam, if you get a carry out of the 128 column, say that overflow has occurred and explain that the answer needs more than 8 bits.',
            code: '  carry  1 1 1 1 1 1\n         0 1 1 0 1 1 1 0   (110)\n       + 0 1 0 1 1 0 1 1   ( 91)\n       -----------------\n         1 1 0 0 1 0 0 1   (201)'
          },
          {
            h: 'Logical binary shifts',
            body: 'A **logical shift** moves every bit in a register a set number of places to the left or right.\n\n- In a **left shift**, bits that fall off the left end are lost and **0s fill the empty places on the right**. Each place shifted left **multiplies** the value by 2 (so two places multiplies by 4, three by 8).\n- In a **right shift**, bits that fall off the right end are lost and **0s fill the empty places on the left**. Each place shifted right **divides** the value by 2 (whole-number division).\n\nIf a 1 is pushed off either end, the result is no longer exact: a left shift that loses a 1 causes overflow, and a right shift that loses a 1 loses accuracy (the remainder is thrown away). The most significant bit is the left-most bit (largest place value); the least significant bit is the right-most.',
            code: '00010110 (22)  shift left 2  -> 01011000 (88)   22 x 4 = 88\n10110000 (176) shift right 3 -> 00010110 (22)   176 / 8 = 22'
          },
          {
            h: 'Two’s complement for negative numbers',
            body: '**Two’s complement** lets a register hold negative whole numbers. In 8-bit two’s complement the left-most bit has the place value **−128** instead of +128; every other column is positive as usual. So if the left-most bit is 1 the number is negative, and if it is 0 the number is positive. The range is **−128 to +127**.\n\nTo write a **negative** denary number in two’s complement: write the positive version in 8-bit binary, **flip (invert) every bit**, then **add 1**.\n\nTo convert a two’s complement number **back to denary**, simply use the place values: start with −128 if the left-most bit is 1, then add the positive columns that contain a 1. For example, `11100110` is −128 + 64 + 32 + 4 + 2 = **−26**.',
            table: { head: ['−128', '64', '32', '16', '8', '4', '2', '1'], rows: [['1', '1', '0', '1', '0', '0', '1', '1']] }
          }
        ],
        keyTerms: [
          ['Bit', 'A single binary digit, either 0 or 1; the smallest unit of data.'],
          ['Denary', 'The base-10 number system that uses the digits 0–9.'],
          ['Binary', 'The base-2 number system that uses only the digits 0 and 1.'],
          ['Hexadecimal', 'The base-16 number system that uses the digits 0–9 and letters A–F; each hex digit represents 4 bits.'],
          ['Overflow error', 'Happens when the result of a calculation is too large to be stored in the number of bits available, so the extra bit is lost and the stored value is wrong.'],
          ['Logical shift', 'Moving all bits in a register left or right by a number of places, losing bits at one end and filling the gaps at the other end with 0s.'],
          ['Most significant bit (MSB)', 'The left-most bit in a binary number, which has the largest place value.'],
          ['Two’s complement', 'A way of representing signed (positive and negative) whole numbers in binary, where the left-most bit has a negative place value (−128 in 8 bits).'],
          ['Register', 'A small, very fast storage location inside the CPU that holds a fixed number of bits.']
        ],
        worked: [
          {
            q: 'Convert denary 181 to 8-bit binary, then to hexadecimal.',
            steps: [
              'Place values: 128, 64, 32, 16, 8, 4, 2, 1.',
              '181 − 128 = 53 → 1 in the 128 column.',
              '64 does not fit into 53 → 0 in the 64 column.',
              '53 − 32 = 21 → 1 in the 32 column.',
              '21 − 16 = 5 → 1 in the 16 column.',
              '8 does not fit into 5 → 0 in the 8 column.',
              '5 − 4 = 1 → 1 in the 4 column; 2 does not fit → 0; 1 − 1 = 0 → 1 in the 1 column.',
              'Binary = 10110101. Split into nibbles: 1011 and 0101.',
              '1011 = 8 + 2 + 1 = 11 = B; 0101 = 4 + 1 = 5.'
            ],
            answer: 'Binary 10110101, hexadecimal B5'
          },
          {
            q: 'Add the 8-bit binary numbers 11001000 and 01100100. Comment on the result.',
            steps: [
              'Column 1 (right): 0 + 0 = 0. Column 2: 0 + 0 = 0. Column 3: 0 + 1 = 1.',
              'Column 4: 1 + 0 = 1. Column 5: 0 + 0 = 0. Column 6: 0 + 1 = 1.',
              'Column 7: 1 + 1 = 0 carry 1. Column 8: 1 + 0 + carry 1 = 0 carry 1.',
              'The carry from column 8 has nowhere to go in an 8-bit register.',
              'Check in denary: 200 + 100 = 300, which is more than 255.'
            ],
            answer: 'The register stores 00101100 (44), which is wrong. An overflow error has occurred because the true result (300) needs 9 bits.'
          },
          {
            q: 'Represent −45 as an 8-bit two’s complement binary number.',
            steps: [
              'Write +45 in 8-bit binary: 32 + 8 + 4 + 1 = 45 → 00101101.',
              'Invert every bit: 00101101 → 11010010.',
              'Add 1: 11010010 + 1 = 11010011.',
              'Check: −128 + 64 + 16 + 2 + 1 = −128 + 83 = −45 ✓'
            ],
            answer: '11010011'
          }
        ],
        mistakes: [
          'Leaving out leading zeros. If the question says 8-bit, the answer must have exactly 8 digits, e.g. 00001101, not 1101.',
          'Writing hex values of 10–15 as two digits (e.g. writing 1011 as “11” instead of “B”).',
          'When converting to two’s complement, flipping the bits but forgetting to add 1, or adding 1 before flipping.'
        ],
        examTips: [
          'Always show your working (place value headings, carries). Method marks are often available even if the final answer is wrong.',
          'For a shift question, state the effect clearly, e.g. “a left shift of 3 places multiplies the value by 8”, and mention any bits lost.',
          'When asked why hex is used, focus on humans: shorter, easier to read and remember, fewer errors when copying. Do not say hex uses less memory: the computer still stores binary.'
        ]
      },
      {
        id: '1.2', title: 'Text, sound and images',
        objectives: [
          'Explain how text is represented using a character set such as ASCII or Unicode',
          'Compare ASCII and Unicode, including the number of characters each can represent and why Unicode was needed',
          'Describe how sound is sampled and stored in binary',
          'Explain how sample rate and sample resolution affect the accuracy and file size of a sound file',
          'Describe how a bitmap image is stored as pixels in binary',
          'Explain how image resolution and colour depth affect image quality and file size'
        ],
        notes: [
          {
            h: 'Character sets: representing text',
            body: 'Every character you can type (letters, digits, punctuation, spaces, even emojis) is given a unique binary code. The full list of characters a computer recognises, together with their codes, is called a **character set**. When you press a key, the code for that character is stored, not a picture of the letter.\n\nIn ASCII, for example, `A` is 65, `B` is 66 and so on, while lower-case `a` is 97. Because the codes run in order, computers can sort text alphabetically by comparing the codes. Note that the digit character `5` is stored as a code (53 in ASCII), which is different from the number 5.'
          },
          {
            h: 'ASCII versus Unicode',
            body: '**ASCII** originally used **7 bits** per character, giving 2⁷ = **128** possible characters: English upper- and lower-case letters, digits, punctuation and some control codes. **Extended ASCII** uses 8 bits for 256 characters, adding some symbols and accented letters.\n\nThis is nowhere near enough for languages such as Chinese, Arabic, Hindi or Japanese. **Unicode** was created to represent the characters of almost **every language in the world**, plus symbols and emojis. It can use **up to 4 bytes (32 bits)** per character, so it can represent over a million different characters. The first 128 Unicode codes match ASCII, so ASCII text is still understood.\n\nThe trade-off: Unicode can represent far more characters, but text stored in it can take **more storage space** per character than ASCII.'
          },
          {
            h: 'How sound is stored',
            body: 'Sound in the real world is an **analogue** wave that changes continuously. A computer can only store separate, **discrete** values, so the sound must be **sampled**. At regular time intervals the amplitude (height) of the sound wave is measured, and each measurement is stored as a binary number.\n\nTwo settings control how well this works:\n\n- **Sample rate**: the number of samples taken **per second**, measured in hertz (Hz). A CD uses 44 100 Hz.\n- **Sample resolution** (bit depth): the number of **bits used to store each sample**. More bits means more possible amplitude values, so each measurement is more precise.\n\nIncreasing either one makes the digital sound a **closer match to the original** wave (better quality) but **increases the file size**, because more bits are stored for every second of audio.'
          },
          {
            h: 'How images are stored',
            body: 'A bitmap image is made of a grid of tiny coloured dots called **pixels** (picture elements). Each pixel’s colour is stored as a binary code.\n\n**Image resolution** is the number of pixels in the image, usually given as width × height (e.g. 1920 × 1080). More pixels means more detail and a sharper image, but a bigger file.\n\n**Colour depth** is the number of **bits used to store the colour of each pixel**. With a colour depth of n bits, 2ⁿ different colours are possible: 1 bit gives 2 colours (e.g. black and white), 8 bits gives 256, and 24 bits gives over 16.7 million. A higher colour depth gives more realistic colours and smoother shading, but again increases the file size.',
            table: { head: ['Colour depth', 'Number of colours'], rows: [['1 bit', '2'], ['2 bits', '4'], ['4 bits', '16'], ['8 bits', '256'], ['24 bits', '16 777 216']] }
          }
        ],
        keyTerms: [
          ['Character set', 'A defined list of all the characters a computer can represent, each with its own unique binary code.'],
          ['ASCII', 'A character set that uses 7 bits per character (128 characters), mainly covering English letters, digits and symbols; extended ASCII uses 8 bits.'],
          ['Unicode', 'A character set that can use up to 4 bytes per character, able to represent characters from most of the world’s languages and emojis.'],
          ['Sampling', 'Measuring the amplitude of an analogue sound wave at regular time intervals so it can be stored digitally.'],
          ['Sample rate', 'The number of sound samples taken per second, measured in hertz (Hz).'],
          ['Sample resolution', 'The number of bits used to store each sound sample (also called bit depth).'],
          ['Pixel', 'The smallest single element of a bitmap image, with one colour stored as a binary value.'],
          ['Image resolution', 'The number of pixels that make up an image, usually given as width × height.'],
          ['Colour depth', 'The number of bits used to represent the colour of each pixel.']
        ],
        worked: [
          {
            q: 'An image uses a colour depth of 6 bits. How many different colours can each pixel be?',
            steps: [
              'With n bits, the number of different patterns is 2ⁿ.',
              '2⁶ = 2 × 2 × 2 × 2 × 2 × 2 = 64.'
            ],
            answer: '64 different colours'
          },
          {
            q: 'A musician increases the sample resolution of a recording from 8 bits to 16 bits. Explain two effects.',
            steps: [
              'With 8 bits each sample can be one of 2⁸ = 256 levels; with 16 bits it can be one of 65 536 levels.',
              'More levels means each amplitude measurement is stored more precisely, so the recording is a more accurate copy of the original sound.',
              'Each sample now takes twice as many bits, so the file size doubles (assuming the sample rate and length stay the same).'
            ],
            answer: 'Sound quality/accuracy improves, and the file size increases (doubles).'
          }
        ],
        mistakes: [
          'Confusing sample rate (how often samples are taken) with sample resolution (how many bits each sample uses).',
          'Saying Unicode “uses less memory” than ASCII. It can represent more characters, but generally needs more bits per character.',
          'Thinking resolution means the physical size of an image. It is the number of pixels.'
        ],
        examTips: [
          'When asked about effects of increasing sample rate, resolution or colour depth, give BOTH sides: quality goes up AND file size goes up.',
          'Use precise wording: “number of bits per pixel” for colour depth and “number of samples per second” for sample rate.'
        ]
      },
      {
        id: '1.3', title: 'Data storage and compression',
        objectives: [
          'State the units of data storage: bit, nibble, byte, KiB, MiB, GiB, TiB, PiB and EiB',
          'Convert between data storage units using multiples of 1024',
          'Calculate the file size of an image file and a sound file',
          'Explain the purpose of compression and why it is needed',
          'Describe lossy and lossless compression and give suitable uses for each',
          'Describe how run-length encoding (RLE) compresses data and apply it to a simple example'
        ],
        notes: [
          {
            h: 'Units of data storage',
            body: 'Data sizes are built up from bits. **4 bits = 1 nibble** and **8 bits = 1 byte**. After that, each unit is **1024 times** bigger than the one before, because 1024 = 2¹⁰ and computers work in powers of 2.\n\nThese “binary prefix” units are written with an **i** in the middle: kibibyte (KiB), mebibyte (MiB), gibibyte (GiB), tebibyte (TiB), pebibyte (PiB) and exbibyte (EiB). To go to a bigger unit, divide by 1024; to go to a smaller unit, multiply by 1024.',
            table: { head: ['Unit', 'Equal to'], rows: [['1 nibble', '4 bits'], ['1 byte', '8 bits'], ['1 KiB', '1024 bytes'], ['1 MiB', '1024 KiB'], ['1 GiB', '1024 MiB'], ['1 TiB', '1024 GiB'], ['1 PiB', '1024 TiB'], ['1 EiB', '1024 PiB']] }
          },
          {
            h: 'Calculating file sizes',
            body: 'For a **bitmap image**:\n\n`file size (bits) = width in pixels × height in pixels × colour depth`\n\nFor a **sound file**:\n\n`file size (bits) = sample rate × sample resolution × length in seconds`\n\n(For stereo, multiply by 2 for the two channels.)\n\nBoth formulas give an answer in **bits**. Divide by 8 to get bytes, then by 1024 for KiB, then by 1024 again for MiB. Read the question carefully to see which unit is wanted, and show every step so you can still earn method marks if you make an arithmetic slip. Real files are slightly larger than this because they also store extra data such as the image dimensions in a header, but in the exam you use the formula.',
            code: 'Image: 800 x 600 pixels, 8-bit colour depth\n800 x 600 x 8 = 3 840 000 bits\n3 840 000 / 8  = 480 000 bytes\n480 000 / 1024 = 468.75 KiB'
          },
          {
            h: 'Why compress files?',
            body: '**Compression** reduces the size of a file. Smaller files:\n\n- take up **less storage space** on a device or server;\n- are **quicker to transmit** over a network or upload/download, using **less bandwidth**;\n- allow web pages and streamed video or music to **load faster** with less buffering;\n- may be needed to fit within limits such as the maximum size of an email attachment.\n\nThere are two types of compression, **lossy** and **lossless**. The right choice depends on whether it matters if the file comes back exactly as it was.'
          },
          {
            h: 'Lossy versus lossless compression',
            body: '**Lossy compression** permanently removes data that is judged to be less important. The original file can **never be fully restored**. Examples: removing sounds outside the range of human hearing or quieter sounds masked by louder ones (as in MP3), reducing the colour depth or resolution of an image, or merging pixels of similar colour (as in JPEG). It gives a **much smaller file**, and the loss is often not noticeable to people, so it suits photos, music and video streaming.\n\n**Lossless compression** reduces the file size **without losing any data**, so the original can be **reconstructed exactly**. It works by finding patterns and repetition and storing them more efficiently. Files do not shrink as much. It is essential for **text documents, program code and executable files**, and for spreadsheets, where a single changed character could break the file or change its meaning.'
          },
          {
            h: 'Run-length encoding (RLE)',
            body: '**Run-length encoding** is a lossless method. It looks for **runs**: consecutive repeated values. Instead of storing each value separately, it stores **how many times the value repeats, followed by the value** itself.\n\nRLE works well on data with long runs, such as simple images with large blocks of one colour. It works badly on data with few repeats: if every value is different, RLE can make the file **bigger**, because each single value now needs a count as well.\n\nIn the example below, each run is stored as a count and a colour. 20 values become 8, and decompressing the data gives back exactly the original pattern.',
            code: 'Original (20 values):\nW W W W W W B B B W W W W B B B B B B B\n\nRuns:  6 x W | 3 x B | 4 x W | 7 x B\n\nRLE (8 values):\n6 W 3 B 4 W 7 B'
          }
        ],
        keyTerms: [
          ['Nibble', 'A group of 4 bits (half a byte).'],
          ['Byte', 'A group of 8 bits.'],
          ['Kibibyte (KiB)', '1024 bytes.'],
          ['Mebibyte (MiB)', '1024 kibibytes (1024 × 1024 bytes).'],
          ['Compression', 'Reducing the size of a file so it uses less storage space and can be transmitted more quickly.'],
          ['Lossy compression', 'Compression that permanently removes some data, so the original file cannot be reconstructed exactly.'],
          ['Lossless compression', 'Compression that reduces file size without permanently losing any data, so the original can be restored exactly.'],
          ['Run-length encoding (RLE)', 'A lossless compression method that replaces a run of identical values with a count and a single copy of the value.']
        ],
        worked: [
          {
            q: 'A 10-second mono sound clip is recorded with a sample rate of 8000 Hz and a sample resolution of 8 bits. Calculate the file size in KiB.',
            steps: [
              'File size in bits = sample rate × resolution × seconds.',
              '8000 × 8 × 10 = 640 000 bits.',
              'Convert to bytes: 640 000 ÷ 8 = 80 000 bytes.',
              'Convert to KiB: 80 000 ÷ 1024 = 78.125 KiB.'
            ],
            answer: '78.125 KiB'
          },
          {
            q: 'Use run-length encoding to compress the text AAAAABBBCCCCCCD. How many characters are saved?',
            steps: [
              'Identify the runs: AAAAA (5 × A), BBB (3 × B), CCCCCC (6 × C), D (1 × D).',
              'Write each run as count then character: 5A 3B 6C 1D.',
              'Compressed form: 5A3B6C1D, which is 8 characters.',
              'Original length = 5 + 3 + 6 + 1 = 15 characters.',
              'Saving = 15 − 8 = 7 characters.'
            ],
            answer: '5A3B6C1D, saving 7 characters'
          },
          {
            q: 'How many 6 MiB photos can be stored on a 3 GiB memory card?',
            steps: [
              'Convert GiB to MiB: 3 × 1024 = 3072 MiB.',
              'Divide by the size of one photo: 3072 ÷ 6 = 512.'
            ],
            answer: '512 photos'
          }
        ],
        mistakes: [
          'Forgetting to divide by 8 to turn bits into bytes, or dividing by 1000 instead of 1024.',
          'Saying lossless compression “removes unnecessary data”. That is lossy. Lossless keeps all the data and stores repeated patterns more efficiently.',
          'Suggesting lossy compression for a text document or program file, where losing data would change its meaning or stop it working.'
        ],
        examTips: [
          'In a calculation question, write the formula first, then substitute the numbers. Method marks are given for correct working.',
          'When choosing a compression type, justify it: e.g. “lossless, because the program must be restored exactly or it will not run”.'
        ]
      }
    ],
    questions: [
      { sub: '1.1', q: 'A memory dump shows the 16-bit value `2C4F` in hexadecimal. What is this value in denary?', options: ['11599', '11343', '11087', '4479'], correct: 1, hint: 'The place values for four hex digits are 4096, 256, 16 and 1.', why: '2 × 4096 + 12 × 256 + 4 × 16 + 15 = 8192 + 3072 + 64 + 15 = 11343. 11599 treats C as 13 and 11087 treats it as 11; 4479 converts 2C and 4F separately (44 and 79) and writes them side by side.' },
      { sub: '1.1', q: 'A program stores denary 3000 in a 16-bit register. How is this value written as 4 hexadecimal digits?', options: ['0BB8', '08BB', '0BA8', '0CB8'], correct: 0, hint: 'Find how many 256s fit first, then how many 16s, then the 1s.', why: '3000 = 11 × 256 + 11 × 16 + 8, so the digits are 0, B, B, 8. 08BB writes the remainders in reverse order, and 0BA8 (2984) and 0CB8 (3256) each have a slip in one digit.' },
      { sub: '1.1', q: 'A web designer wants a colour with red = 255, green = 128 and blue = 10 (all denary). Which HTML colour code is correct?', options: ['#FF800A', '#FF8010', '#FF80A0', '#FF7F0A'], correct: 0, hint: 'Each colour uses exactly two hex digits (8 bits), so a small value needs a leading 0.', why: '255 = FF, 128 = 80 and 10 = 0A, giving #FF800A. #FF8010 copies the denary “10” straight in (hex 10 is 16), #FF80A0 puts A in the wrong nibble (A0 is 160), and 7F is 127, not 128.' },
      { sub: '1.1', q: 'The unsigned binary numbers `10110110` and `01101101` are added in an 8-bit register. What does the register hold afterwards?', options: ['00100011, and the stored result is correct', '100100011, and the stored result is correct', '00100011, and an overflow error has occurred', '11011011, and an overflow error has occurred'], correct: 2, hint: 'Convert both numbers to denary first. Can the total fit in 8 bits?', why: '182 + 109 = 291, which is more than 255, so the carry out of the 128 column is lost and the register holds 00100011 (35): an overflow error. 100100011 is the true sum, but it needs 9 bits; 11011011 comes from adding the columns without carrying.' },
      { sub: '1.1', q: 'An 8-bit register holds `11010100` (212). A logical right shift of 3 places is carried out. Which statement is correct?', options: ['00011010 (26); exactly 212 ÷ 8, nothing is lost', '00011010 (26); a 1 was lost, so it is not exact', '10100000 (160); 3 places multiplies by 8', '11111010 (250); 1s fill the gaps on the left'], correct: 1, hint: 'Look at which bits fall off the right-hand end.', why: 'Shifting right 3 places divides by 8 and drops the three right-most bits, 100. One of them is a 1, so accuracy is lost: 212 ÷ 8 = 26.5, but the register holds 26. A logical shift always fills the gaps with 0s, and 10100000 is what a left shift of 3 would give.' },
      { sub: '1.1', q: 'Which 8-bit value can be logically shifted 2 places to the left and still hold exactly 4 times its original value?', options: ['01000011', '00110101', '10001100', '01100000'], correct: 1, hint: 'A left shift is only exact if no 1 falls off the left-hand end.', why: '00110101 (53) becomes 11010100 (212) = 53 × 4, because only 0s are pushed out. The other three each lose a 1 off the left end, so the result is wrong: 67 becomes 12, 140 becomes 48 and 96 becomes 128.' },
      { sub: '1.1', q: 'What denary value does the 8-bit two’s complement number `10110101` represent?', options: ['181', '−53', '−74', '−75'], correct: 3, hint: 'Give the left-most column its two’s complement place value, then add the rest.', why: '−128 + 32 + 16 + 4 + 1 = −75. 181 reads it as unsigned binary, −53 treats the left bit as just a minus sign, and −74 flips the bits to find the size but forgets to add 1.' },
      { sub: '1.1', q: 'Which 8-bit two’s complement number represents denary −100?', options: ['10011100', '10011011', '11100100', '00011100'], correct: 0, hint: 'Write +100 in 8 bits, then flip and add 1, or start from −128 and add.', why: '+100 = 01100100; flipping gives 10011011 and adding 1 gives 10011100. Check: −128 + 16 + 8 + 4 = −100. 10011011 forgets to add 1 (it is −101), 11100100 just puts a 1 in front of 100 (it is −28), and 00011100 is +28 because the sign bit is missing.' },
      { sub: '1.1', q: 'Each calculation below uses 8-bit two’s complement. Which result CANNOT be stored correctly in 8-bit two’s complement?', options: ['100 + 27', '90 + 40', '−100 − 28', '−60 − 60'], correct: 1, hint: 'Work out the range of 8-bit two’s complement first.', why: 'The range is −128 to +127, and 90 + 40 = 130, which is outside it. 100 + 27 = 127 and −100 − 28 = −128 sit exactly on the limits, so they fit, and −60 − 60 = −120 also fits.' },
      { sub: '1.1', q: 'A web page uses the colour code `#3A7F00`. Which statement about this code is correct?', options: ['It is 24 bits: 8 bits each for red, green and blue', 'It is 12 bits: 4 bits each for red, green and blue', 'It is 6 bits in total: one bit for each hex digit', 'It saves memory, as hex takes less space than binary'], correct: 0, hint: 'How many bits does one hex digit stand for?', why: 'Each hex digit is 4 bits, so 6 digits = 24 bits, and each colour gets two digits (8 bits). 12 bits would give each colour only one hex digit, and the computer stores binary anyway: hex saves no memory, it is only easier for people to read.' },
      { sub: '1.2', q: 'Which statement about ASCII and Unicode is correct?', options: ['Extended ASCII uses 16 bits per character, so it can store Chinese text', '7-bit ASCII has 127 codes, because its codes run from 1 up to 127', 'The first 128 Unicode codes match ASCII, so “Hi” has the same codes in both', 'Unicode uses fewer bits than ASCII for English letters, so it saves space'], correct: 2, hint: 'Why could old ASCII text still be read after Unicode arrived?', why: 'Unicode was designed so that its first 128 codes are the same as ASCII. Extended ASCII uses 8 bits (256 characters), far too few for Chinese; 7 bits give 2⁷ = 128 codes, numbered 0 to 127; and Unicode can use up to 4 bytes per character, so it does not use fewer bits than ASCII.' },
      { sub: '1.2', q: 'In ASCII the character \'5\' has the code 53. A program reads the character \'9\' from the keyboard. Which 8-bit code is stored?', options: ['00001001', '00111110', '00111001', '00111000'], correct: 2, hint: 'Count on from \'5\' to \'9\', then convert to binary.', why: 'Digit characters are coded in order, so \'9\' is 53 + 4 = 57 = 00111001. 00001001 is the number 9, not the character; 00111110 (62) adds 9 to 53 instead of 4; 00111000 (56) is the code for \'8\'.' },
      { sub: '1.2', q: 'A program sorts words by comparing the ASCII codes of their letters. Why is “Zebra” placed before “apple”?', options: ['Every upper-case code (65–90) is lower than every lower-case code (97–122)', 'Lower-case letters need 8 bits, so they are sorted after 7-bit capital letters', 'It compares the last letters, and “a” comes before “e” in the alphabet', 'Upper-case letters use codes 97–122, so they appear first in the code table'], correct: 0, hint: 'Compare the code for \'Z\' with the code for \'a\'.', why: 'Sorting compares codes, and \'Z\' is 90 while \'a\' is 97, so a word starting with a capital comes before a word starting with a lower-case letter. All ASCII letters use the same number of bits, the first letters are compared first, and upper case is 65–90, not 97–122.' },
      { sub: '1.2', q: 'A mono recording uses a sample rate of 44 100 Hz and a sample resolution of 16 bits. Which change halves its file size without making it shorter?', options: ['Halving the number of amplitude levels each sample can have', 'Recording in stereo at a sample rate of 22 050 Hz', 'Halving both the sample rate and the sample resolution', 'Reducing the sample rate from 44 100 Hz to 22 050 Hz'], correct: 3, hint: 'Use the file-size formula, and remember that each extra bit doubles the number of levels.', why: 'File size = sample rate × resolution × time, so halving the sample rate halves the size. Halving the number of levels (65 536 to 32 768) only drops the resolution from 16 to 15 bits; stereo at half the rate gives the same size as before; halving both makes the file a quarter of the size.' },
      { sub: '1.2', q: 'The sample resolution of a recording is increased from 8 bits to 10 bits, with the sample rate unchanged. What happens?', options: ['1.25 times as many amplitude levels; file size × 1.25', '4 times as many amplitude levels; file size × 4', '4 times as many amplitude levels; file size × 1.25', '2 times as many amplitude levels; file size × 2'], correct: 2, hint: 'The number of levels depends on 2ⁿ; the file size depends on n itself.', why: 'Levels go from 2⁸ = 256 to 2¹⁰ = 1024, which is 4 times as many, but each sample only uses 10 bits instead of 8, so the file grows by 10 ÷ 8 = 1.25. A file size × 4 confuses the number of levels with the number of bits stored.' },
      { sub: '1.2', q: 'The colour depth of a 640 × 480 bitmap is reduced from 24 bits to 6 bits. Which statement is correct?', options: ['It can show a quarter as many colours, and the file is a quarter of the size', 'It can show 64 colours, and the file is a quarter of the size', 'It can show 6 colours, and the file is a quarter of the size', 'It can show 64 colours, and it now has a quarter as many pixels'], correct: 1, hint: 'A colour depth of n bits gives 2ⁿ colours. Does it change the number of pixels?', why: '6 bits give 2⁶ = 64 colours, and each pixel now uses 6 bits instead of 24, so the file is a quarter of the size. The number of colours falls from over 16.7 million to 64, far more than a quarter, and the resolution (number of pixels) is unchanged.' },
      { sub: '1.2', q: 'Image A is 400 × 300 pixels with 24-bit colour. Image B is 800 × 600 pixels with 12-bit colour. How does the file size of B compare with A?', options: ['B is the same size as A', 'B is four times the size of A', 'B is twice the size of A', 'B is half the size of A'], correct: 2, hint: 'Doubling the width AND the height multiplies the number of pixels by how much?', why: 'B has 4 times as many pixels (twice as wide and twice as tall) but half the bits per pixel, so it is 4 ÷ 2 = 2 times the size: 5 760 000 bits against 2 880 000. “Same size” wrongly assumes that doubling both dimensions only doubles the pixels.' },
      { sub: '1.3', q: 'A 16 GiB memory card already holds 9.5 GiB of data. Each photo is 6 MiB. What is the largest number of further photos it can hold?', options: ['1110', '1083', '2730', '1109'], correct: 3, hint: 'Find the free space in MiB, then count only whole photos.', why: 'Free space = 6.5 GiB = 6.5 × 1024 = 6656 MiB, and 6656 ÷ 6 = 1109.3, so 1109 whole photos fit. 1110 rounds up (the last photo would not fit), 1083 uses 1000 MiB per GiB, and 2730 ignores the data already on the card.' },
      { sub: '1.3', q: 'A photo is 1920 × 1080 pixels with a colour depth of 24 bits. What is its file size in MiB, to 2 decimal places?', options: ['6.22 MiB', '47.46 MiB', '1.98 MiB', '5.93 MiB'], correct: 3, hint: 'Bits → bytes → KiB → MiB: divide by 8, then 1024, then 1024.', why: '1920 × 1080 × 24 = 49 766 400 bits; ÷ 8 = 6 220 800 bytes; ÷ 1024 ÷ 1024 = 5.93 MiB. 6.22 divides by 1 000 000 instead of 1024 × 1024, 47.46 forgets to divide by 8, and 1.98 uses 8 bits per pixel instead of 24.' },
      { sub: '1.3', q: 'A song is recorded in stereo for 3 minutes at 44 100 Hz with a sample resolution of 16 bits. What is the file size in MiB, to 2 decimal places?', options: ['30.28 MiB', '15.14 MiB', '242.25 MiB', '31.75 MiB'], correct: 0, hint: 'Stereo means two channels, and the time must be in seconds.', why: '44 100 × 16 × 2 channels × 180 s = 254 016 000 bits; ÷ 8 = 31 752 000 bytes; ÷ 1024 ÷ 1024 = 30.28 MiB. 15.14 forgets the second channel, 242.25 forgets to divide by 8, and 31.75 divides by 1 000 000 instead of 1024 × 1024.' },
      { sub: '1.3', q: 'Which of these amounts of data is the largest?', options: ['3 MiB', '3000 KiB', '24 000 000 bits', '0.003 GiB'], correct: 3, hint: 'Convert every option to bytes before comparing.', why: 'In bytes: 0.003 GiB = 0.003 × 1024³ ≈ 3 221 225; 3 MiB = 3 145 728; 3000 KiB = 3 072 000; 24 000 000 bits = 3 000 000. The small-looking 0.003 GiB is the largest because each step up the units is × 1024.' },
      { sub: '1.3', q: 'Which file is correctly matched with a suitable type of compression and the reason for it?', options: ['Exam spreadsheet: lossy, as small changes to cell values go unnoticed', 'Website photo: lossless, as a lossy photo would no longer open at all', 'Podcast: lossless, as lossy would delete every quiet part of the speech', 'Source code: lossless, as one changed character could stop it working'], correct: 3, hint: 'Ask whether every single bit of the file must come back exactly.', why: 'Program code must be restored exactly, so only lossless is suitable. Changed spreadsheet values change the meaning, a lossy JPEG photo still opens (it just loses detail people rarely notice), and lossy audio removes sounds people are unlikely to hear, not all quiet speech.' },
      { sub: '1.3', q: 'Which technique can be fully reversed to give back the exact original file?', options: ['Reducing the colour depth of a photo from 24 bits to 8 bits', 'Storing each run of identical pixels as a count and a colour', 'Removing sounds that are masked by louder sounds at the same time', 'Merging pixels of a similar colour into one shared colour'], correct: 1, hint: 'Which one keeps enough information to rebuild every value?', why: 'Run-length encoding is lossless: the count and colour let every pixel be rebuilt exactly. Reducing colour depth, removing masked sounds and merging similar pixels all throw data away for good, which is what lossy compression does.' },
      { sub: '1.3', q: 'A 32-pixel row is: 10 white, 1 black, 1 white, 1 black, 19 white. RLE stores each run as 2 bytes (a count and a colour); the original uses 1 byte per pixel. What is the result?', options: ['10 bytes, a saving of 22 bytes', '5 bytes, a saving of 27 bytes', '8 bytes, a saving of 24 bytes', '64 bytes, twice the original size'], correct: 0, hint: 'Count the runs carefully, including runs of length 1.', why: 'There are 5 runs (10W, 1B, 1W, 1B, 19W) and each needs 2 bytes, so 10 bytes instead of 32. 5 bytes counts the runs but forgets that each run takes 2 bytes; 8 bytes misses one of the single-pixel runs; 64 bytes would only happen if every pixel were its own run.' },
      { sub: '1.3', q: 'For which image would run-length encoding give the smallest saving, or even make the file larger?', options: ['A scanned page of black text on a plain white background', 'A national flag made of three large blocks of solid colour', 'A forest photo where neighbouring pixels are rarely the same', 'A cartoon with large areas of flat, unshaded colour'], correct: 2, hint: 'RLE needs runs of identical values to work.', why: 'RLE only saves space when values repeat in runs. In a detailed photo most runs are 1 pixel long, so each pixel needs a count as well, which can make the file bigger. Text pages, flags and cartoons all have long runs of one colour.' },
    ],
    written: [
      { sub: '1.1', q: 'Explain why hexadecimal is often used by computer scientists instead of binary. Give one example of where hexadecimal is used.', marks: 3, markScheme: ['Hex is shorter / uses fewer digits than binary', 'Easier for humans to read, understand or remember', 'Fewer errors are made when reading or copying it', 'Each hex digit maps directly to 4 bits, so it is easy to convert to binary', 'Example: MAC addresses / HTML colour codes / error codes / memory dumps / IPv6 addresses / assembly code'] },
      { sub: '1.1', q: 'The binary number 10010100 is stored in an 8-bit register. (a) Show the result of a logical right shift of 2 places. (b) State the effect of this shift on the denary value.', marks: 3, markScheme: ['Result is 00100101', 'Two 0s are added at the left (most significant) end / the two right-most bits are lost', 'The value is divided by 4 (148 becomes 37)'] },
      { sub: '1.2', q: 'Describe how a sound is converted into a digital file and explain how the sample rate affects the file.', marks: 4, markScheme: ['The amplitude (height) of the sound wave is measured', 'At regular / set time intervals (sampling)', 'Each measurement is converted to and stored as a binary value', 'Sample rate is the number of samples taken per second', 'Higher sample rate gives a more accurate representation of the original sound / better quality', 'Higher sample rate increases the file size'] },
      { sub: '1.2', q: 'Explain the difference between the ASCII and Unicode character sets.', marks: 3, markScheme: ['ASCII uses 7 bits (8 bits for extended ASCII) per character', 'ASCII can represent only 128 (or 256) characters / mainly English characters', 'Unicode can use up to 4 bytes (32 bits) per character', 'Unicode can represent many more characters / most world languages / emojis', 'Unicode files may be larger than ASCII files for the same text'] },
      { sub: '1.3', q: 'A photo is 2000 pixels wide and 1500 pixels high, with a colour depth of 24 bits. Calculate the file size in MiB. Show your working.', marks: 3, markScheme: ['2000 × 1500 × 24 = 72 000 000 bits', '72 000 000 ÷ 8 = 9 000 000 bytes', '9 000 000 ÷ 1024 ÷ 1024 ≈ 8.58 MiB (accept 8.6)'] },
      { sub: '1.3', q: 'A company stores both its product photos and its customer database on a web server. Explain which type of compression should be used for each.', marks: 4, markScheme: ['Photos: lossy compression', 'Gives a much smaller file so pages load faster / less storage and bandwidth used', 'Small loss of quality is unlikely to be noticed by customers', 'Database: lossless compression', 'Data must be restored exactly / any lost data would make records incorrect or unusable'] },
      { sub: '1.1', q: '(a) Convert the denary number −83 into 8-bit two’s complement binary. (b) Convert the 8-bit two’s complement number 10110100 into denary. Show your working for both parts.', marks: 4, markScheme: ['(a) +83 = 01010011', '(a) Flip every bit (10101100) and add 1', '(a) −83 = 10101101', '(b) The left-most bit is worth −128, so −128 + 32 + 16 + 4', '(b) = −76'] },
      { sub: '1.3', q: 'A musician records a 3-minute mono track with a sample rate of 44 100 Hz and a sample resolution of 16 bits. (a) Calculate the file size in MiB. Show your working. (b) The track is to be sent to fans over the internet. Explain why lossy compression might be used, and give one drawback.', marks: 6, markScheme: ['(a) 3 minutes = 180 seconds', '(a) 180 × 44 100 × 16 = 127 008 000 bits', '(a) ÷ 8 = 15 876 000 bytes', '(a) ÷ 1024 ÷ 1024 ≈ 15.14 MiB (accept 15.1)', '(b) Lossy gives a much smaller file, so it downloads/streams faster and uses less bandwidth and storage', '(b) It removes sounds the human ear cannot hear well (perceptual music shaping), so the loss of quality is hardly noticed', '(b) Drawback: the removed data is lost permanently, so the original quality cannot be restored'] }
    ]
  },
  {
    id: '2', paper: 1, emoji: '📡',
    title: 'Data transmission',
    subtitle: 'Packets, transmission methods, error checks and encryption',
    summary: 'Data is constantly moving between devices, across cables, wireless links and the internet. This topic covers how data is split up and sent, how receivers spot errors that creep in on the way, and how encryption keeps it private.',
    subtopics: [
      {
        id: '2.1', title: 'Types and methods of data transmission',
        objectives: [
          'Describe the structure of a data packet: header, payload and trailer, and what each part contains',
          'Describe the process of packet switching, including the role of routers',
          'Describe serial and parallel transmission and give advantages and disadvantages of each',
          'Describe simplex, half-duplex and full-duplex transmission with examples',
          'Explain why each transmission method suits a given situation',
          'Describe the Universal Serial Bus (USB) and its benefits and drawbacks'
        ],
        notes: [
          {
            h: 'What is a packet?',
            body: 'When a file is sent across a network it is not sent in one piece. It is broken into small, equal-sized units called **packets**. Each packet has three parts:\n\n- **Header**: the control information needed to deliver the packet. It holds the **destination IP address**, the **source (sender’s) IP address** and the **packet number**, which shows the packet’s position so the file can be put back together in the right order.\n- **Payload**: the **actual data** being carried, i.e. one chunk of the file.\n- **Trailer**: marks the **end of the packet** and holds **error-checking data**, such as a checksum or cyclic redundancy check (CRC) value, so the receiver can tell whether the packet was damaged.',
            table: { head: ['Part', 'Contains'], rows: [['Header', 'Destination address, source address, packet number'], ['Payload', 'The data itself'], ['Trailer', 'End-of-packet marker, error-checking value (e.g. checksum)']] }
          },
          {
            h: 'Packet switching',
            body: 'In **packet switching**, the data is split into packets and **each packet is sent independently**. Devices called **routers** sit at junctions in the network. Each router reads the destination address in a packet’s header and decides where to send it next, choosing the best available route at that moment. Because traffic changes all the time, **packets from the same file may take different routes** and so may **arrive out of order**.\n\nAt the destination, the packets are **reassembled into the correct order using their packet numbers**. If a packet is missing or damaged, the receiver can ask for just that packet to be sent again.\n\n**Benefits**: packets can avoid busy or broken links; the network is shared efficiently; only lost packets need resending. **Drawbacks**: packets need reordering, which takes time; packets can be lost or delayed, which can be a problem for real-time uses such as video calls.'
          },
          {
            h: 'Serial and parallel transmission',
            body: '**Serial transmission** sends data **one bit at a time down a single wire** (channel). Bits arrive in exactly the order they were sent, so it is reliable over **long distances**, and it needs fewer wires, making cables cheaper. It can be slower for the same clock speed because only one bit moves at once. Example: USB cables, connections between computers.\n\n**Parallel transmission** sends **several bits at the same time, each on its own wire**, for example 8 bits along 8 wires. It is faster over **short distances**. However, over longer distances the bits can drift out of step and arrive at slightly different times. This is called **skewing**, and it can corrupt data. Parallel cables also need more wires so are more expensive. Example: internal buses inside a computer, between the CPU and memory.'
          },
          {
            h: 'Simplex, half-duplex and full-duplex',
            body: 'These describe the **direction** data can travel.\n\n- **Simplex**: data goes in **one direction only**. Example: a radio or TV broadcast, or a sensor sending readings to a computer.\n- **Half-duplex**: data can go in **both directions, but only one direction at a time**. Example: walkie-talkies, where one person must finish speaking before the other can reply.\n- **Full-duplex**: data goes in **both directions at the same time**. Example: a phone call, or a broadband connection that uploads and downloads at once.\n\nIn an exam answer you can combine the two ideas, e.g. “serial half-duplex” means one bit at a time on one wire, in both directions but not simultaneously.'
          },
          {
            h: 'Universal Serial Bus (USB)',
            body: '**USB** is an industry-standard interface for connecting devices such as keyboards, mice, printers, phones and flash drives to a computer. As its name says, it uses **serial** transmission.\n\n**Benefits**: it is a universal standard used by almost all devices; devices are **detected automatically** when plugged in and the correct **driver is loaded automatically**; it can **supply power** to devices and charge them; it is backward compatible with older versions; connectors are designed so they cannot be plugged in wrongly.\n\n**Drawbacks**: the **maximum cable length is short** (around 5 metres) before signals become unreliable; older USB versions have slower transfer rates; the amount of power supplied is limited, so larger devices need their own supply.'
          }
        ],
        keyTerms: [
          ['Packet', 'A small unit of data sent across a network, made of a header, payload and trailer.'],
          ['Header', 'The part of a packet that holds the destination address, source address and packet number.'],
          ['Payload', 'The part of a packet that holds the actual data being sent.'],
          ['Trailer', 'The part of a packet that marks its end and holds error-checking data.'],
          ['Packet switching', 'A method where data is split into packets that are sent independently, possibly by different routes, and reassembled in order at the destination.'],
          ['Router', 'A device that reads the destination address of each packet and forwards it towards its destination.'],
          ['Serial transmission', 'Sending data one bit at a time along a single wire.'],
          ['Parallel transmission', 'Sending several bits at the same time along several wires.'],
          ['Skewing', 'When bits sent in parallel arrive at slightly different times, which can corrupt the data.'],
          ['Full-duplex', 'Data can be sent in both directions at the same time.']
        ],
        worked: [
          {
            q: 'A school sends a 3 MiB video to a parent using packet switching. Describe what happens to the video from sending to receiving.',
            steps: [
              'The video is broken into many small packets.',
              'Each packet is given a header with the destination address, the source address and a packet number, and a trailer with error-checking data.',
              'Each packet is sent independently; routers read each header and forward it along the best available route, so packets may take different routes.',
              'Packets may arrive out of order; the receiving device uses the packet numbers to put them back in the correct order.',
              'If a packet is missing or corrupted, the receiver requests that it is sent again.'
            ],
            answer: 'Split into numbered packets → sent separately by routers on possibly different routes → reordered using packet numbers → missing packets re-requested.'
          },
          {
            q: 'Choose the most suitable data transmission method for connecting a printer 20 metres away from a computer, and explain why.',
            steps: [
              'Distance is 20 m, which is long for a cable.',
              'Parallel transmission would risk skewing over this distance, so serial is better.',
              'The printer needs to receive print jobs and send back status messages (e.g. “out of paper”), but not necessarily at the same time.'
            ],
            answer: 'Serial, half-duplex: serial avoids skewing over the longer distance, and half-duplex allows data to travel both ways.'
          }
        ],
        mistakes: [
          'Saying the header contains “the data”. The data is in the payload; the header contains addresses and the packet number.',
          'Saying parallel is always faster. Over long distances skewing makes it unreliable, so serial is used.',
          'Mixing up half-duplex (both ways, one at a time) and full-duplex (both ways at once).'
        ],
        examTips: [
          'For packet contents, name specific items: “destination IP address”, “packet number”. Vague answers like “information about the packet” rarely score.',
          'When justifying a transmission method, link it to the scenario: distance, need for two-way communication, speed required.'
        ]
      },
      {
        id: '2.2', title: 'Methods of error detection',
        objectives: [
          'Explain why it is necessary to check data for errors after transmission',
          'Describe how interference can cause data loss, data gain and data change',
          'Describe and use parity checks (odd and even), including parity bytes and parity blocks to locate an error',
          'Describe how a checksum and an echo check work',
          'Describe how a check digit detects data entry errors, with examples such as ISBNs and barcodes',
          'Describe how automatic repeat query (ARQ) uses acknowledgements and timeouts'
        ],
        notes: [
          {
            h: 'Why errors happen',
            body: 'When data travels through a cable or through the air, it can be affected by **interference**, for example electrical noise from nearby equipment, lightning, poor connections or weak wireless signals. This can cause:\n\n- **data loss**: some bits never arrive;\n- **data gain**: extra bits appear that were not sent;\n- **data change**: bits are flipped, so a 0 becomes a 1 or vice versa.\n\nEven one wrong bit can change a number, corrupt a file or stop a program working. So receiving devices use **error detection** methods to check the data is the same as what was sent and ask for it to be sent again if not. Errors can also happen when **humans type in data**, which is what check digits are designed to catch.'
          },
          {
            h: 'Parity checks',
            body: 'With a **parity check**, sender and receiver agree on **even** or **odd** parity. One bit of each byte (often the left-most) is used as a **parity bit**. The sender sets it so the total number of 1s in the byte is even (even parity) or odd (odd parity). The receiver counts the 1s in each byte; if the count does not match the agreed parity, an error has occurred.\n\nExample, even parity, data `1011001` has four 1s → parity bit 0 → byte sent is `01011001`.\n\n**Limitation**: if **two bits** are flipped, the count of 1s stays even (or odd), so the error is **not detected**. A simple parity check also cannot show **which** bit is wrong.'
          },
          {
            h: 'Parity blocks: finding the wrong bit',
            body: 'To find the exact error, several bytes are sent together as a **block**. As well as a parity bit on each byte (a row check), an extra **parity byte** is added at the end. Each bit of the parity byte is a parity bit for one **column** of the block.\n\nThe receiver checks every row and every column. The **row** with the wrong parity and the **column** with the wrong parity cross at the bit that is wrong. The receiver can then correct it by flipping that bit.\n\nIn this even-parity block, byte 3 has five 1s (odd) and column 5 has three 1s (odd), so the error is the bit in byte 3, column 5. It should be a 0.',
            table: { head: ['', '1 (P)', '2', '3', '4', '5', '6', '7', '8'], rows: [['Byte 1', '1', '0', '1', '1', '0', '1', '0', '0'], ['Byte 2', '0', '1', '0', '1', '0', '1', '0', '1'], ['Byte 3', '1', '1', '1', '0', '1', '0', '0', '1'], ['Byte 4', '0', '0', '0', '1', '1', '1', '1', '0'], ['Parity byte', '0', '0', '0', '1', '1', '1', '1', '0']] }
          },
          {
            h: 'Checksums and echo checks',
            body: 'A **checksum** is a value calculated from the data in a block using an agreed algorithm (for example, adding up the byte values). The sender calculates the checksum and sends it with the data. The receiver uses the **same algorithm** to recalculate the checksum from the data it received. If the two checksums **match**, the data is assumed to be correct; if they **differ**, an error has occurred and the data is requested again.\n\nIn an **echo check**, the receiver **sends a copy of the data it received back to the sender**. The sender compares the returned copy with the original. If they are different, the data is sent again. The weakness is that you cannot tell whether the error happened on the way there or on the way back, and it doubles the amount of data sent.'
          },
          {
            h: 'Check digits',
            body: 'A **check digit** is an extra digit added to the end of a number such as a product barcode or an **ISBN** (book number). It is **calculated from the other digits** using a set formula. When the number is entered or scanned, the computer recalculates the check digit from the other digits and compares it with the one entered. If they differ, the number has been entered wrongly.\n\nCheck digits catch **data entry errors**: one digit typed wrongly, two digits **swapped** (transposition), digits missed out or extra digits added.\n\nFor ISBN-13 (and EAN-13 barcodes), each of the first 12 digits is multiplied by a weight that alternates **1, 3, 1, 3…**; the results are added up; the check digit is the number you must add to that total to reach the next multiple of 10.'
          },
          {
            h: 'Automatic repeat query (ARQ)',
            body: '**ARQ** is a protocol that combines error detection with automatic resending.\n\n1. The sender transmits the data and starts a **timer**.\n2. The receiver checks the data for errors (e.g. with a checksum or parity check).\n3. If there is no error, the receiver sends back a **positive acknowledgement**. If there is an error, it sends a **negative acknowledgement** (or no acknowledgement) to request the data again.\n4. If the sender receives a negative acknowledgement, or **no acknowledgement arrives before the timeout** runs out, it **resends** the data.\n5. This repeats until the data is received correctly or a set number of attempts has been made.\n\nThe **timeout** is the fixed length of time the sender waits for an acknowledgement before resending.'
          }
        ],
        keyTerms: [
          ['Interference', 'Disruption to a signal, e.g. electrical noise, that can cause bits to be lost, gained or changed.'],
          ['Parity bit', 'An extra bit added to a byte so that the total number of 1s is even (even parity) or odd (odd parity).'],
          ['Parity byte', 'An extra byte sent with a block of data where each bit is the parity bit for one column, used to locate errors.'],
          ['Checksum', 'A value calculated from a block of data by an agreed algorithm, sent with the data and recalculated by the receiver to check for errors.'],
          ['Echo check', 'Error detection where the receiver sends the data back to the sender, which compares it with the original.'],
          ['Check digit', 'A digit calculated from the other digits of a number and added to it, used to detect data entry errors.'],
          ['Transposition error', 'A data entry error where two digits are swapped, e.g. 1243 instead of 1234.'],
          ['ARQ', 'Automatic repeat query: an error-control method using acknowledgements and timeouts to resend data automatically.'],
          ['Acknowledgement', 'A message sent by the receiver to the sender to confirm data was received correctly (positive) or with errors (negative).'],
          ['Timeout', 'The set length of time a sender waits for an acknowledgement before resending the data.']
        ],
        worked: [
          {
            q: 'Using even parity, what should the parity bit be for the 7-bit data 1100101? Write the full byte with the parity bit on the left.',
            steps: [
              'Count the 1s in 1100101: 1, 1, 0, 0, 1, 0, 1 → four 1s.',
              'Four is already even, so the parity bit must be 0 to keep the total even.',
              'Place the parity bit on the left.'
            ],
            answer: 'Parity bit 0; byte sent is 01100101'
          },
          {
            q: 'Calculate the check digit for the ISBN that begins 978-0-306-40615.',
            steps: [
              'Digits: 9 7 8 0 3 0 6 4 0 6 1 5. Weights: 1 3 1 3 1 3 1 3 1 3 1 3.',
              'Products: 9, 21, 8, 0, 3, 0, 6, 12, 0, 18, 1, 15.',
              'Total = 9 + 21 + 8 + 0 + 3 + 0 + 6 + 12 + 0 + 18 + 1 + 15 = 93.',
              '93 ÷ 10 leaves a remainder of 3.',
              'Check digit = 10 − 3 = 7 (if the remainder were 0, the check digit would be 0).'
            ],
            answer: '7, giving the full ISBN 978-0-306-40615-7'
          },
          {
            q: 'A receiver gets the even-parity block shown in the notes (Byte 3 = 11101001). Identify and correct the error.',
            steps: [
              'Check each row: bytes 1, 2 and 4 each have four 1s (even). Byte 3 has 1+1+1+0+1+0+0+1 = five 1s (odd) → error in byte 3.',
              'Check each column including the parity byte: column 5 contains 0, 0, 1, 1, 1 → three 1s (odd) → error in column 5.',
              'The error is where byte 3 and column 5 meet.',
              'That bit is 1; flip it to 0.'
            ],
            answer: 'Byte 3 should be 11100001'
          }
        ],
        mistakes: [
          'Claiming a parity check can detect every error. It misses an even number of flipped bits, e.g. two bits changed.',
          'Confusing check digits (catch typing/scanning errors at data entry) with checksums (catch transmission errors).',
          'Describing ARQ without mentioning the timeout or the acknowledgement. These are the key marks.'
        ],
        examTips: [
          'For any error check, describe both sides: what the sender does, and what the receiver does to compare.',
          'For checksums, say the receiver uses the SAME algorithm to recalculate, then compares the two values.'
        ]
      },
      {
        id: '2.3', title: 'Encryption',
        objectives: [
          'Explain why data is encrypted before it is transmitted',
          'Define plaintext, ciphertext, encryption key and encryption algorithm',
          'Describe how symmetric encryption works and its main weakness',
          'Describe how asymmetric encryption uses a public key and a private key',
          'Compare symmetric and asymmetric encryption'
        ],
        notes: [
          {
            h: 'Why encrypt data?',
            body: 'Data sent over a network can be **intercepted**. A hacker could capture packets as they travel, for example on an unsecured public Wi-Fi network. Encryption **does not stop data being intercepted**, but it scrambles the data so that if it is intercepted it **cannot be understood** without the key.\n\n**Encryption** turns **plaintext** (readable data) into **ciphertext** (scrambled, meaningless data) using an **encryption algorithm** and a **key**. **Decryption** reverses this, turning the ciphertext back into plaintext. Encryption is used to protect sensitive data such as passwords, bank details, medical records and private messages, both while it is being sent and while it is stored.'
          },
          {
            h: 'Symmetric encryption',
            body: 'In **symmetric encryption**, the **same key is used to encrypt and to decrypt** the data. The sender encrypts the message with the key, sends the ciphertext, and the receiver decrypts it with an identical copy of the key.\n\nIt is fast and simple, but it has a big weakness: **the key has to be shared** with the receiver. If the key is sent over the network and is intercepted, the hacker can decrypt every message encrypted with it. Keeping the key secret while sharing it is known as the key distribution problem. Modern keys are very long (e.g. 256 bits), so guessing them by trying every possible key would take an impractically long time.'
          },
          {
            h: 'Asymmetric encryption',
            body: '**Asymmetric encryption** uses **two different but mathematically linked keys**:\n\n- a **public key**, which can be given to anyone and is used to **encrypt** data;\n- a **private key**, which is kept secret by its owner and is the only key that can **decrypt** data encrypted with the matching public key.\n\nIf Ana wants to send Ben a secret message, Ben sends Ana his **public key**. Ana encrypts the message with Ben’s public key and sends it. Only Ben’s **private key** can decrypt it, and that key never leaves Ben’s device. So even if a hacker intercepts the public key and the message, they cannot read it.\n\nAsymmetric encryption solves the key-sharing problem, but it is slower than symmetric encryption, so in practice it is often used to share a symmetric key safely.'
          }
        ],
        keyTerms: [
          ['Encryption', 'Scrambling data using an algorithm and a key so that it cannot be understood if intercepted.'],
          ['Plaintext', 'The original, readable data before encryption.'],
          ['Ciphertext', 'Data after it has been encrypted, which is meaningless without the key.'],
          ['Symmetric encryption', 'Encryption where the same key is used to encrypt and decrypt data.'],
          ['Asymmetric encryption', 'Encryption that uses a public key to encrypt and a matching private key to decrypt.'],
          ['Public key', 'A key that is shared openly and used to encrypt data for its owner.'],
          ['Private key', 'A key kept secret by its owner and used to decrypt data encrypted with the matching public key.']
        ],
        worked: [
          {
            q: 'Mia wants to send her bank details securely to an online shop using asymmetric encryption. Describe the steps.',
            steps: [
              'The shop has a key pair: a public key and a private key.',
              'The shop sends its public key to Mia’s computer (anyone may have it).',
              'Mia’s computer uses the shop’s public key to encrypt her bank details, producing ciphertext.',
              'The ciphertext is sent across the internet. If intercepted, it is meaningless.',
              'The shop uses its private key, which has never been shared, to decrypt the ciphertext back into plaintext.'
            ],
            answer: 'Encrypt with the shop’s public key; only the shop’s private key can decrypt it.'
          }
        ],
        mistakes: [
          'Saying encryption stops data being intercepted. It does not; it makes intercepted data unreadable.',
          'Getting the keys the wrong way round: data for someone is encrypted with THEIR public key and decrypted with THEIR private key.'
        ],
        examTips: [
          'Use the terms plaintext, ciphertext, key and algorithm. Mark schemes reward precise vocabulary.',
          'When comparing symmetric and asymmetric, the key point is: one shared key vs a public/private key pair where the private key is never shared.'
        ]
      }
    ],
    questions: [
      { sub: '2.1', q: 'A receiver must put packets back in order and check each one for damage. Which fields does it use, and where are they in the packet?', options: ['Packet number in the header; checksum in the trailer', 'Packet number in the trailer; checksum in the header', 'Packet number in the payload; checksum in the trailer', 'Source address in the header; checksum in the payload'], correct: 0, hint: 'One part is read first to deliver and order the packet; another marks its end.', why: 'The header holds the packet number (with the source and destination addresses), and the trailer holds the error-checking value such as a checksum or CRC. The payload only carries the data itself.' },
      { sub: '2.1', q: 'Why can packet switching cause problems for a live video call, even on a fast network?', options: ['A single route is reserved, so one broken link ends the whole call', 'Packets may arrive late or out of order and must be reordered', 'Routers must read every payload before forwarding each packet', 'Any lost packet means the entire video must be sent again'], correct: 1, hint: 'What happens when packets take different routes?', why: 'Each packet travels independently, so some are delayed or arrive out of order and must wait to be reordered, which causes lag in real-time uses. No single route is reserved, routers read the header rather than the payload, and only lost packets are resent.' },
      { sub: '2.1', q: 'Part-way through a download, a link on the route most packets have used becomes congested. What is most likely to happen to the next packets?', options: ['They wait at the router, as every packet must follow the same route', 'They are discarded, and the whole file is downloaded again from the start', 'Routers send them by another route, and they are reordered on arrival', 'They are returned to the sender, which gives them new packet numbers'], correct: 2, hint: 'Routers decide the route for each packet separately.', why: 'Each router chooses the best available next step for each packet, so later packets can avoid the busy link and are put back in order using their packet numbers. Packet switching does not fix one route, and only missing packets are resent.' },
      { sub: '2.1', q: 'A computer is connected to a machine 20 m away. Why is serial transmission more suitable than parallel for this link?', options: ['Parallel sends one bit at a time, so it is too slow over 20 m', 'Serial sends 8 bits at once on 8 wires, so it is much faster', 'Parallel cables can only carry data in one direction at a time', 'Bits travel one after another on one wire, so they cannot skew'], correct: 3, hint: 'What goes wrong when several bits travel side by side along a long cable?', why: 'Over long distances, bits sent at the same time on separate wires drift out of step (skewing); serial avoids this and needs fewer wires, so the cable is cheaper. The other options describe serial and parallel the wrong way round or invent a limit parallel does not have.' },
      { sub: '2.1', q: 'Why is parallel transmission used for the data bus between the CPU and memory inside a computer?', options: ['Parallel connections need fewer wires than serial, so they cost less to build', 'The wires are very short, so skew is not a problem and many bits move at once', 'Parallel is the only kind of transmission that can work in both directions', 'Parallel transmission never suffers from skewing, however long the wires are'], correct: 1, hint: 'Think about the distance involved and what parallel transmission is good at.', why: 'Skewing only becomes a problem over longer distances, so on a short internal bus parallel moves several bits at once quickly. Parallel needs more wires, not fewer; serial links can also be two-way; and parallel does skew over long distances.' },
      { sub: '2.1', q: 'A student uploads a video while streaming a lesson over a fibre broadband link that carries one bit at a time. Which describes this transmission?', options: ['Serial, half-duplex', 'Parallel, full-duplex', 'Parallel, half-duplex', 'Serial, full-duplex'], correct: 3, hint: 'Decide how many bits travel at once, then the direction rules, separately.', why: 'One bit at a time on one channel is serial, and uploading and downloading at the same moment is full-duplex. Half-duplex would allow only one direction at a time, like a walkie-talkie.' },
      { sub: '2.1', q: 'An office wants to connect a printer 15 m from a PC using a standard USB cable. Why is this a problem?', options: ['USB is parallel, so bits would skew over 15 m', 'USB is simplex, so the printer cannot reply', 'USB cables are only reliable up to about 5 m', 'USB cannot carry power, so the printer stays off'], correct: 2, hint: 'USB is a serial, two-way standard. What is its main physical limit?', why: 'USB signals become unreliable beyond about 5 metres. USB uses serial (not parallel) transmission, it carries data in both directions, and it can supply power, although a printer normally has its own supply anyway.' },
      { sub: '2.1', q: 'Each packet is 1500 bytes in total, of which 52 bytes are header and trailer. How many packets are needed to send a 100 KiB file?', options: ['70', '69', '71', '67'], correct: 2, hint: 'Only the payload carries file data, and you cannot send part of a packet.', why: 'Payload per packet = 1500 − 52 = 1448 bytes. 100 KiB = 102 400 bytes, and 102 400 ÷ 1448 = 70.7, so 71 packets are needed (70 would leave data unsent). 69 ignores the header and trailer (102 400 ÷ 1500 = 68.3), and 67 also uses 1000 bytes per KiB.' },
      { sub: '2.1', q: 'Which statement about skewing is correct?', options: ['It affects parallel transmission, when bits sent together arrive at different times', 'It affects serial transmission over long cables, when bits arrive in the wrong order', 'It happens when packets of one file take different routes across the internet', 'It is avoided in parallel transmission by sending the bits one at a time'], correct: 0, hint: 'Skewing needs bits travelling side by side.', why: 'Skewing is when bits sent at the same time on separate parallel wires arrive slightly apart, which can corrupt data over longer distances. Serial bits travel one after another so cannot skew, packets arriving out of order is a packet-switching effect, and sending one bit at a time is serial, not parallel.' },
      { sub: '2.2', q: 'Odd parity is used, with the parity bit as the left-most bit. Which byte is sent for the 7-bit data `1010011`?', options: ['01010011', '10100111', '10100110', '11010011'], correct: 3, hint: 'Count the 1s in the data, then choose the parity bit.', why: '1010011 has four 1s, so the parity bit must be 1 to make the total odd: 11010011. 01010011 uses even parity, and the last two options put the parity bit on the right instead of the left.' },
      { sub: '2.2', q: 'Even parity is used. The byte `01101001` is sent and `01011001` is received. What happens?', options: ['It is detected: the received byte now has an odd number of 1s', 'It is not detected: two bits changed, so the number of 1s is still even', 'It is detected, and the receiver knows that bits 3 and 4 are wrong', 'It is not detected, because parity only checks the parity bit itself'], correct: 1, hint: 'Count the 1s in the received byte.', why: 'Bits 3 and 4 have both flipped, so the byte still has four 1s and passes the even parity check. A single parity bit can never show which bit is wrong, and it checks the count of 1s in the whole byte, not just itself.' },
      { sub: '2.2', q: 'This block was sent using even parity. Bit 1 of each byte is its parity bit, and the last row is the parity byte. Which bit was received wrongly?', code: '             Bit: 1 2 3 4 5 6 7 8\nByte 1:           0 0 1 1 0 1 0 1\nByte 2:           0 1 0 0 1 0 1 0\nByte 3:           1 1 1 1 0 0 0 0\nByte 4:           0 0 0 1 1 0 1 1\nParity byte:      1 0 0 1 0 0 0 0', options: ['Byte 2, bit 6; it should be a 0', 'Byte 6, bit 2; it should be a 1', 'The parity byte, as column 6 fails', 'Byte 2, bit 6; it should be a 1'], correct: 3, hint: 'Find the row with an odd number of 1s and the column with an odd number of 1s.', why: 'Byte 2 has three 1s (odd) and column 6 has one 1 (odd), so the wrong bit is where they cross: byte 2, bit 6. It arrived as 0, so it should be 1. A failing column on its own might point at the parity byte, but byte 2 also fails, so the error is in byte 2.' },
      { sub: '2.2', q: 'The checksum is the remainder when the data values are added and divided by 100. The sender sends 87, 45, 63, 92 with checksum 87. The receiver gets 87, 45, 36, 92 and checksum 87. What does the receiver do?', options: ['Calculates 60, which does not match 87, so it asks for the data again', 'Calculates 87, which matches, so it accepts the data as being correct', 'Spots that 36 should be 63 and corrects the value by itself', 'Sends the data back so the sender can compare it with the original'], correct: 0, hint: 'Recalculate using the values that actually arrived.', why: '87 + 45 + 36 + 92 = 260, and 260 ÷ 100 leaves 60, which differs from the 87 sent, so an error is detected and the data is requested again. 87 comes from the original values, a checksum cannot show which value is wrong, and sending data back is an echo check.' },
      { sub: '2.2', q: 'In an echo check, the copy returned to the sender does not match the original. What can the sender conclude?', options: ['The receiver’s copy is definitely wrong and must be corrected', 'An error occurred, but it may have been on the way there or back', 'The error happened on the return trip, as data is checked first', 'Nothing, because echo checks only work alongside odd parity'], correct: 1, hint: 'The data crosses the connection twice.', why: 'A mismatch shows that an error happened somewhere, but the sender cannot tell whether the receiver got bad data or the copy was damaged on its way back, so it simply resends. Echo checks do not need parity at all.' },
      { sub: '2.2', q: 'An ISBN-13 starts with the 12 digits `978186197271`. The weights 1, 3, 1, 3, … are used, and the check digit is the amount needed to reach the next multiple of 10. What is the check digit?', options: ['8', '4', '3', '2'], correct: 3, hint: 'Multiply each digit by its weight, starting with 1 for the first digit.', why: '9 + 21 + 8 + 3 + 8 + 18 + 1 + 27 + 7 + 6 + 7 + 3 = 118, and 120 − 118 = 2. 8 is the remainder of 118 ÷ 10 (the last step is missing), 4 starts the weights at 3 instead of 1, and 3 uses the divide-by-11 method from a different check-digit scheme.' },
      { sub: '2.2', q: 'A shop uses EAN-13 barcodes with a check digit. Which error is the check digit designed to detect?', options: ['A cashier typing 4006381333931 as 4006381339331', 'A bit flipped by interference as data crosses the network', 'A customer scanning a valid barcode on the wrong product', 'A packet with the price in it arriving out of order'], correct: 0, hint: 'Check digits protect numbers that people type or scan in.', why: 'Check digits catch data entry errors such as two digits being swapped (a transposition), because the recalculated check digit no longer matches. Bit errors during transmission are found by parity, checksums or echo checks; a valid code for the wrong product passes the check; and packet order is fixed using packet numbers.' },
      { sub: '2.2', q: 'With ARQ, data arrives without errors, but the positive acknowledgement is lost on the way back. What happens next?', options: ['The receiver keeps resending the acknowledgement until it gets a reply', 'The timeout runs out and the sender resends data that had arrived', 'The sender waits forever, as it only resends after a negative reply', 'The receiver deletes the data, as it was never acknowledged'], correct: 1, hint: 'What is the timeout for?', why: 'The sender cannot tell a lost acknowledgement from lost data, so when the timeout runs out it resends, even though the receiver already had a correct copy. Without a timeout the sender could wait forever, which is exactly why ARQ uses one.' },
      { sub: '2.2', q: 'Even parity is used. The byte `10110010` is sent and `10110110` is received. Which statement is correct?', options: ['Data gain; it is detected, as an extra 1 has been added', 'Data change; it is not detected, as only one bit is wrong', 'Data change; it is detected, as the number of 1s is now odd', 'Data loss; it is not detected, as a 0 has gone missing'], correct: 2, hint: 'Compare the bits position by position, then count the 1s.', why: 'Both bytes have 8 bits, but one 0 has become a 1, so this is data change. The received byte has five 1s, which is odd, so even parity detects it. Data gain would add an extra bit, and a single flipped bit is exactly what parity can catch.' },
      { sub: '2.3', q: 'Lucy replies to Raj using asymmetric encryption. Which key does Lucy encrypt with, and which key does Raj decrypt with?', options: ['Raj’s public key; Raj’s private key', 'Lucy’s private key; Lucy’s public key', 'Lucy’s public key; Raj’s private key', 'Raj’s private key; Raj’s public key'], correct: 0, hint: 'The message is for Raj, so whose key pair is used?', why: 'The message is for Raj, so it is encrypted with Raj’s public key and only Raj’s matching private key can decrypt it. Lucy never has Raj’s private key, and keys from two different pairs cannot work together.' },
      { sub: '2.3', q: 'A hacker intercepts a message encrypted with Ben’s public key, and also copies Ben’s public key. Why can the hacker still not read the message?', options: ['The public key can decrypt it, but only on Ben’s own device', 'Only Ben’s private key can decrypt it, and it is never sent', 'Intercepted ciphertext is deleted as soon as it is copied', 'Public keys stop working after one message has been sent'], correct: 1, hint: 'What is each key in the pair able to do?', why: 'Data encrypted with a public key can only be decrypted by the matching private key, which stays on Ben’s device. Encryption does not stop interception or delete data; it makes the copy meaningless without the key.' },
      { sub: '2.3', q: 'Why is asymmetric encryption often used only to send a symmetric key, which then encrypts the rest of the data?', options: ['Asymmetric solves key sharing but is slow, so it only sends the faster key', 'Symmetric encryption cannot encrypt any file larger than its own key', 'Asymmetric encryption cannot decrypt data, so a symmetric key is needed', 'Symmetric keys are public, so they must be protected with a private key'], correct: 0, hint: 'Compare the strength and the weakness of each method.', why: 'Asymmetric encryption avoids sending a secret key in the open, but it is slower, so it is used to share a symmetric key safely and symmetric encryption then handles the bulk of the data quickly. Symmetric keys are kept secret, they work on files of any size, and asymmetric encryption decrypts with the private key.' },
      { sub: '2.3', q: 'The message HELLO is encrypted by moving each letter 3 places along the alphabet, giving KHOOR. Which is the encryption key?', options: ['The rule of moving each letter along the alphabet', 'KHOOR, the scrambled text that is sent', 'HELLO, the readable text before encryption', 'The value 3, the number of places moved'], correct: 3, hint: 'Separate the method from the value the method uses.', why: 'The algorithm is the method (move each letter along) and the key is the value it uses (3); with a different key the same algorithm gives different ciphertext. HELLO is the plaintext and KHOOR is the ciphertext.' },
      { sub: '2.3', q: 'A company encrypts all the customer files stored on its server. Which risk does this NOT reduce?', options: ['A thief reading a stolen backup disk', 'An intercepted copy being read in transit', 'A hacker deleting or corrupting the files', 'A hacker reading files copied without the key'], correct: 2, hint: 'Encryption changes what data looks like. Does it stop data being removed?', why: 'Encryption makes stolen or intercepted copies meaningless without the key, but it does nothing to stop files being deleted or damaged; backups and access controls are needed for that.' },
      { sub: '2.3', q: 'Which comparison of symmetric and asymmetric encryption is correct?', options: ['Symmetric uses a key pair; asymmetric uses one key shared by both users', 'Asymmetric is faster, so it is usually chosen for encrypting large files', 'Symmetric uses one shared key; asymmetric uses a public and private key pair', 'Symmetric is safer to set up, because its key never has to be shared'], correct: 2, hint: 'Which method has the key-sharing problem?', why: 'Symmetric encryption uses the same key at both ends, so that key must be shared, which is its weakness. Asymmetric encryption uses a linked public and private key pair and is slower, so it is not the usual choice for large amounts of data.' },
    ],
    written: [
      { sub: '2.1', q: 'Describe the structure of a data packet.', marks: 4, markScheme: ['A packet has a header, a payload and a trailer', 'Header contains the destination (IP) address', 'Header contains the source / sender’s (IP) address', 'Header contains the packet number (to allow reassembly in order)', 'Payload contains the actual data being sent', 'Trailer marks the end of the packet', 'Trailer contains an error-checking value, e.g. checksum / CRC'] },
      { sub: '2.1', q: 'Explain why serial transmission is used rather than parallel transmission to connect devices over long distances.', marks: 3, markScheme: ['Serial sends one bit at a time on a single wire', 'So bits arrive in the order they were sent / no skewing', 'Parallel bits can arrive at different times over long distances (skewing), corrupting data', 'Serial needs fewer wires so cabling is cheaper', 'Less interference between wires (crosstalk) with serial'] },
      { sub: '2.2', q: 'Describe how automatic repeat query (ARQ) is used to make sure data is received correctly.', marks: 5, markScheme: ['The receiver checks the received data for errors (e.g. using a checksum / parity)', 'If no error is found, the receiver sends a positive acknowledgement to the sender', 'If an error is found, a negative acknowledgement is sent / data is requested again', 'The sender starts a timer (timeout) when data is sent', 'If no acknowledgement is received before the timeout, the data is resent', 'The process repeats until the data is received correctly / a set number of attempts is reached'] },
      { sub: '2.2', q: 'Explain how a check digit is used to find errors in a product code entered at a shop till.', marks: 4, markScheme: ['The check digit is calculated from the other digits using an algorithm, and stored as part of the code', 'When the code is entered, the check digit is recalculated from the other digits', 'The recalculated check digit is compared with the one entered', 'If they do not match, an error has been made and the code must be re-entered', 'Detects errors such as an incorrect digit, transposed digits, or omitted/extra digits'] },
      { sub: '2.3', q: 'Compare symmetric and asymmetric encryption.', marks: 4, markScheme: ['Symmetric uses the same key to encrypt and decrypt', 'Symmetric key must be shared with the receiver, so it could be intercepted', 'Asymmetric uses two different keys: a public key and a private key', 'Public key is used to encrypt; matching private key is used to decrypt', 'The private key is never transmitted, so it is more secure', 'Asymmetric is slower / more processing than symmetric'] },
      { sub: '2.3', q: 'Amina wants to send a confidential file to Ben across the internet. They have never met and have no secret key in common. Explain how asymmetric encryption allows her to send the file securely.', marks: 4, markScheme: ['Ben has a matching pair of keys: a public key and a private key', 'Ben’s public key is sent to Amina / can be known by anyone', 'Amina encrypts the file (plaintext) with Ben’s public key, producing ciphertext', 'Only Ben’s private key can decrypt the ciphertext', 'The private key is never transmitted, so intercepting the public key or the ciphertext does not let a hacker read the file'] },
      { sub: '2.1', q: 'A video call app sends live video and sound between two users across the internet. (a) Identify the most suitable direction of data transmission and justify your choice. (b) Describe how packet switching is used to send the video data.', marks: 6, markScheme: ['(a) Full-duplex', '(a) Both users need to send and receive data at the same time', '(b) The data is split into packets', '(b) Each packet has a header containing the destination (and source) IP address and the packet number', '(b) Each packet is sent independently; routers choose the route for each packet, so packets may take different routes', '(b) Packets may arrive out of order and are reassembled using the packet numbers', '(b) Missing or corrupted packets can be requested again'] }
    ]
  },
  {
    id: '3', paper: 1, emoji: '🖥️',
    title: 'Hardware',
    subtitle: 'CPU, input/output devices, storage and network hardware',
    summary: 'Hardware is the physical equipment of a computer system. This topic explains how the CPU runs instructions, how common input, output and storage devices work, and the hardware that connects computers to networks.',
    subtopics: [
      {
        id: '3.1', title: 'Computer architecture',
        objectives: [
          'Describe the role of the CPU in processing instructions and data',
          'Describe the von Neumann architecture and the stored program concept',
          'Describe the purpose of the ALU, CU, registers (PC, MAR, MDR, CIR, ACC) and the address, data and control buses',
          'Describe each step of the fetch–decode–execute cycle',
          'Explain how the number of cores, the size of cache and the clock speed affect CPU performance',
          'Explain what an instruction set is',
          'Describe what an embedded system is and give examples'
        ],
        notes: [
          {
            h: 'The CPU and von Neumann architecture',
            body: 'The **central processing unit (CPU)** is the part of the computer that **processes instructions and data**. It fetches each instruction of a program, works out what it means and carries it out, which keeps the whole system running. Many modern devices contain a **microprocessor**: a CPU built on a single integrated circuit (chip).\n\nMost computers follow the **von Neumann architecture**. Its key idea is the **stored program concept**: **program instructions and the data they use are both stored together in the same main memory (RAM)**. The CPU fetches instructions one at a time from memory and executes them in sequence. Inside the CPU are the **arithmetic logic unit (ALU)**, the **control unit (CU)** and a set of **registers**, and the CPU is connected to memory by **buses**.'
          },
          {
            h: 'Components inside the CPU',
            body: 'The CPU contains a small number of components, each with a specific job. The **ALU** and **CU** do the processing and control, while the **registers** are tiny, very fast storage locations that hold the addresses, instructions and data being worked on right now. Learn the full names as well as the abbreviations, because exam questions often use either form.',
            table: { head: ['Component', 'Role'], rows: [
              ['Arithmetic logic unit (ALU)', 'Carries out calculations (e.g. addition) and logical operations (e.g. comparisons, AND/OR)'],
              ['Control unit (CU)', 'Decodes instructions and sends control signals to manage the flow of data and coordinate the other components'],
              ['Program counter (PC)', 'Holds the address of the next instruction to be fetched'],
              ['Memory address register (MAR)', 'Holds the address of the memory location currently being read from or written to'],
              ['Memory data register (MDR)', 'Holds the data or instruction just fetched from memory, or data waiting to be written to memory'],
              ['Current instruction register (CIR)', 'Holds the instruction currently being decoded and executed'],
              ['Accumulator (ACC)', 'Holds the result of calculations carried out by the ALU']
            ] }
          },
          {
            h: 'Buses',
            body: 'A **bus** is a set of parallel wires that carries signals between the CPU, memory and input/output devices.\n\n- The **address bus** carries **memory addresses** from the CPU to memory. It is **one-way (unidirectional)**: only the CPU sends addresses.\n- The **data bus** carries **data and instructions** between the CPU and memory or I/O devices. It is **two-way (bidirectional)** because data is both read and written.\n- The **control bus** carries **control signals** from the control unit, such as **read**, **write** and clock timing signals, and can also carry signals back, such as interrupts. It is **bidirectional**.\n\nThe width of the address bus decides how many memory locations can be addressed; the width of the data bus decides how many bits can be moved at once.'
          },
          {
            h: 'The fetch–decode–execute cycle',
            body: 'The CPU repeats this cycle billions of times a second for every instruction.\n\n**Fetch**\n1. The address held in the **PC** is copied to the **MAR** (sent along the address bus).\n2. The **PC is incremented** by 1 so it points to the next instruction.\n3. The **CU** sends a **read** signal along the control bus. The instruction stored at the address in the MAR is sent along the **data bus** and placed in the **MDR**.\n4. The instruction is copied from the **MDR to the CIR**.\n\n**Decode**\n5. The **CU decodes** the instruction in the CIR to work out what operation is needed and what data it uses.\n\n**Execute**\n6. The instruction is carried out. The CU sends signals to the relevant parts; if a calculation is needed the **ALU** performs it and the result is stored in the **ACC**. Then the cycle starts again.'
          },
          {
            h: 'Performance: cores, cache and clock speed',
            body: '**Clock speed** is the number of fetch–decode–execute cycles the CPU can carry out per second, measured in hertz (3.2 GHz = 3.2 billion cycles per second). A higher clock speed means more instructions per second, but also more heat; overclocking can make a system unstable.\n\n**Cores**: each core is an independent processing unit that can run its own fetch–decode–execute cycle. More cores mean more instructions can be processed **at the same time**. Doubling the cores does not double the speed, because software may not be written to use several cores, and cores spend time communicating with each other.\n\n**Cache** is very fast memory inside or close to the CPU that stores **frequently used instructions and data**. Fetching from cache is much quicker than fetching from RAM, so a larger cache usually improves performance, although the benefit levels off.'
          },
          {
            h: 'Instruction sets and embedded systems',
            body: 'An **instruction set** is the **complete list of commands (operations) that a particular CPU can understand and carry out**, such as load, add, compare and jump, each with its own binary code (opcode). Programs must be translated into machine code from that instruction set before the CPU can run them, which is why software built for one type of processor may not run on another.\n\nAn **embedded system** is a **computer system built into a larger device to perform one dedicated function**. It usually uses a microprocessor or microcontroller with its program stored in firmware, and it is often small, cheap, low-power and reliable. Examples: washing machines, microwave ovens, central heating controllers, traffic lights, car engine management and anti-lock braking systems, security alarms and smart thermostats. A general-purpose computer such as a laptop is **not** an embedded system because it can run many different programs.'
          }
        ],
        keyTerms: [
          ['CPU', 'The central processing unit: the component that fetches, decodes and executes instructions and processes data.'],
          ['Von Neumann architecture', 'A computer design in which program instructions and data are stored together in the same memory.'],
          ['ALU', 'Arithmetic logic unit: performs arithmetic calculations and logical operations.'],
          ['Control unit', 'Decodes instructions and sends control signals to coordinate the CPU and other components.'],
          ['Program counter (PC)', 'Register that holds the address of the next instruction to be fetched.'],
          ['MAR', 'Memory address register: holds the address of the memory location to be read from or written to.'],
          ['MDR', 'Memory data register: holds the data or instruction fetched from, or about to be written to, memory.'],
          ['Cache', 'Small, very fast memory in or near the CPU that stores frequently used data and instructions.'],
          ['Instruction set', 'The full list of machine code operations that a particular CPU can execute.'],
          ['Embedded system', 'A computer system within a larger device that performs one dedicated function.']
        ],
        worked: [
          {
            q: 'The PC contains 150. Describe what happens during the fetch stage.',
            steps: [
              'The value 150 is copied from the PC to the MAR via the address bus.',
              'The PC is incremented to 151, ready for the next instruction.',
              'The CU sends a read signal on the control bus.',
              'The instruction stored at memory address 150 is sent along the data bus to the MDR.',
              'The instruction is copied from the MDR into the CIR, ready to be decoded.'
            ],
            answer: 'PC (150) → MAR; PC becomes 151; instruction at 150 → MDR → CIR.'
          },
          {
            q: 'A laptop is upgraded from a 2-core to a 4-core processor with the same clock speed. Explain why it may not run twice as fast.',
            steps: [
              'Four cores can each run instructions at the same time, so in theory twice as much work can be done.',
              'But a program only benefits if it is written to split its work across several cores.',
              'Cores also need time to communicate and coordinate, which reduces the gain.'
            ],
            answer: 'Performance may improve, but not double, because software may not use all cores and coordination between cores adds overhead.'
          }
        ],
        mistakes: [
          'Saying the PC holds “the current instruction”. It holds the ADDRESS of the NEXT instruction; the CIR holds the current instruction.',
          'Mixing up the MAR (an address) and the MDR (the data/instruction at that address).',
          'Describing the address bus as two-way. Only the CPU sends addresses, so it is one-way.'
        ],
        examTips: [
          'When describing the fetch stage, name each register and bus in the correct order. Each correct step is usually worth a mark.',
          'For performance questions, explain WHY: e.g. “more cache means more data can be fetched from fast cache instead of slower RAM”.'
        ]
      },
      {
        id: '3.2', title: 'Input and output devices',
        objectives: [
          'Describe how common input devices work: barcode scanner, QR code scanner, digital camera, keyboard, microphone, optical mouse and 2D/3D scanners',
          'Describe how resistive, capacitive and infra-red touch screens work',
          'Describe how common output devices work: actuators, DLP and LCD projectors, inkjet, laser and 3D printers, LED and LCD screens, speakers',
          'Identify the type of sensor suitable for a given use',
          'Explain why a particular device is suitable for a given situation'
        ],
        notes: [
          {
            h: 'Input devices: scanners and cameras',
            body: '**Barcode scanner**: a light (often a laser or red LED) shines across the barcode. The **dark bars reflect less light** than the white spaces. A sensor detects the pattern of reflected light, which is converted into an electrical signal and then a binary number (the product code).\n\n**QR code scanner**: usually a camera captures an image of the 2D code. Software finds the three large **position squares** in the corners to orient the image, then reads the pattern of black and white squares as binary data, which can hold far more information than a barcode, such as a web address.\n\n**Digital camera**: light passes through the lens onto a **sensor made of millions of tiny light-sensitive cells** (CCD or CMOS). Each cell produces an electrical charge depending on the light’s intensity; an analogue-to-digital converter turns these into binary values for each pixel.\n\n**2D scanner**: a document lies on glass; a bright light moves across it and the **reflected light** is captured by a sensor and converted into a digital image. **3D scanner**: lasers or structured light scan the object **from many angles**, measuring distances to points on its surface to build a digital 3D model.'
          },
          {
            h: 'Input devices: keyboard, microphone and mouse',
            body: '**Keyboard**: each key sits over a grid of circuits (a key matrix). Pressing a key **completes a circuit** at a particular point. The keyboard’s processor works out which key was pressed and sends the matching **character code** (e.g. ASCII or Unicode) to the computer.\n\n**Microphone**: sound waves make a thin **diaphragm vibrate**. In a dynamic microphone, the diaphragm moves a coil within a magnetic field, producing a varying electrical current, an **analogue** signal. An **analogue-to-digital converter (ADC)** samples this signal so it can be stored as binary.\n\n**Optical mouse**: an **LED shines light** onto the surface below. A small **camera sensor takes hundreds of images every second**. A processor compares each image with the last to work out the **direction and distance** moved, and the pointer moves to match. It has no moving ball, so it does not clog with dirt, but it can struggle on glass or very shiny surfaces.'
          },
          {
            h: 'Touch screens',
            body: '**Resistive**: two flexible layers, each with a conductive coating, are separated by a tiny gap. **Pressing** the screen pushes the layers together so they touch, completing a circuit; the change in voltage tells the device where the touch was. It works with a gloved finger or stylus and is cheap, but needs pressure, is less clear and usually does not support multi-touch.\n\n**Capacitive**: a glass screen has a transparent layer that **stores an electrical charge**. A bare finger conducts electricity, so touching the screen **draws some charge away** at that point; sensors measure the change to calculate the position. It is very responsive, clear and supports **multi-touch** (e.g. pinch to zoom), but does not work with ordinary gloves.\n\n**Infra-red**: **infra-red LEDs and sensors around the edges** create an invisible grid of light beams across the screen. A finger or object **breaks the beams**, and the sensors that lose the signal give the coordinates. Works with any object, including gloves, and suits large screens, but can be triggered accidentally.'
          },
          {
            h: 'Output devices: printers and actuators',
            body: '**Inkjet printer**: a print head moves across the paper, firing **tiny droplets of liquid ink** through nozzles. Droplets are forced out either by heating the ink to form a bubble (thermal) or by a **piezoelectric crystal** that vibrates. Good for photos and small runs; cheap to buy but ink is expensive per page.\n\n**Laser printer**: a **rotating drum is given an electrical charge**. A laser beam scans the drum, **removing charge** where the page should stay blank, so the charged image of the page remains. Powdered **toner** sticks to the charged areas, is transferred to the paper, and is **fused** in place by heated rollers. Fast and economical for large volumes.\n\n**3D printer**: builds a **solid object layer by layer** (additive manufacturing) from a digital CAD design, e.g. by melting plastic filament through a heated nozzle or hardening liquid resin with light.\n\n**Actuator**: converts an electrical signal into **physical movement**. Examples: motors, valves, pumps, solenoids and pistons, used in control systems to open windows, turn on sprinklers and so on.'
          },
          {
            h: 'Output devices: screens, projectors and speakers',
            body: '**LCD screen**: each pixel contains **liquid crystals** with red, green and blue filters. The crystals do not produce light themselves; a **backlight** (now usually LEDs) shines through them, and an electric current **twists the crystals to block or allow light** through, creating the image.\n\n**LED screen**: each pixel is made of tiny **light-emitting diodes** that produce their own red, green and blue light, so no backlight is needed. Used for large outdoor displays; bright and energy efficient.\n\n**DLP projector**: light is shone onto a chip covered with **millions of microscopic mirrors**, one per pixel. Each mirror tilts towards or away from the light source thousands of times a second to make pixels light or dark; a **colour wheel** adds colour. **LCD projector**: a bright lamp’s light is split into red, green and blue, each passing through its own **LCD panel**; the three images are combined by a prism and projected through a lens.\n\n**Speaker**: a digital signal is converted to analogue by a **digital-to-analogue converter (DAC)** and amplified. The varying current flows through a **coil in a magnetic field**, making it move and **vibrate a cone**, which creates sound waves.'
          },
          {
            h: 'Sensors',
            body: 'A **sensor** is an input device that **measures a physical property** of its surroundings and sends the reading to a computer or microprocessor. Many sensors produce analogue signals that must be converted by an **analogue-to-digital converter (ADC)** before they can be processed. A sensor only takes readings; it never makes decisions. Learn what each one measures and a typical use, because exam questions often ask you to choose the right sensor for a scenario.',
            table: { head: ['Sensor', 'Measures', 'Example use'], rows: [
              ['Acoustic', 'Sound levels', 'Detecting breaking glass in a burglar alarm'],
              ['Accelerometer', 'Acceleration / tilt / movement', 'Rotating a phone screen; airbag crash detection'],
              ['Flow', 'Rate of flow of a liquid or gas', 'Monitoring water in pipes'],
              ['Gas', 'Level of a particular gas', 'Carbon monoxide alarm; CO₂ in a greenhouse'],
              ['Humidity', 'Water vapour in the air', 'Greenhouse or weather station'],
              ['Infra-red', 'Infra-red radiation (heat / movement)', 'Motion detection in alarms; automatic doors'],
              ['Level', 'Height of a liquid or material in a container', 'Fuel or water tank level'],
              ['Light', 'Light intensity', 'Automatic street lights'],
              ['Magnetic field', 'Changes in a magnetic field', 'Phone compass; detecting cars at traffic lights'],
              ['Moisture', 'Water content of a material such as soil', 'Automatic garden watering'],
              ['pH', 'Acidity / alkalinity', 'Soil or fish-tank monitoring'],
              ['Pressure', 'Force or pressure applied', 'Tyre pressure; pressure mat in an alarm'],
              ['Proximity', 'How close an object is, without contact', 'Car parking sensors'],
              ['Temperature', 'Heat / temperature', 'Central heating; oven control']
            ] }
          }
        ],
        keyTerms: [
          ['Input device', 'Hardware that sends data into a computer, e.g. a keyboard or scanner.'],
          ['Output device', 'Hardware that presents or acts on data from a computer, e.g. a printer or speaker.'],
          ['Sensor', 'An input device that measures a physical property of the environment, such as temperature or light.'],
          ['Actuator', 'An output device that converts an electrical signal into physical movement, e.g. a motor or valve.'],
          ['Analogue-to-digital converter (ADC)', 'Converts a continuous analogue signal into discrete digital (binary) values.'],
          ['Digital-to-analogue converter (DAC)', 'Converts digital data into an analogue signal, e.g. to drive a speaker.'],
          ['Capacitive touch screen', 'A touch screen that detects the position of a touch from the change in electrical charge caused by a conductive finger.'],
          ['Resistive touch screen', 'A touch screen that detects a touch when pressure pushes two conductive layers together, completing a circuit.'],
          ['Toner', 'Fine powder used by a laser printer that sticks to charged areas of the drum and is fused onto paper.']
        ],
        worked: [
          {
            q: 'A hospital wants touch screens that nurses can use while wearing medical gloves. Which type should it choose? Explain why.',
            steps: [
              'Capacitive screens need a conductive bare finger, so they will not respond through ordinary gloves → unsuitable.',
              'Resistive screens respond to pressure, so they work with gloves; infra-red screens respond to anything that breaks the beams, so they also work with gloves.',
              'Infra-red gives a clearer image and does not need pressure; resistive is cheaper.'
            ],
            answer: 'Resistive or infra-red, because both detect a gloved touch (pressure / breaking IR beams), whereas capacitive needs bare skin to change the charge.'
          },
          {
            q: 'Describe how a laser printer produces a printed page.',
            steps: [
              'The drum is given a (positive) electrical charge.',
              'A laser beam scans the drum and removes the charge from the areas that should be blank, leaving a charged image of the page.',
              'The drum rotates past the toner, which sticks only to the charged areas.',
              'The paper is given a charge and the toner is transferred from the drum to the paper.',
              'The paper passes through heated rollers (fuser), which melt the toner onto the paper.',
              'The charge is removed from the drum ready for the next page.'
            ],
            answer: 'Charge drum → laser removes charge → toner sticks to charged areas → toner transferred to paper → fused by heat.'
          }
        ],
        mistakes: [
          'Saying a sensor “controls” something. Sensors only take readings; the microprocessor makes decisions and actuators act.',
          'Saying an LCD screen produces its own light. LCDs need a backlight; LED screens produce their own light.',
          'Choosing a capacitive screen for a situation where users wear gloves.'
        ],
        examTips: [
          'For “describe how X works”, give the sequence: what happens first, what is detected/produced, and how it becomes digital data or an output.',
          'In sensor questions, name the specific sensor (e.g. “moisture sensor”, not just “a sensor”) and link it to what it measures.'
        ]
      },
      {
        id: '3.3', title: 'Data storage',
        objectives: [
          'Explain the difference between primary and secondary storage',
          'Describe the role and characteristics of RAM and ROM',
          'Describe how magnetic, optical and solid-state storage work, with examples',
          'Compare storage types in terms of speed, capacity, cost, durability and portability',
          'Describe how virtual memory is created and used',
          'Explain what cloud storage is and give its advantages and disadvantages'
        ],
        notes: [
          {
            h: 'Primary storage: RAM and ROM',
            body: '**Primary storage** is memory the **CPU can access directly**. There are two types.\n\n**RAM (random access memory)** stores the **data, programs and parts of the operating system currently in use**. It can be **read from and written to**, and it is **volatile**: its contents are lost when the power is turned off. More RAM lets more programs and data be held at once, which improves performance.\n\n**ROM (read-only memory)** is **non-volatile**, so its contents are kept without power, and it can only be **read**, not changed in normal use. It stores the **start-up instructions** (the bootstrap / firmware such as the BIOS) that the computer needs when it is switched on to check the hardware and load the operating system.',
            table: { head: ['', 'RAM', 'ROM'], rows: [['Volatile?', 'Yes, loses data without power', 'No, keeps data without power'], ['Read/write?', 'Read and write', 'Read only'], ['Stores', 'Programs and data in use', 'Start-up (boot) instructions'], ['Size', 'Usually several GiB', 'Small']] }
          },
          {
            h: 'Secondary storage: magnetic',
            body: '**Secondary storage** is **non-volatile** and stores data and programs **permanently**, until they are deleted. The CPU cannot access it directly; data is first loaded into RAM.\n\nA **magnetic hard disk drive (HDD)** contains **platters** coated in a magnetic material, spinning at high speed (e.g. 7200 revolutions per minute). A **read/write head** on a moving arm floats just above each surface. To **write**, the head **magnetises tiny areas** of the surface in one of two directions, representing 1 or 0. To **read**, the head detects the direction of magnetisation of each area.\n\nHDDs offer **large capacity at a low cost per GiB** and are durable for repeated writing, but they have **moving parts**, so they are slower to access data, use more power, make noise and can be damaged if dropped while running. Magnetic tape works on the same principle and is used for large backups.'
          },
          {
            h: 'Secondary storage: optical',
            body: '**Optical storage** includes **CDs, DVDs and Blu-ray discs**. Data is stored on a single **spiral track** running from the centre of the disc outwards.\n\nTo **write** data, a laser burns the surface to create **pits** (low areas), leaving **lands** (flat areas) in between. To **read** data, a lower-power laser is shone on the spinning disc. **Lands reflect** the light back to a sensor, while **pits scatter** it; the change in reflection is interpreted as binary 1s and 0s.\n\nBlu-ray uses a **blue-violet laser** with a shorter wavelength than the red laser of DVDs, so the pits can be smaller and packed closer, giving much higher capacity. Optical discs are cheap and portable, but they have **low capacity** compared with HDDs and SSDs, slow access speeds, and can be **scratched**. They are now mainly used for distributing films, games and music.'
          },
          {
            h: 'Secondary storage: solid state',
            body: '**Solid-state storage** includes **solid-state drives (SSDs)**, USB flash drives and SD memory cards. It uses **flash memory**, made of huge numbers of **transistors** arranged in a grid (NAND or NOR technology).\n\nEach transistor has a **control gate** and a **floating gate**. To store data, a voltage forces electrons onto the floating gate, where they become **trapped** even when the power is off. Whether electrons are trapped or not represents a 0 or a 1.\n\nBecause there are **no moving parts**, solid-state storage is **very fast to access**, silent, uses **little power**, produces little heat, is **light** and is **resistant to knocks**. This makes it ideal for laptops, phones and tablets. Drawbacks: a **higher cost per GiB** than HDDs, and each cell can only be written a limited number of times before it wears out.'
          },
          {
            h: 'Virtual memory',
            body: 'When **RAM is full**, the operating system can use part of **secondary storage (HDD or SSD) as an extension of RAM**. This area is called **virtual memory**.\n\nData and program sections **not currently needed** are moved out of RAM into virtual memory to free space. When they are needed again, they are **swapped back into RAM**, and something else is moved out. This lets the computer run more programs, or larger programs, than physical RAM alone would allow, so it does not crash or refuse to open them.\n\nHowever, secondary storage is **much slower than RAM**, so relying on virtual memory slows the computer down. If the system spends more time swapping data back and forth than doing useful work, this is called **disk thrashing**. Adding more RAM reduces the need for virtual memory.'
          },
          {
            h: 'Cloud storage',
            body: '**Cloud storage** means storing data on **remote servers owned by a third party**, accessed **over the internet**, rather than on your own device. The servers are kept in large data centres, and data is usually copied onto several servers so it is not lost if one fails.\n\n**Advantages**: files can be **accessed from any device, anywhere** with an internet connection; easy to **share and collaborate**; storage space can be increased as needed without buying hardware; the provider handles **backups, maintenance and security**.\n\n**Disadvantages**: you **need an internet connection** to access files, and access is slow on a poor connection; there are **security and privacy concerns** because data is held by someone else and could be hacked; you rely on the provider staying in business and keeping its service running; there may be **ongoing subscription costs**; and large uploads/downloads use a lot of bandwidth.'
          }
        ],
        keyTerms: [
          ['Primary storage', 'Memory that the CPU can access directly, i.e. RAM and ROM.'],
          ['Secondary storage', 'Non-volatile storage used to keep data and programs permanently, e.g. HDD, SSD or optical disc.'],
          ['Volatile', 'Describes memory that loses its contents when the power is turned off.'],
          ['RAM', 'Volatile, read/write primary memory that holds the programs and data currently in use.'],
          ['ROM', 'Non-volatile, read-only primary memory that holds the start-up instructions.'],
          ['Magnetic storage', 'Storage that records data by magnetising tiny areas of a surface in one of two directions, e.g. an HDD.'],
          ['Optical storage', 'Storage that uses a laser to read and write data as pits and lands on a disc, e.g. DVD.'],
          ['Solid-state storage', 'Storage with no moving parts that uses flash memory transistors to trap electrons, e.g. an SSD.'],
          ['Virtual memory', 'An area of secondary storage used as an extension of RAM when RAM is full.'],
          ['Cloud storage', 'Storage on remote servers, owned by a third party, accessed via the internet.']
        ],
        worked: [
          {
            q: 'A photographer wants storage for their laptop, which they carry to outdoor shoots. Recommend a type of secondary storage and justify it.',
            steps: [
              'The laptop is carried around, so the storage may be knocked or dropped: solid state has no moving parts and is more durable than an HDD.',
              'A laptop runs on battery: solid state uses less power.',
              'Photos are large files: solid state gives fast read/write access, so images open and save quickly.',
              'Drawback to mention: higher cost per GiB than an HDD.'
            ],
            answer: 'Solid-state (SSD): durable with no moving parts, low power use, fast access and light, though more expensive per GiB.'
          }
        ],
        mistakes: [
          'Saying ROM stores “the operating system”. In a typical PC, ROM stores the start-up instructions that LOAD the OS from secondary storage.',
          'Saying virtual memory is “extra RAM”. It is part of secondary storage used AS IF it were RAM, and it is much slower.',
          'Describing optical storage as magnetic, or saying SSDs have a read/write head.'
        ],
        examTips: [
          'When justifying a storage choice, link features to the scenario (portable → durable, no moving parts; huge archive → HDD low cost per GiB).',
          'For RAM vs ROM, always give volatility, read/write ability and what each stores.'
        ]
      },
      {
        id: '3.4', title: 'Network hardware',
        objectives: [
          'Describe the purpose of a network interface card (NIC)',
          'Describe what a MAC address is and its structure (manufacturer code and serial code)',
          'Describe what an IP address is and compare IPv4 and IPv6 formats',
          'Explain the difference between static and dynamic IP addresses',
          'Describe the role of a router in a network'
        ],
        notes: [
          {
            h: 'Network interface card and MAC address',
            body: 'A **network interface card (NIC)** is the hardware that allows a device to **connect to a network**, either through a cable or wirelessly. Today it is usually built into the motherboard rather than being a separate card.\n\nEvery NIC is given a unique **media access control (MAC) address** by the manufacturer when it is made. The MAC address **identifies the device** on a network. It is **48 bits** long and is usually written as **12 hexadecimal digits in six pairs**, separated by colons or hyphens.\n\nThe **first half** (first 6 hex digits) is the **manufacturer code**, identifying the company that made the NIC. The **second half** (last 6 hex digits) is the **serial code**, unique to that device. MAC addresses are normally fixed and do not change.',
            code: 'MAC address:  00 : 1A : 2B : 3C : 4D : 5E\n              \\__________/   \\__________/\n              manufacturer   serial code\n                  code'
          },
          {
            h: 'IP addresses: IPv4 and IPv6',
            body: 'An **internet protocol (IP) address** identifies a device **on a network or the internet**, so that data can be sent to the right place. Unlike a MAC address, it is assigned by the network the device connects to and can change.\n\n**IPv4** addresses are **32 bits** long, written as **four denary numbers from 0 to 255 separated by full stops**, e.g. `192.168.1.24`. This allows about 4.3 billion addresses, which is **not enough** for all the devices in the world today.\n\n**IPv6** addresses are **128 bits** long, written as **eight groups of four hexadecimal digits separated by colons**, e.g. `2001:0db8:85a3:0000:0000:8a2e:0370:7334`. This provides a vastly larger number of addresses, so every device can have its own.',
            table: { head: ['', 'IPv4', 'IPv6'], rows: [['Length', '32 bits', '128 bits'], ['Format', '4 denary numbers (0–255), separated by .', '8 groups of 4 hex digits, separated by :'], ['Example', '192.168.1.24', '2001:0db8:85a3:0000:0000:8a2e:0370:7334']] }
          },
          {
            h: 'Static and dynamic IP addresses',
            body: 'A **dynamic IP address** is **assigned automatically each time a device connects** to a network, usually by a DHCP server (often built into the router). It can be **different each time** the device connects. This makes good use of a limited pool of addresses, because addresses are reused when devices disconnect, and it needs no manual setup.\n\nA **static IP address** is **permanently assigned** to a device and **does not change**. Static addresses are used where other devices must always be able to find the device at the same address, such as a **web server**, an email server or a network printer. They are more reliable for remote access, but must be set up manually, may cost extra from an internet service provider, and because they never change they can be easier for hackers to target.'
          },
          {
            h: 'The role of a router',
            body: 'A **router** connects **networks together**, for example a home or school local area network (LAN) to the internet.\n\nWhen a **data packet** arrives, the router **reads the destination IP address** in its header. It uses a **routing table** to decide the best next step, then **forwards the packet** either to the correct device on the local network or on to the next router towards its destination on another network.\n\nA home router often has other jobs too: it **assigns dynamic IP addresses** to devices on the LAN, provides **Wi-Fi** as a wireless access point, and usually includes a **firewall**. To the outside internet, the devices on a home network share the router’s public IP address.'
          }
        ],
        keyTerms: [
          ['NIC', 'Network interface card: hardware that lets a device connect to a network.'],
          ['MAC address', 'A unique 48-bit address given to a NIC by its manufacturer, written as 12 hex digits; made of a manufacturer code and a serial code.'],
          ['IP address', 'An address used to identify a device on a network or the internet so data can be delivered to it.'],
          ['IPv4', 'A 32-bit IP address written as four denary numbers from 0 to 255 separated by full stops.'],
          ['IPv6', 'A 128-bit IP address written as eight groups of four hex digits separated by colons.'],
          ['Static IP address', 'An IP address that is permanently assigned to a device and does not change.'],
          ['Dynamic IP address', 'An IP address assigned automatically each time a device connects, which may change.'],
          ['Router', 'A device that receives packets, reads their destination IP addresses and forwards them towards their destination, connecting networks together.']
        ],
        worked: [
          {
            q: 'State whether each address is a MAC address, an IPv4 address or an IPv6 address: (a) 172.16.254.1  (b) A4:5E:60:E8:1B:7F  (c) fe80:0000:0000:0000:0202:b3ff:fe1e:8329',
            steps: [
              '(a) Four denary numbers, each 0–255, separated by full stops → IPv4.',
              '(b) Six pairs of hex digits (12 digits, 48 bits) separated by colons → MAC address.',
              '(c) Eight groups of four hex digits separated by colons (128 bits) → IPv6.'
            ],
            answer: '(a) IPv4, (b) MAC address, (c) IPv6'
          }
        ],
        mistakes: [
          'Confusing MAC and IP addresses: MAC is fixed by the manufacturer and identifies the NIC; IP is assigned by the network and can change.',
          'Writing IPv6 as denary numbers or IPv4 as hex.',
          'Saying a router “stores websites”. It forwards packets; it does not host web pages.'
        ],
        examTips: [
          'When describing a router, mention the destination IP address and forwarding packets. These are key marking points.',
          'Learn the exact sizes: MAC 48 bits, IPv4 32 bits, IPv6 128 bits.'
        ]
      }
    ],
    questions: [
      { sub: '3.1', q: 'At the start of a fetch, the PC holds 200 and memory address 200 holds the instruction `ADD 75`. Which is correct at the end of the fetch stage?', options: ['PC = 200, MAR = 201, CIR = ADD 75', 'PC = 201, MAR = 201, CIR = ADD 75', 'PC = 201, MAR = 200, CIR = 75', 'PC = 201, MAR = 200, CIR = ADD 75'], correct: 3, hint: 'The MAR holds the address being read; the PC moves on to the next one.', why: 'The PC’s address (200) is copied to the MAR, then the PC is incremented to 201; the instruction at 200 travels to the MDR and is copied into the CIR. The MAR keeps the address that was read, and the CIR holds the whole instruction, not just the number in it.' },
      { sub: '3.1', q: 'During the fetch stage the control unit sends a read signal. Along which bus does that signal travel, and where does the fetched instruction go first?', options: ['Control bus; the instruction goes along the data bus into the MDR', 'Address bus; the instruction goes along the data bus into the MAR', 'Control bus; the instruction goes along the address bus into the CIR', 'Data bus; the instruction goes along the control bus into the PC'], correct: 0, hint: 'Each bus carries one kind of thing: addresses, data or control signals.', why: 'Read and write signals travel on the control bus. The instruction then comes from memory on the data bus into the MDR, and only after that is it copied to the CIR. The address bus only carries addresses from the CPU to memory.' },
      { sub: '3.1', q: 'The instruction in the CIR means “copy the value stored at address 150 into the ACC”. What happens while it is executed?', options: ['150 goes into the MAR, and the value from address 150 comes back via the MDR', '150 goes into the PC, so the next instruction is fetched from address 150', '150 is copied into the ACC, because it is the value that has to be loaded', '150 goes into the MDR and is then sent to memory along the address bus'], correct: 0, hint: 'Which register must hold an address before memory can be read?', why: 'To read memory, the address (150) must be put in the MAR; the value stored there arrives in the MDR along the data bus and is then copied to the ACC. Putting 150 in the PC would make the program jump, and 150 is the address of the data, not the data itself.' },
      { sub: '3.1', q: 'A CPU’s address bus is widened from 16 lines to 32 lines. What is the main effect?', options: ['Twice as many bits of data can be moved between CPU and memory at once', 'Far more memory locations can be addressed: 2³² rather than 2¹⁶', 'The clock speed doubles, so twice as many instructions run each second', 'The address bus becomes two-way, so memory can send addresses back'], correct: 1, hint: 'The address bus carries memory addresses, not data.', why: 'Each extra address line doubles the number of locations, so 32 lines can address 2³² locations instead of 2¹⁶ (65 536). Moving more bits at once depends on the data bus width, and bus width changes neither the clock speed nor the direction of the address bus.' },
      { sub: '3.1', q: 'A program does one long calculation in which every step needs the result of the step before. Which upgrade is most likely to make it run faster?', options: ['A higher clock speed, so each step is completed sooner', 'More cores, so the steps can be shared out between them', 'More cores, because each added core raises the clock speed', 'More RAM, because RAM is faster to access than cache'], correct: 0, hint: 'Can these steps run at the same time?', why: 'The steps must happen one after another, so extra cores cannot work on them at the same time; a faster clock carries out more fetch–decode–execute cycles per second. Adding cores does not raise the clock speed, and cache is faster than RAM, not slower.' },
      { sub: '3.1', q: 'Which of these is NOT an embedded system?', options: ['A car’s anti-lock braking controller', 'A tablet that can install new apps', 'A washing machine’s control board', 'A traffic-light controller at a junction'], correct: 1, hint: 'Look for the device that is not limited to one job.', why: 'An embedded system performs one dedicated function inside a larger device, like the braking, washing-machine and traffic-light controllers. A tablet is a general-purpose computer because it can run many different programs.' },
      { sub: '3.1', q: 'A program compiled into machine code for a phone’s processor will not run on a desktop PC with a different type of processor. Why?', options: ['The PC’s clock speed is too high to run machine code made for a phone', 'The phone stored the program in ROM, which a desktop PC cannot read', 'Each type of CPU has its own instruction set, so the opcodes differ', 'The desktop CPU has more cores, so it cannot run single-core code'], correct: 2, hint: 'What list of commands does each CPU understand?', why: 'Machine code is made of opcodes from one CPU’s instruction set, and a different type of processor understands a different set of operations. Clock speed and the number of cores affect performance, not which instructions a CPU understands.' },
      { sub: '3.1', q: 'Which statement describes the stored program concept of the von Neumann architecture?', options: ['Instructions are held in ROM and data in RAM, so the two never mix', 'Each program is held in the CPU’s registers until it has finished', 'Programs run directly from secondary storage without being loaded', 'Instructions and data share main memory and are fetched as needed'], correct: 3, hint: 'Where are both the program and its data kept?', why: 'In the von Neumann architecture, program instructions and the data they use are stored together in the same main memory, and the CPU fetches the instructions one at a time. Registers are far too small to hold a whole program, and the CPU cannot access secondary storage directly.' },
      { sub: '3.2', q: 'A classroom has a very large touch screen that teachers use with a finger, a gloved hand or a plastic pointer. Which technology is most suitable?', options: ['Capacitive, as a plastic pointer conducts charge', 'Resistive, as it is best for multi-touch on big screens', 'Infra-red, as it senses the heat from a user’s hand', 'Infra-red, as any object breaks the grid of beams'], correct: 3, hint: 'Which type does not care what the touching object is made of?', why: 'Infra-red LEDs and sensors around the edges form a grid of invisible beams, and any object that breaks them is detected, which suits large screens. Plastic does not conduct, resistive screens usually lack multi-touch, and an infra-red screen detects broken beams, not body heat.' },
      { sub: '3.2', q: 'Which sequence correctly describes how a laser printer prints a page?', options: ['Drum charged; laser removes charge from blank areas; toner sticks; heat fuses it', 'Drum charged; laser removes charge from text areas; toner sticks there; heat fuses it', 'Paper charged; ink droplets fired at it; laser dries the ink; rollers press it', 'Drum charged; laser burns pits into it; toner fills the pits; heat fuses it'], correct: 0, hint: 'Toner sticks to the areas that are still charged.', why: 'The laser removes charge where the page should stay blank, so toner only sticks to the charged parts of the drum that form the image; it is then transferred to the paper and fused by heated rollers. Removing charge from the text would put toner on the background, ink droplets describe an inkjet, and pits belong to optical discs.' },
      { sub: '3.2', q: 'A phone switches its display from portrait to landscape when it is turned on its side. Which sensor makes this possible?', options: ['Magnetic field, which gives the direction for maps', 'Proximity, which turns the screen off near an ear', 'Accelerometer, which detects tilt and movement', 'Light, which adjusts brightness to the room'], correct: 2, hint: 'Which sensor measures movement and tilt?', why: 'An accelerometer measures acceleration and tilt, so it can tell which way up the phone is held. Phones also have magnetic field, proximity and light sensors, but they do the other jobs listed, not screen rotation.' },
      { sub: '3.2', q: 'In a central heating system, a temperature sensor, a microprocessor and an actuator work together. Which statement is correct?', options: ['The sensor switches the heater on itself when the room becomes too cold', 'The sensor only measures; the microprocessor decides and signals the actuator', 'The actuator measures the temperature and the sensor turns the heater on', 'The ADC decides whether heat is needed, then sends the reading onwards'], correct: 1, hint: 'Which part makes the decision?', why: 'A sensor only takes readings and never makes decisions. The microprocessor compares each reading (after the ADC converts it) with the set value and signals the actuator to switch the heating on or off. The actuator acts; it does not measure.' },
      { sub: '3.2', q: 'Which statement about projectors is correct?', options: ['In an LCD projector, each pixel is a tiny mirror that tilts thousands of times a second', 'In a DLP projector, light is split into red, green and blue and passed through three LCDs', 'In an LCD projector, each pixel is an LED that gives out its own coloured light', 'In a DLP projector, each pixel is a tiny mirror that tilts towards or away from the light'], correct: 3, hint: 'DLP is the one with moving parts on its chip.', why: 'A DLP chip has millions of micro-mirrors, one per pixel, that tilt to make each pixel light or dark, with a colour wheel adding colour. Splitting light through three LCD panels describes an LCD projector, and pixels that make their own light describe an LED screen.' },
      { sub: '3.2', q: 'Why does an LCD screen need a backlight, while an LED screen does not?', options: ['Liquid crystals give out only red light, so the backlight adds the others', 'LED screens use a spinning colour wheel in place of a backlight', 'Liquid crystals give out no light; they only twist to block or pass light', 'The backlight charges up the crystals so that they can glow brightly'], correct: 2, hint: 'Which one produces its own light?', why: 'Liquid crystals produce no light of their own; an electric current twists them to let the backlight through or block it. In an LED screen each pixel’s LEDs produce their own red, green and blue light. A colour wheel is found in DLP projectors.' },
      { sub: '3.2', q: 'Which statement about how sound from a microphone is stored by a computer is correct?', options: ['The diaphragm makes a digital signal directly, which a DAC then converts to binary', 'A vibrating diaphragm makes an analogue signal, which an ADC samples into binary', 'A DAC samples the sound wave, turning each sample into binary before storage', 'The microphone measures the sound once per second and stores each value as ASCII'], correct: 1, hint: 'Which converter changes analogue into digital?', why: 'Sound makes the diaphragm vibrate, producing a varying analogue electrical signal, and an analogue-to-digital converter samples it into binary. A DAC works the other way round (digital to analogue, e.g. for a speaker), and sound is sampled thousands of times per second.' },
      { sub: '3.3', q: 'Why are a computer’s start-up instructions stored in ROM rather than in RAM?', options: ['ROM is faster than RAM, so the computer starts up more quickly', 'RAM is read-only, so it is unable to hold any program instructions', 'ROM is non-volatile, so they are there as soon as the power is on', 'ROM is secondary storage, so it can hold far more data than RAM'], correct: 2, hint: 'What is in RAM the moment the power comes on?', why: 'RAM is volatile and is empty when the computer is switched on, so the bootstrap must be held in non-volatile ROM. ROM is not chosen for speed, RAM is read/write rather than read-only, and ROM is primary storage, usually much smaller than RAM.' },
      { sub: '3.3', q: 'A film studio needs to keep 500 TiB of finished footage that will rarely be opened again. Which type of storage is most suitable?', options: ['Solid state, as it has the lowest cost per GiB of any type', 'Magnetic, as it gives huge capacity at a low cost per GiB', 'Optical, as Blu-ray discs hold more than any hard disk', 'RAM, as it is the fastest storage the computer can access'], correct: 1, hint: 'Speed hardly matters here. What does?', why: 'For huge amounts of rarely used data, a low cost per GiB matters most, which is the strength of magnetic storage (hard disks or tape). Solid state costs more per GiB, a Blu-ray disc holds far less than a hard disk, and RAM is volatile, so it cannot archive anything.' },
      { sub: '3.3', q: 'Why can a Blu-ray disc store much more data than a DVD of the same size?', options: ['Its red laser has a longer wavelength, so it reads deeper into the disc', 'It stores data by magnetising the surface as well as by burning pits', 'Its blue-violet laser has a shorter wavelength, so pits can be smaller', 'It spins much faster, so more pits pass under the laser each second'], correct: 2, hint: 'Think about the colour, and so the wavelength, of the laser.', why: 'The blue-violet laser has a shorter wavelength than a DVD’s red laser, so smaller pits can be packed closer together on the spiral track. Spinning faster would speed up reading, not increase capacity, and optical discs do not use magnetism.' },
      { sub: '3.3', q: 'How does a solid-state drive keep its data when the power is switched off?', options: ['Tiny areas of a platter are magnetised in one of two directions', 'A laser burns pits that stay on the surface without power', 'A small battery keeps the memory chips powered at all times', 'Electrons are trapped on the floating gate of each transistor'], correct: 3, hint: 'Flash memory uses transistors with two gates.', why: 'In flash memory a voltage forces electrons onto the floating gate, where they stay trapped without power; trapped or not trapped represents 0 or 1. Magnetised areas describe a hard disk and burnt pits describe optical discs; SSDs need no battery to keep data.' },
      { sub: '3.3', q: 'A computer has 8 GiB of RAM, but the programs open at once need 11 GiB. Which statement is correct?', options: ['Up to 3 GiB is swapped out to virtual memory, slowing the computer', 'The extra 3 GiB is kept in cache, which makes the programs run faster', 'The programs cannot open, as they need more than the installed RAM', 'The operating system moves 3 GiB into ROM until RAM has free space'], correct: 0, hint: 'What does the operating system use when RAM runs out?', why: 'When RAM is full, the operating system moves sections not currently needed into virtual memory on the HDD or SSD and swaps them back when needed, so the programs still run, but more slowly. Cache is tiny, and ROM cannot be written to in normal use.' },
      { sub: '3.3', q: 'A school is thinking about keeping all coursework in cloud storage. Which is a genuine disadvantage?', options: ['Files can only be opened on the device that first uploaded them', 'The school would have to buy and maintain the servers itself', 'Every file is lost for good if one of the provider’s servers fails', 'Students cannot reach their files without an internet connection'], correct: 3, hint: 'Where are the files actually kept, and how are they reached?', why: 'Cloud storage is reached over the internet, so no connection means no access. In fact files can be opened from any device, the provider owns and maintains the servers, and data is usually copied onto several servers, so one failure does not lose it.' },
      { sub: '3.4', q: 'A NIC has the MAC address `3C:22:FB:9A:04:7E`. Which part is the manufacturer code, and how many bits does it use?', options: ['3C:22:FB, using 6 bits', '3C:22:FB, using 24 bits', '9A:04:7E, using 24 bits', '3C:22, using 16 bits'], correct: 1, hint: 'The 48-bit address is split into two equal halves.', why: 'The first half (6 hex digits) is the manufacturer code and the second half is the serial code. Each hex digit is 4 bits, so 6 × 4 = 24 bits, half of the 48-bit address. 6 bits counts one bit per hex digit.' },
      { sub: '3.4', q: 'Which of these is a valid IP address?', options: ['2001:0db8:0000:0042:0000:8a2e:0370:733g', '172.16.300.4', 'fe80:0000:0000:0000:0202:b3ff:fe1e:8329', '10.0.0.256'], correct: 2, hint: 'Check every character and every number against the rules for IPv4 and IPv6.', why: 'The fe80 address has 8 groups of 4 hexadecimal digits, so it is a valid IPv6 address. The other IPv6 address contains “g”, which is not a hex digit, and each of the four numbers in an IPv4 address must be 0 to 255, so 300 and 256 make the last two invalid.' },
      { sub: '3.4', q: 'Which device on a network most needs a static IP address?', options: ['A web server that customers must always find at the same address', 'A visitor’s phone that joins the guest Wi-Fi for an afternoon', 'A student’s laptop that is used in different classrooms each day', 'A games console that is switched off for most of the week'], correct: 0, hint: 'Which device do others need to find at a fixed address?', why: 'Other devices must always be able to reach a web server at the same address, so it needs a static IP address. The phone, laptop and console can be given dynamic addresses each time they connect, which reuses the limited pool of addresses.' },
      { sub: '3.4', q: 'A school PC requests a web page from a server in another country. What does the school’s router read to forward each packet?', options: ['The server’s MAC address, which it looks up in a worldwide list of all devices', 'The destination IP address in the header, checked against its routing table', 'The data in the payload, so it can work out which website it belongs to', 'The source IP address, so it can send the packet back the way it came'], correct: 1, hint: 'Which address in the header tells it where the packet is going?', why: 'A router reads the destination IP address in each packet’s header and uses its routing table to choose the next step. MAC addresses are not used to find a route across the internet, and the router has no need to read the payload.' },
      { sub: '3.4', q: 'A desktop computer’s NIC fails and is replaced with a new one. What happens to the computer’s MAC address?', options: ['It changes, because the MAC address belongs to the NIC, not the computer', 'It stays the same, because the MAC address is stored in the operating system', 'It stays the same, because the router gives the old MAC address back to it', 'It changes to match the computer’s IP address on the network'], correct: 0, hint: 'Who gives out MAC addresses, and to what?', why: 'Each NIC is given its own MAC address by its manufacturer, so a new NIC brings a new MAC address. MAC addresses are not set by the operating system or the router; it is IP addresses that are given out by the network.' },
    ],
    written: [
      { sub: '3.1', q: 'Describe the stages of the fetch–decode–execute cycle.', marks: 6, markScheme: ['Address of next instruction is copied from the PC to the MAR', 'Using the address bus', 'PC is incremented', 'Instruction at the address in the MAR is fetched from memory into the MDR', 'Using the data bus (with a read signal on the control bus)', 'Instruction is copied from the MDR to the CIR', 'Control unit decodes the instruction (in the CIR)', 'Instruction is executed / ALU carries out any calculation and result may be stored in the ACC'] },
      { sub: '3.1', q: 'Explain what is meant by an embedded system. Give two examples.', marks: 4, markScheme: ['A computer system built into a larger device / mechanical or electrical system', 'Performs a dedicated / single / specific function', 'Uses a microprocessor or microcontroller, with program usually in firmware', 'Example 1, e.g. washing machine / microwave / traffic lights', 'Example 2, e.g. central heating controller / car engine management / security alarm'] },
      { sub: '3.2', q: 'Describe how a capacitive touch screen detects where a user has touched it.', marks: 3, markScheme: ['Screen has a (transparent) layer that stores / holds an electrical charge', 'When a finger touches the screen, some charge is drawn / transferred to the finger (finger is conductive)', 'Sensors (e.g. at the corners) detect the change in charge', 'The position of the touch is calculated from these measurements'] },
      { sub: '3.2', q: 'A smart greenhouse uses sensors. Identify three suitable sensors and state what each would be used for.', marks: 3, markScheme: ['Temperature sensor – to check the greenhouse is warm enough / control heater or windows', 'Moisture sensor – to check soil moisture / control watering', 'Light sensor – to control artificial lighting / blinds', 'Humidity sensor – to monitor water vapour in the air / control misting or ventilation', 'Gas sensor – to monitor carbon dioxide level', 'pH sensor – to check soil acidity'] },
      { sub: '3.3', q: 'Explain how virtual memory is used when a computer runs out of RAM, and give one drawback.', marks: 4, markScheme: ['When RAM is full, part of secondary storage is used as an extension of RAM', 'Data / pages not currently needed are moved from RAM into virtual memory', 'They are swapped back into RAM when needed', 'Lets more / larger programs run without crashing', 'Drawback: secondary storage is slower than RAM, so performance decreases / disk thrashing may occur'] },
      { sub: '3.4', q: 'Explain the differences between a MAC address and an IP address.', marks: 4, markScheme: ['MAC address is assigned by the manufacturer / to the NIC', 'MAC address is normally fixed / does not change', 'MAC address is 48 bits, written in hexadecimal', 'IP address is assigned by the network / router / ISP', 'IP address can change (dynamic) or be fixed (static)', 'IP address is 32 bits (IPv4) / 128 bits (IPv6)', 'IP address is used to route data across networks / the internet'] },
      { sub: '3.3', q: 'A video editing company stores large video projects that are opened and saved many times a day. Compare magnetic hard disk drives (HDD) and solid-state drives (SSD) for this purpose, and recommend which to use.', marks: 4, markScheme: ['SSD has faster access / read-write speeds, so large files open and save more quickly', 'SSD has no moving parts, so it is more durable / less likely to be damaged if knocked', 'HDD is cheaper per GiB, so more capacity can be bought for the same money', 'HDD uses spinning platters and a moving read-write head, which slows access', 'SSD uses less power and produces less heat', 'SSD flash memory has a limited number of write cycles, which matters with very frequent saving', 'Justified recommendation, e.g. SSD for current projects because of speed, HDD for archiving because of cost'] },
      { sub: '3.4', q: 'Explain the role of a router in a home network, and describe the difference between a static and a dynamic IP address.', marks: 4, markScheme: ['A router receives data packets and reads the destination IP address', 'It forwards each packet towards its destination / to the correct device or network', 'It connects the home local network to the internet', 'It can assign IP addresses to devices on the network', 'A static IP address does not change / is set manually; useful for servers that must always be found at the same address', 'A dynamic IP address is assigned each time a device connects, so it can change'] }
    ]
  },
  {
    id: '4', paper: 1, emoji: '💾',
    title: 'Software',
    subtitle: 'Operating systems, interrupts, languages, translators and IDEs',
    summary: 'Software is the set of programs that make the hardware useful. This topic covers the jobs of the operating system, how interrupts let the CPU respond to events, and how programs written by people are translated into instructions the CPU can run.',
    subtopics: [
      {
        id: '4.1', title: 'Types of software and interrupts',
        objectives: [
          'Describe the difference between system software and application software, with examples of each',
          'Describe the functions of an operating system',
          'Explain how hardware, firmware, the operating system and applications work together',
          'Describe what an interrupt is and give examples of hardware and software interrupts',
          'Describe how an interrupt is handled using an interrupt service routine (ISR)'
        ],
        notes: [
          {
            h: 'System software and application software',
            body: '**System software** runs and manages the computer itself and provides the platform that other programs run on. It includes the **operating system** and **utility programs** such as anti-virus software, backup tools, disk defragmenters and file-compression tools.\n\n**Application software** lets the user carry out a **specific task**. Examples include word processors, spreadsheets, web browsers, photo editors, games and video-calling apps.\n\nA simple test: if the software exists to help the user get **their** job done (writing an essay, editing a video), it is application software. If it exists to keep **the computer** running, secure and organised, it is system software.'
          },
          {
            h: 'Functions of an operating system',
            body: 'The **operating system (OS)** manages the hardware and software of a computer. Its main functions are:\n\n- **Managing files**: creating, naming, saving, copying, moving and deleting files and folders.\n- **Handling interrupts**: responding to signals from hardware and software.\n- **Providing an interface**: e.g. a graphical user interface (GUI) or command-line interface so the user can interact with the computer.\n- **Managing peripherals and drivers**: communicating with input, output and storage devices using device drivers.\n- **Managing memory**: allocating RAM to programs and moving data between RAM and virtual memory.\n- **Managing multitasking**: sharing CPU time between several programs so they appear to run at once.\n- **Providing a platform for running applications**.\n- **Providing system security**: e.g. firewalls, controlling access.\n- **Managing user accounts**: separate log-ins, settings and permissions for each user.'
          },
          {
            h: 'Hardware, firmware, OS and applications',
            body: 'Software sits in **layers** on top of the hardware, and each layer relies on the one below it.\n\n- **Hardware**: the physical components (CPU, memory, storage, devices).\n- **Firmware**: software stored permanently in ROM or flash memory on the hardware. It includes the **bootloader**, which runs when the computer is switched on, checks the hardware and **loads the operating system** into RAM.\n- **Operating system**: once loaded, it manages the hardware and provides services that applications can use.\n- **Applications**: run **on top of the OS**. They do not talk to the hardware directly; they ask the OS to do things like save a file or print.\n\nThis layering means an application does not need to know the details of every type of printer or disk. The OS and drivers handle that.',
            code: '+-------------------------+\n|  Application software   |\n+-------------------------+\n|    Operating system     |\n+-------------------------+\n|  Firmware (bootloader)  |\n+-------------------------+\n|        Hardware         |\n+-------------------------+'
          },
          {
            h: 'What is an interrupt?',
            body: 'An **interrupt** is a **signal sent to the processor** by a device or program to show that it **needs attention**. Interrupts let the computer respond quickly to events without constantly checking every device.\n\n**Hardware interrupts** come from hardware devices, for example:\n- a key being pressed or the mouse being moved;\n- a printer running out of paper or ink;\n- a device being plugged in or a data transfer finishing.\n\n**Software interrupts** come from programs, for example:\n- an attempt to **divide by zero**;\n- **two processes trying to access the same memory location**;\n- a program requesting an OS service, or a program error.\n\nInterrupts are also what allow multitasking: a timer interrupt tells the OS it is time to give another program a turn on the CPU.'
          },
          {
            h: 'How an interrupt is handled',
            body: 'Each type of interrupt has its own **interrupt service routine (ISR)**: a small program that deals with that event.\n\n1. An interrupt signal is sent to the processor and stored in an **interrupt register**.\n2. At the **end of each fetch–decode–execute cycle**, the processor checks for interrupts.\n3. Interrupts have **priorities**. If the interrupt has a **higher priority** than the current task, the current task is **paused**.\n4. The **current state** of the task (the contents of the registers, including the PC) is **saved**, often on a stack.\n5. The correct **ISR is identified and run** to deal with the interrupt.\n6. When the ISR finishes, the processor checks for further interrupts.\n7. The saved state is **restored** and the original task **continues** from where it stopped.\n\nIf the interrupt has a lower priority than the current task, it waits until the CPU is free.'
          }
        ],
        keyTerms: [
          ['System software', 'Software that manages and runs the computer and provides a platform for other software, e.g. the operating system and utilities.'],
          ['Application software', 'Software that lets a user carry out a specific task, e.g. a word processor or web browser.'],
          ['Operating system', 'System software that manages hardware and software resources and provides an interface for the user.'],
          ['Utility software', 'System software that carries out a maintenance task, such as anti-virus, backup or compression.'],
          ['Firmware', 'Software stored permanently in ROM or flash memory on a hardware device, e.g. the bootloader.'],
          ['Device driver', 'Software that lets the operating system communicate with a particular hardware device.'],
          ['Interrupt', 'A signal sent to the processor from hardware or software to say that it needs attention.'],
          ['Interrupt service routine (ISR)', 'A short program that is run to deal with a specific interrupt.'],
          ['Multitasking', 'Running several programs at the same time by sharing processor time between them.']
        ],
        worked: [
          {
            q: 'A student is typing an essay when the printer runs out of paper. Describe how the interrupt is handled.',
            steps: [
              'The printer sends a hardware interrupt signal to the processor.',
              'At the end of the current fetch–decode–execute cycle, the processor checks for interrupts and finds it.',
              'The interrupt’s priority is compared with the current task; it is higher, so the current task is paused.',
              'The contents of the registers for the current task are saved.',
              'The ISR for “printer out of paper” runs, e.g. showing a message asking the user to add paper.',
              'The saved register contents are restored and the processor carries on with the essay task.'
            ],
            answer: 'Interrupt sent → checked at end of FDE cycle → priority compared → state saved → ISR runs → state restored and task resumes.'
          }
        ],
        mistakes: [
          'Calling a web browser system software. It is application software, used by the user for a task.',
          'Forgetting to say that the current state/register contents are SAVED before the ISR runs, and RESTORED afterwards.',
          'Listing “running programs” as a vague OS function instead of specific ones such as memory management or multitasking.'
        ],
        examTips: [
          'When asked for OS functions, give distinct functions (e.g. “managing memory”, “handling interrupts”), not several examples of the same one.',
          'For interrupt handling, include priorities, saving state, running the ISR, and restoring state. Each is usually a mark.'
        ]
      },
      {
        id: '4.2', title: 'Types of programming language, translators and IDEs',
        objectives: [
          'Explain what is meant by a high-level language and a low-level language, with advantages and disadvantages of each',
          'Describe assembly language and the role of an assembler',
          'Describe how a compiler and an interpreter translate high-level code',
          'Compare compilers and interpreters and explain when each is most suitable',
          'Describe the common features of an IDE: code editor, run-time environment, translators, error diagnostics, auto-completion, auto-correction and prettyprint'
        ],
        notes: [
          {
            h: 'High-level and low-level languages',
            body: 'A **high-level language** (such as Python or Java) uses English-like keywords and mathematical notation.\n\n**Advantages**: easier to read, write, understand and **debug**; quicker to write programs; **portable**, meaning programs can run on different types of computer (machine independent); one statement can do the work of many machine code instructions. **Disadvantages**: must be translated before it can run; the programmer cannot directly control the hardware; the translated code may be less efficient.\n\nA **low-level language** is close to the hardware. It includes **machine code** (pure binary) and **assembly language**.\n\n**Advantages**: gives **direct control of the hardware** (e.g. specific registers and memory locations); programs can be very **fast and use little memory**, useful for device drivers and embedded systems. **Disadvantages**: hard to read, write and debug; **machine-specific**, so it only works on one type of processor; takes much longer to write.'
          },
          {
            h: 'Assembly language and assemblers',
            body: '**Assembly language** is a low-level language that uses short codes called **mnemonics** instead of binary, for example `LDA` (load into the accumulator), `ADD` and `STO` (store). Each assembly instruction usually matches **one machine code instruction**, so the programmer still works at the level of the CPU’s instruction set.\n\nThe CPU cannot run assembly language directly. A translator called an **assembler** converts assembly language into **machine code**.\n\nProgrammers use assembly language when they need precise control of the hardware, or very fast, compact code, for example in device drivers or embedded systems with little memory.',
            code: 'LDA 20   ; load value at address 20 into the accumulator\nADD 21   ; add value at address 21 to the accumulator\nSTO 22   ; store the result at address 22'
          },
          {
            h: 'Compilers',
            body: 'A **compiler** translates **the whole high-level program at once** into machine code, before the program is run. The output is an **executable file** (object code).\n\n**Advantages**: once compiled, the program **runs quickly** because no translation is needed each time; the executable can be **run without the compiler or the source code**, so it can be distributed to users easily; the original source code stays hidden, which protects the programmer’s work.\n\n**Disadvantages**: if there are errors, the compiler produces an **error report for the whole program after translation**, which can make it harder to find and fix problems while developing; the program must be **recompiled after every change**; the executable is often only suitable for one type of processor/OS.'
          },
          {
            h: 'Interpreters',
            body: 'An **interpreter** translates and **executes the program one line (statement) at a time**. It does not produce an executable file.\n\n**Advantages**: when an error is found, the interpreter **stops at that line** and reports it, so it is easy to see exactly where the problem is. This is ideal **during development and debugging**. Parts of the program can be tested without the whole program being finished, and changes can be run straight away.\n\n**Disadvantages**: the program is translated **every time it runs**, so it **runs more slowly**; the user needs the **interpreter installed** to run it; the **source code must be given out**, so others can see and copy it.\n\nIn practice, programmers often use an interpreter while writing and testing, then a compiler to produce the final version for users.',
            table: { head: ['', 'Compiler', 'Interpreter'], rows: [['Translates', 'Whole program at once', 'One line at a time'], ['Output', 'Executable file', 'No executable file'], ['Errors', 'Error report after translating the whole program', 'Stops at the first error found'], ['Speed of running', 'Fast', 'Slower'], ['Best for', 'Distributing the final program', 'Developing and debugging']] }
          },
          {
            h: 'Integrated development environments (IDEs)',
            body: 'An **IDE** is a single piece of software that provides the tools needed to write, test and debug programs. Common features:\n\n- **Code editor**: where the program is typed and edited.\n- **Run-time environment**: lets the program be run (executed) and tested inside the IDE, often showing its output in a console.\n- **Translators**: a built-in compiler and/or interpreter.\n- **Error diagnostics**: highlights errors, shows where they are (e.g. line numbers) and explains them; debugging tools such as breakpoints and stepping through code.\n- **Auto-completion**: suggests the rest of a keyword or variable name as you type, saving time and reducing typing errors.\n- **Auto-correction**: automatically fixes common mistakes, such as misspelt keywords.\n- **Prettyprint**: colour-codes keywords, strings and comments and indents code automatically, making it easier to read and spot errors.'
          }
        ],
        keyTerms: [
          ['High-level language', 'A programming language using English-like statements that is portable and must be translated before it runs.'],
          ['Low-level language', 'A language close to machine code, such as assembly language, which gives direct control over hardware.'],
          ['Machine code', 'Binary instructions that the CPU can execute directly.'],
          ['Assembly language', 'A low-level language that uses mnemonics to represent machine code instructions.'],
          ['Assembler', 'A translator that converts assembly language into machine code.'],
          ['Compiler', 'A translator that converts a whole high-level program into machine code at once, producing an executable file.'],
          ['Interpreter', 'A translator that translates and executes a high-level program one line at a time, stopping at the first error.'],
          ['IDE', 'Integrated development environment: software that provides tools for writing, translating, running and debugging programs.'],
          ['Prettyprint', 'An IDE feature that colour-codes and indents code to make it easier to read.']
        ],
        worked: [
          {
            q: 'A games company is finishing a new game to sell online. During development it used an interpreter; for release it will use a compiler. Explain both choices.',
            steps: [
              'During development the code changes often and contains bugs.',
              'An interpreter stops at the first error and shows the line, so errors can be found and fixed quickly; code can be tested as it is written.',
              'For release, players need the game to run fast: compiled code runs faster because it does not need translating each time.',
              'A compiled executable can be run without the source code or a translator, so players do not need extra software, and the company’s source code stays hidden.'
            ],
            answer: 'Interpreter for easier debugging during development; compiler for a fast, standalone executable that protects the source code.'
          }
        ],
        mistakes: [
          'Saying an interpreter “produces an executable file”. Only a compiler does; an interpreter translates each time the program runs.',
          'Saying high-level languages “run faster”. They are easier to write; well-written low-level code is usually faster and smaller.',
          'Confusing an assembler (assembly → machine code) with a compiler (high-level → machine code).'
        ],
        examTips: [
          'When comparing compilers and interpreters, write matching pairs: “A compiler…, whereas an interpreter…”. Each comparison point usually earns a mark.',
          'For IDE features, say what the feature is AND how it helps the programmer.'
        ]
      }
    ],
    questions: [
      { sub: '4.1', q: 'A student classifies four programs. Which classification and reason is correct?', options: ['Web browser: system software, as it needs the network to do its job', 'Device driver: application software, as the user installs it for a device', 'Disk defragmenter: system software, as it maintains the computer’s storage', 'Anti-virus: application software, as the user can choose when to run a scan'], correct: 2, hint: 'Ask whether the program helps the user do their own task, or keeps the computer itself running.', why: 'A defragmenter is a utility, and utilities are system software because they maintain the computer. Drivers and anti-virus are also system software (who installs or runs them does not matter), and a browser is application software even though it uses the network.' },
      { sub: '4.1', q: 'A user clicks Save in a word processor. The word processor does not write to the SSD itself. Which statement best describes how the file is saved?', options: ['The word processor asks the OS, which uses the storage driver to write it', 'The word processor sends the data straight to the SSD through firmware', 'The bootloader writes the file, as it controls storage after start-up', 'The SSD asks the word processor for the data at the end of each cycle'], correct: 0, hint: 'Think about the layers: which layer do applications talk to?', why: 'Applications run on top of the OS and ask it for services; the OS uses a device driver to talk to the storage hardware. Applications never bypass the OS to reach firmware, and the bootloader’s job ends once the OS is loaded.' },
      { sub: '4.1', q: 'When a laptop is switched on, its RAM holds nothing useful. Which sequence happens first?', options: ['The OS in ROM runs, checks the hardware, then loads the bootloader into RAM', 'The bootloader in RAM runs, checks the hardware, then copies the OS to ROM', 'The OS loads itself into RAM from storage, then runs the bootloader in ROM', 'The bootloader in ROM runs, checks the hardware, then loads the OS into RAM'], correct: 3, hint: 'Only one kind of memory still holds a program when the power has been off.', why: 'The bootloader is firmware stored permanently in ROM/flash, so it can run at power-on; it checks the hardware and loads the OS from storage into RAM. The OS cannot load itself before something has started it, and nothing is copied into ROM.' },
      { sub: '4.1', q: 'Which pair correctly classifies both interrupts?', options: ['Divide by zero: hardware; printer out of paper: software', 'Memory clash between processes: software; paper out: hardware', 'Key pressed: software; memory clash between processes: hardware', 'Mouse moved: hardware; divide by zero: also a hardware interrupt'], correct: 1, hint: 'Ask where each signal comes from: a physical device, or a running program.', why: 'A memory clash between processes is caused by programs, so it is a software interrupt, while a printer running out of paper is signalled by a device, so it is a hardware interrupt. Divide by zero is always a software interrupt, which rules out the other pairs.' },
      { sub: '4.1', q: 'A key is pressed while the CPU is part-way through executing an instruction. When could the keyboard’s ISR start?', options: ['Immediately, abandoning the instruction half-way through', 'After this cycle ends, if its priority is higher than the task', 'Only once the whole of the current program has finished running', 'At the next fetch stage, whatever its priority happens to be'], correct: 1, hint: 'The processor only looks for interrupts at one point in the fetch–decode–execute cycle.', why: 'Interrupts are checked at the end of each fetch–decode–execute cycle, and the task is only paused if the interrupt has a higher priority. Instructions are not abandoned mid-execute, and a lower-priority interrupt waits rather than running “whatever its priority”.' },
      { sub: '4.1', q: 'Before an ISR runs, the contents of the registers are saved. What would go wrong if the program counter (PC) were NOT saved?', options: ['The ISR could not be found, as its address is kept in the old PC value', 'The interrupt register would be cleared before the ISR could start', 'The ISR would run at a lower priority than the task it interrupted', 'The task could not resume at the instruction it was due to run next'], correct: 3, hint: 'What does the PC hold for the paused task?', why: 'The PC holds the address of the next instruction of the paused task, so without it the task could not continue from where it stopped. The ISR is identified from the type of interrupt, not from the task’s PC, and priorities are not affected by saving registers.' },
      { sub: '4.1', q: 'Music streams while a student types an essay and a download runs in the background. Which OS function makes all three appear to run at once, and how?', options: ['Multitasking: the CPU’s time is shared between the programs in turn', 'Memory management: each program is given its own processor to use', 'Interrupt handling: each program runs permanently inside its own ISR', 'Peripheral management: each driver runs one program in parallel'], correct: 0, hint: 'They only appear to run at the same time.', why: 'Multitasking shares CPU time between programs (a timer interrupt tells the OS to switch), so they appear simultaneous. Memory management allocates RAM, not processors, and ISRs are short routines that deal with a single event, not whole programs.' },
      { sub: '4.1', q: 'A student lists four tasks as operating system functions. Which one is NOT a function of the OS?', options: ['Allocating RAM and moving data to virtual memory', 'Using a driver to communicate with a printer', 'Converting a Python program into machine code', 'Checking a user’s log-in and their permissions'], correct: 2, hint: 'Which task is done by a separate kind of program covered in 4.2?', why: 'Translating high-level code is done by a compiler or interpreter, not the OS. Memory management, managing peripherals through drivers and managing user accounts/security are all OS functions.' },
      { sub: '4.1', q: 'A low-priority print job is running when interrupt A (high priority) arrives. While A’s ISR is running, interrupt B (medium priority, still higher than the print job) arrives. What happens?', options: ['A’s ISR is paused so B’s ISR can run, then A’s ISR finishes', 'The print job resumes, then B’s ISR runs once the job has ended', 'B is discarded, because the CPU was busy when it was received', 'A’s ISR finishes, then B’s ISR runs, then the print job resumes'], correct: 3, hint: 'B has a lower priority than A but a higher priority than the print job.', why: 'B cannot interrupt the higher-priority A, so it waits; when A’s ISR finishes the processor checks for further interrupts, runs B because it outranks the print job, then restores the print job. Interrupts are not discarded, and B does not wait for the lower-priority print job.' },
      { sub: '4.1', q: 'A keyboard sends an interrupt when a key is pressed, instead of the CPU repeatedly checking it. What is the main benefit?', options: ['Key presses bypass the CPU and go straight to the application', 'The keyboard runs its own ISR without needing to use the CPU', 'The CPU can do other work and respond only when a key is pressed', 'The OS no longer needs to load a driver to use the keyboard'], correct: 2, hint: 'What would the CPU be doing if there were no interrupts?', why: 'Interrupts let the computer respond quickly to events without constantly checking every device, so CPU time is free for other work. The ISR still runs on the CPU, key presses still go through the OS, and a driver is still needed.' },
      { sub: '4.1', q: 'A program gathers the scattered pieces of each file on a hard disk so they are stored together. What type of software is it, and why?', options: ['Application software, as the user decides when to run it', 'Utility software, as it maintains the computer’s storage', 'Firmware, as it works directly with the disk’s hardware', 'A device driver, as it controls how the disk reads data'], correct: 1, hint: 'Is this helping the user with their own task, or looking after the computer?', why: 'A defragmenter keeps the computer organised, so it is a utility (system software). Being started by the user does not make it application software, and it is not stored permanently on the device (firmware) or a driver translating OS commands for the disk.' },
      { sub: '4.2', q: 'A team must write one app that runs on Windows, macOS and Android with few changes. Why should they use a high-level language?', options: ['It is portable, so the code can be translated for each platform', 'It gives direct control of each platform’s registers and memory', 'It runs without translation, so no compiler is needed per platform', 'It always produces faster, smaller code than assembly on each one'], correct: 0, hint: 'One of the listed advantages of high-level languages is about being machine independent.', why: 'High-level languages are portable (machine independent): the same source can be translated for different processors. Direct register control and very compact, fast code are advantages of low-level languages, and high-level code must always be translated before it runs.' },
      { sub: '4.2', q: 'A programmer writes the code shown. Which statement about it is correct?', code: 'LDA 20\nADD 21\nSTO 22', options: ['An assembler converts each line into one machine code instruction', 'A compiler is needed, because LDA and STO are high-level keywords', 'The CPU can run these lines directly, because they are mnemonics', 'The lines will run on any type of processor without any changes'], correct: 0, hint: 'These are mnemonics. What kind of language uses them, and which translator does it need?', why: 'This is assembly language; an assembler translates it, and each instruction usually matches one machine code instruction. The CPU only runs binary machine code, mnemonics are low-level not high-level, and assembly is machine-specific so it is not portable.' },
      { sub: '4.2', q: 'A program has syntax errors on line 12 and line 40. What happens when it is translated by a compiler, and by an interpreter?', options: ['Compiler: stops at line 12; interpreter: reports both after translating it all', 'Compiler: reports both after translating it all; interpreter: stops at line 12', 'Both stop at line 12, as any translator halts at its first syntax error', 'Both report the two errors, but only the compiler gives line numbers'], correct: 1, hint: 'One translator works line by line; the other looks at the whole program first.', why: 'A compiler translates the whole program and then gives an error report covering it, whereas an interpreter translates and runs one line at a time and stops at the first error it reaches (line 12). The second option swaps the two behaviours.' },
      { sub: '4.2', q: 'A student has written only the first half of a program and wants to test it now. Why is an interpreter the better choice at this stage?', options: ['It produces an executable file of the first half to test on its own', 'It translates the whole program at once, so all errors appear together', 'It runs the lines written so far and stops at the first error it meets', 'It converts the code into assembly language, which is easier to test'], correct: 2, hint: 'Which translator lets parts of an unfinished program be tested?', why: 'An interpreter translates and executes line by line, so the finished part can be run and the exact line of any error is shown. Producing an executable and translating the whole program at once describe a compiler, and interpreters do not output assembly.' },
      { sub: '4.2', q: 'In an IDE, keywords appear in blue, strings in green and loop bodies are indented automatically. Which feature is this, and how does it help?', options: ['Auto-correction: misspelt keywords are fixed as they are typed in', 'Error diagnostics: the colours show which lines have syntax errors', 'Auto-completion: the colours show which keywords can be finished', 'Prettyprint: the structure is clearer, so errors are easier to spot'], correct: 3, hint: 'This feature changes how the code looks, not what it says.', why: 'Prettyprint colour-codes keywords, strings and comments and indents code, making it easier to read and spot mistakes. Error diagnostics highlight and explain actual errors, and auto-correction/auto-completion change or suggest text rather than colouring it.' },
      { sub: '4.2', q: 'A programmer types `Tota` and the IDE offers `TotalScore` from a list. Later, typing `pritn` is changed to `print` without being asked. Which features are these, in order?', options: ['Auto-correction, then auto-completion', 'Auto-completion, then prettyprint', 'Auto-completion, then auto-correction', 'Error diagnostics, then auto-correction'], correct: 2, hint: 'One feature finishes what you started; the other fixes what you got wrong.', why: 'Suggesting the rest of a name as you type is auto-completion; automatically fixing a misspelt keyword is auto-correction. The second option swaps them, and prettyprint only colours and indents code.' },
      { sub: '4.2', q: 'The controller in a washing machine has very little memory, and its code must set specific hardware registers. Which choice and reason is best?', options: ['Python, because it can be moved to other washing machine models', 'Assembly, because it is portable across all types of processor', 'A high-level language, as it controls registers more precisely', 'Assembly, because it is compact and controls the hardware directly'], correct: 3, hint: 'Two of the options pick the right language, but only one gives a true reason.', why: 'Low-level languages such as assembly give direct control of registers and produce fast code that uses little memory, ideal for embedded systems. Assembly is machine-specific, not portable, and high-level languages do not give direct control of the hardware.' },
      { sub: '4.2', q: 'A company gives customers a program that runs using an interpreter. Which is a consequence of this?', options: ['Each customer needs the interpreter, and can see the source code', 'Each customer needs the compiler, but the source code stays hidden', 'No translator is needed, as the program is already machine code', 'It speeds up each run, as the interpreter keeps translated lines'], correct: 0, hint: 'An interpreter does not produce an executable file.', why: 'With no executable file, the program is translated every time it runs, so users need the interpreter installed and must be given the source code. Hiding source code is an advantage of compiling, and interpreted programs run more slowly, not faster.' },
      { sub: '4.2', q: 'Which statement about translators is fully correct?', options: ['An assembler turns high-level code into mnemonics; a compiler outputs machine code', 'An assembler turns mnemonics into machine code; a compiler outputs an executable', 'An interpreter turns mnemonics into machine code; a compiler outputs source code', 'An assembler turns mnemonics into machine code; an interpreter outputs an executable'], correct: 1, hint: 'Check both halves of each statement: one half can be right while the other is wrong.', why: 'Assemblers translate assembly mnemonics into machine code, and compilers translate the whole high-level program into an executable file. The last option starts correctly but interpreters produce no executable; mnemonics are assembly, not high-level code.' },
      { sub: '4.2', q: 'A loop produces the wrong total. The programmer wants the program to pause at line 15 on each pass and show the values of the variables. Which IDE feature provides this?', options: ['Run-time environment: showing the output in the console', 'Error diagnostics: breakpoints and stepping through code', 'Prettyprint: indenting the loop body to show its structure', 'Translator: compiling the whole program again after a change'], correct: 1, hint: 'The program has no syntax error; it runs but gives the wrong result.', why: 'Breakpoints and stepping are debugging tools that are part of an IDE’s error diagnostics, letting the programmer pause and watch variables change. The console only shows output, prettyprint only formats code, and recompiling does not show values mid-run.' },
      { sub: '4.2', q: 'A developer tests a game while writing it, then releases it to customers. Which use of translators best matches this?', options: ['Interpreter while developing; compiler for the release version', 'Compiler while developing; interpreter for the release version', 'Assembler while developing; interpreter for the release version', 'Interpreter for both, so the release version runs the fastest'], correct: 0, hint: 'Which translator is better for debugging, and which for distributing?', why: 'An interpreter suits development because it stops at each error, while a compiler suits release because the executable runs fast without the translator and hides the source code. The second option is the reverse, and interpreted programs run more slowly.' },
    ],
    written: [
      { sub: '4.1', q: 'Describe four functions of an operating system.', marks: 4, markScheme: ['Managing files, e.g. saving, copying, deleting, organising into folders', 'Handling interrupts', 'Providing a user interface, e.g. GUI / command line', 'Managing peripherals and device drivers', 'Managing memory / allocating RAM to programs', 'Managing multitasking / sharing processor time', 'Providing a platform for running applications', 'Providing system security, e.g. firewall / access control', 'Managing user accounts'] },
      { sub: '4.1', q: 'Explain how a processor handles an interrupt.', marks: 5, markScheme: ['Interrupt signal is sent to the processor / stored in the interrupt register', 'Processor checks for interrupts at the end of each FDE cycle', 'Priority of interrupt is compared with the current task', 'If higher priority, current task is paused and its state / register contents are saved', 'Appropriate interrupt service routine (ISR) is run', 'After the ISR, the saved state is restored / processor checks for further interrupts', 'Original task resumes from where it stopped'] },
      { sub: '4.1', q: 'Explain the relationship between firmware, the operating system and application software when a computer is switched on and used.', marks: 3, markScheme: ['Firmware (bootloader) is stored in ROM / non-volatile memory and runs when the computer is switched on', 'Firmware loads the operating system (from secondary storage into RAM)', 'The operating system manages the hardware and provides a platform for applications', 'Applications run on top of the OS and use it to access hardware'] },
      { sub: '4.2', q: 'Compare compilers and interpreters.', marks: 6, markScheme: ['Compiler translates the whole program at once; interpreter translates one line at a time', 'Compiler produces an executable file; interpreter does not', 'Compiler gives an error report for the whole program after translation; interpreter stops at the first error', 'Compiled program runs faster; interpreted program runs slower as it is translated each time', 'Compiled program can run without the translator / source code; interpreter must be present to run the program', 'Compiler hides the source code; interpreter requires the source code to be distributed', 'Interpreter is easier for debugging during development'] },
      { sub: '4.2', q: 'Identify three features of an IDE and explain how each helps a programmer.', marks: 6, markScheme: ['Code editor – allows code to be written and edited', 'Run-time environment – allows the program to be run / tested within the IDE', 'Translator – compiles/interprets code so it can be executed', 'Error diagnostics – highlights / identifies errors and their location so they are easier to fix', 'Auto-completion – suggests keywords / identifiers, saving time and reducing typing errors', 'Auto-correction – automatically fixes common errors such as misspelt keywords', 'Prettyprint – colour-codes / indents code to make it easier to read'] },
      { sub: '4.1', q: 'Describe how the operating system manages memory and allows multitasking.', marks: 4, markScheme: ['Allocates memory (RAM) to each program / process when it is loaded', 'Keeps track of which memory locations are in use and which are free, and frees memory when a program closes', 'Stops programs from overwriting each other’s memory', 'Moves data between RAM and virtual memory when RAM is full', 'Multitasking: gives each process a short time slice of the processor', 'Switches between processes so quickly that they appear to run at the same time, using priorities / interrupts to decide which runs next'] },
      { sub: '4.2', q: 'Give two advantages and two disadvantages of writing a program in assembly language instead of a high-level language.', marks: 4, markScheme: ['Advantage: direct control of the hardware / registers / memory addresses', 'Advantage: programs can run faster / use less memory', 'Advantage: useful for device drivers or embedded systems where resources are limited', 'Disadvantage: harder to write, read and debug', 'Disadvantage: machine dependent – will not run on a different type of processor / not portable', 'Disadvantage: more lines of code are needed for the same task, so it takes longer to write'] }
    ]
  },
  {
    id: '5', paper: 1, emoji: '🌐',
    title: 'The internet and its uses',
    subtitle: 'The web, DNS, cookies, digital currency and cyber security',
    summary: 'The internet underpins almost everything we do online. This topic explains how web pages are found and delivered, how blockchain supports digital currency, and the main cyber security threats along with the ways to defend against them.',
    subtopics: [
      {
        id: '5.1', title: 'The internet and the World Wide Web',
        objectives: [
          'Explain the difference between the internet and the World Wide Web',
          'Identify the parts of a URL: protocol, domain name and web page / file name',
          'Describe the purpose of HTTP and HTTPS',
          'Describe the main functions of a web browser',
          'Describe how a web page is located and retrieved, including the role of DNS and web servers',
          'Explain what cookies are and the difference between session and persistent cookies'
        ],
        notes: [
          {
            h: 'Internet versus World Wide Web',
            body: 'People often use these words as if they mean the same thing, but they do not.\n\nThe **internet** is the **global infrastructure**: a huge network of interconnected computer networks, linked by cables, routers, satellites and wireless connections. It is the hardware and the connections.\n\nThe **World Wide Web (WWW)** is a **collection of websites and web pages** that are **accessed using the internet**. Web pages are written in HTML and linked together by hyperlinks, and they are viewed in a web browser.\n\nThe web is just one service that runs on the internet. Email, online gaming, video calls and file transfer also use the internet without necessarily using the web.'
          },
          {
            h: 'URLs, HTTP and HTTPS',
            body: 'A **uniform resource locator (URL)** is the text address of a web page, typed into a browser’s address bar. It is easier for people to remember than an IP address. A URL has three main parts:\n\n- the **protocol**, e.g. `https://`;\n- the **domain name**, which identifies the web server, e.g. `www.example.org`;\n- the **web page / file name** (the path), e.g. `/courses/science.html`.\n\n**HTTP (hypertext transfer protocol)** is the set of rules for **transferring web page data** between a browser and a web server. **HTTPS** is the **secure** version: it uses **SSL/TLS** to **encrypt** the data sent between browser and server, so if it is intercepted it cannot be read. Browsers usually show a padlock icon for HTTPS sites. Any site that handles passwords or payments should use HTTPS.',
            code: 'https://www.example.org/courses/science.html\n\\______/\\_____________/\\___________________/\nprotocol  domain name     file name / path'
          },
          {
            h: 'What a web browser does',
            body: 'A **web browser** is application software used to **access and display web pages**. Its main job is to **render** HTML: it reads the HTML code (along with CSS and scripts) sent by a web server and turns it into the page you see.\n\nOther functions of a browser include:\n\n- providing an **address bar** to type URLs;\n- **storing bookmarks / favourites** so pages can be revisited easily;\n- **recording the user’s history** of visited pages;\n- allowing **multiple tabs** to be open at once;\n- providing **navigation tools** such as back, forward, refresh and home buttons;\n- **storing cookies**;\n- checking whether a site’s security certificate is valid when using HTTPS.'
          },
          {
            h: 'How a web page is found and retrieved',
            body: 'Computers find each other using **IP addresses**, but people type **URLs**. The **domain name system (DNS)** translates between them.\n\n1. The user types a URL into the browser (or clicks a link).\n2. The browser sends the **domain name** to a **DNS server**.\n3. The DNS server searches its database for the matching **IP address**. If it does not have it, it passes the request on to **another DNS server** higher up, until the address is found.\n4. The DNS server **sends the IP address back** to the browser.\n5. The browser uses the IP address to send a **request to the web server** for the web page.\n6. The **web server sends the web page files** (HTML and any other resources) back to the browser.\n7. The browser **renders the HTML** and displays the page.\n\nIf the address has been looked up recently, it may already be stored (cached) so steps 2–4 are quicker.'
          },
          {
            h: 'Cookies',
            body: 'A **cookie** is a **small text file** that a website stores on the user’s computer through the browser. It holds data about the user and their visit, which the website can read on later requests or later visits.\n\n**Session cookies** are **temporary**. They are held in memory only while the browser is open and are **deleted when the browser is closed**. Example: remembering the items in an online **shopping basket** as you move between pages.\n\n**Persistent cookies** are **saved on the device’s storage** and stay there **until their expiry date** or until the user deletes them. Examples: remembering **login details** so you stay signed in, storing **preferences** such as language, and **tracking browsing habits** to show targeted adverts.\n\nCookies make browsing more convenient but raise **privacy** concerns, which is why many sites ask for permission to use non-essential cookies.'
          }
        ],
        keyTerms: [
          ['Internet', 'The global infrastructure of interconnected computer networks.'],
          ['World Wide Web', 'A collection of websites and web pages that are accessed using the internet.'],
          ['URL', 'Uniform resource locator: the text-based address of a web page, made of a protocol, domain name and file name.'],
          ['HTTP', 'Hypertext transfer protocol: the set of rules for transferring web page data between a browser and a web server.'],
          ['HTTPS', 'The secure version of HTTP, which uses SSL/TLS to encrypt data sent between browser and server.'],
          ['Web browser', 'Application software that requests, renders and displays web pages.'],
          ['DNS', 'Domain name system: servers that look up a domain name and return the matching IP address.'],
          ['Web server', 'A computer that stores web pages and sends them to browsers that request them.'],
          ['Session cookie', 'A temporary cookie that is deleted when the browser is closed.'],
          ['Persistent cookie', 'A cookie saved on the device that remains until its expiry date or until deleted by the user.']
        ],
        worked: [
          {
            q: 'Identify the protocol, domain name and file name in https://www.citylibrary.org/books/search.html.',
            steps: [
              'The protocol comes before “://”: https.',
              'The domain name identifies the server and comes next: www.citylibrary.org.',
              'Everything after the domain name is the path to the file: /books/search.html, so the file name is search.html.'
            ],
            answer: 'Protocol: https; domain name: www.citylibrary.org; file name: search.html (in the folder /books/)'
          },
          {
            q: 'Explain whether a session or a persistent cookie should be used to keep a user logged in to a website for 30 days.',
            steps: [
              'A session cookie is deleted when the browser closes, so the user would have to log in again every time.',
              'A persistent cookie is stored on the device until its expiry date.',
              'Setting the expiry date 30 days ahead keeps the user logged in across visits.'
            ],
            answer: 'A persistent cookie, because it remains stored on the device after the browser closes, until its expiry date.'
          }
        ],
        mistakes: [
          'Saying the internet and the World Wide Web are the same thing.',
          'Saying the DNS server sends the web page. It only returns the IP address; the web server sends the page.',
          'Saying cookies are programs or viruses. They are small text files and cannot run.'
        ],
        examTips: [
          'For “describe how a web page is retrieved”, give the steps in order and clearly separate the DNS server’s job (IP address) from the web server’s job (sending the page).',
          'When defining HTTPS, mention both “secure” and “encryption (SSL/TLS)”.'
        ]
      },
      {
        id: '5.2', title: 'Digital currency',
        objectives: [
          'Explain what is meant by digital currency and how it is used',
          'Describe blockchain as a decentralised digital ledger of transactions',
          'Describe how blocks are linked using hash values',
          'Explain how blockchain makes transactions secure and resistant to tampering'
        ],
        notes: [
          {
            h: 'What is digital currency?',
            body: 'A **digital currency** is money that **exists only in electronic form**. There are no physical coins or notes. It can be transferred between people and used to pay for goods and services online.\n\nSome digital currencies, called **cryptocurrencies** (Bitcoin is the best-known example), are **decentralised**: they are **not controlled by a central bank or government**. Instead, a record of every transaction is shared across many computers using a technology called **blockchain**, and cryptography is used to secure transactions.\n\nBenefits include fast transfers worldwide without a bank in the middle and a public, traceable record of transactions. Drawbacks include values that can change dramatically, limited protection if money is lost or stolen, and their use in some criminal activity.'
          },
          {
            h: 'What is blockchain?',
            body: 'A **blockchain** is a **decentralised digital ledger**, a time-stamped record of all transactions. “Decentralised” means there is **no single central copy**: an identical copy of the ledger is held on **many computers (nodes)** across a network.\n\nTransactions are grouped into **blocks**. Each block contains:\n\n- the **transaction data** (e.g. who sent how much to whom);\n- a **timestamp**;\n- a **hash value**: a unique code calculated from the block’s contents;\n- the **hash value of the previous block**.\n\nBecause every block stores the hash of the block before it, the blocks are linked together in a **chain** going back to the very first block.',
            code: '+-----------------+   +-----------------+   +-----------------+\n| Block 1         |   | Block 2         |   | Block 3         |\n| data, time      |   | data, time      |   | data, time      |\n| hash: A71F      |<--| prev hash: A71F |<--| prev hash: 9C02 |\n|                 |   | hash: 9C02      |   | hash: 3E5B      |\n+-----------------+   +-----------------+   +-----------------+'
          },
          {
            h: 'Why blockchain is hard to tamper with',
            body: 'Suppose a criminal changes the amount in a transaction in an old block. Because the hash is calculated from the block’s contents, **changing the data changes the block’s hash**. The next block still stores the **old** hash as its “previous hash”, so the **chain no longer matches** and the tampering is obvious.\n\nTo get away with it, the criminal would have to recalculate the hash of that block and every block after it, which is designed to take a huge amount of processing, and then do it on **most of the copies** held across the network at the same time. Other nodes compare their copies and **reject** a version that does not agree with the majority.\n\nNew blocks are only added once the transactions have been **checked and verified** by the network. This makes the record **transparent, secure and very difficult to alter**.'
          }
        ],
        keyTerms: [
          ['Digital currency', 'Money that exists only in electronic form, with no physical coins or notes.'],
          ['Cryptocurrency', 'A digital currency that uses cryptography and is usually decentralised, e.g. Bitcoin.'],
          ['Blockchain', 'A decentralised, time-stamped digital ledger of transactions, stored as linked blocks on many computers.'],
          ['Decentralised', 'Not controlled by or stored in one central place; copies are spread across many computers.'],
          ['Node', 'A computer in a blockchain network that holds a copy of the ledger.'],
          ['Hash value', 'A unique value calculated from the contents of a block; any change to the contents changes the hash.']
        ],
        worked: [
          {
            q: 'Block 5 of a blockchain is altered. Explain how this is detected.',
            steps: [
              'Each block’s hash is calculated from its contents, so changing block 5 changes its hash.',
              'Block 6 stores the original hash of block 5 as its “previous hash”.',
              'The new hash of block 5 no longer matches the previous hash stored in block 6, so the chain is broken.',
              'Other nodes also hold unaltered copies; when copies are compared, the altered version disagrees with the majority and is rejected.'
            ],
            answer: 'The changed hash no longer matches the “previous hash” in the next block, and the altered copy does not match the other copies on the network.'
          }
        ],
        mistakes: [
          'Saying blockchain is stored on one secure central server. Its strength comes from being decentralised across many computers.',
          'Thinking a block only stores its own hash. It must also store the PREVIOUS block’s hash, which is what links the chain.'
        ],
        examTips: [
          'Use the key phrases: “decentralised”, “digital ledger”, “time-stamped”, “hash of previous block”.',
          'When explaining security, describe what happens if a block is changed: the hash changes and the chain breaks.'
        ]
      },
      {
        id: '5.3', title: 'Cyber security',
        objectives: [
          'Describe the processes involved in, and the aim of, cyber security threats: brute-force attacks, data interception, DDoS attacks, hacking, malware, pharming, phishing and social engineering',
          'Describe the types of malware: virus, worm, Trojan horse, spyware, adware and ransomware',
          'Explain how a range of solutions help keep data safe: access levels, anti-malware, authentication, automating software updates, checking spelling and tone of communications, checking URLs, firewalls, privacy settings, proxy servers and SSL',
          'Describe types of authentication: passwords, biometrics and two-step verification',
          'Describe how SSL/TLS sets up a secure connection'
        ],
        notes: [
          {
            h: 'Attacks on systems and data',
            body: '**Brute-force attack**: an attacker uses software to **try every possible combination** of characters (or a list of common passwords) until the right password is found. Aim: gain access to an account. Short, simple passwords fall quickly.\n\n**Data interception**: data is **captured while being transmitted**, for example using a **packet sniffer** on a network or by picking up an unsecured Wi-Fi signal. Aim: steal data such as passwords or bank details.\n\n**Distributed denial of service (DDoS) attack**: the attacker uses malware to take control of many computers (a **botnet**) and makes them all **flood a web server with requests** at once. The server is overwhelmed and **cannot respond to genuine users**, so the website becomes unavailable. Aim: disrupt a business or service, sometimes to demand money.\n\n**Hacking**: **gaining unauthorised access** to a computer system. Aim: to steal, change or delete data, damage the system, or commit identity theft. (“Ethical hacking” is when an organisation gives permission for its system to be tested.)'
          },
          {
            h: 'Malware',
            body: '**Malware** is malicious software designed to harm a computer, disrupt it, or steal data. It often arrives through email attachments, infected downloads, fake software or removable media such as USB sticks. Each type behaves differently, so learn how each one spreads and what it does once it is on a device.',
            table: { head: ['Type', 'How it works'], rows: [
              ['Virus', 'Attaches itself to a host program or file; when the file is run it replicates itself into other files and can delete or corrupt data. Needs a user to run the infected file.'],
              ['Worm', 'A standalone program that replicates itself and spreads across a network automatically, without needing a host file or user action. Uses up bandwidth and can carry other malware.'],
              ['Trojan horse', 'Malware disguised as useful, legitimate software. Once the user installs it, it carries out harmful actions, such as giving a hacker access or installing other malware.'],
              ['Spyware', 'Secretly monitors what the user does, such as recording keystrokes (a keylogger), and sends the data to a third party, e.g. to steal passwords.'],
              ['Adware', 'Displays unwanted adverts, such as pop-ups, and may redirect the browser to advertising sites. Can slow the computer down.'],
              ['Ransomware', 'Encrypts the user’s files so they cannot be opened, then demands a payment (ransom) for the decryption key.']
            ] }
          },
          {
            h: 'Tricking the user',
            body: '**Phishing**: the attacker sends **fake emails or messages** that look like they come from a trusted organisation such as a bank. They contain a **link to a fake website** where the user is asked to enter personal details, which are then stolen. The user must click the link for it to work.\n\n**Pharming**: **malicious code** is installed on the user’s computer or on a **DNS server**, which **redirects the user to a fake website even when they type the correct URL**. The fake site looks real, and details entered are stolen. Unlike phishing, the user does not have to click a link in a message.\n\n**Social engineering**: **manipulating people** into breaking normal security procedures or giving away confidential information. Methods include pretending to be IT support on the phone, leaving infected USB sticks for people to find (baiting), or creating a false sense of urgency or fear. It exploits **human** weaknesses such as trust and curiosity rather than technical ones.'
          },
          {
            h: 'Protection: authentication, access levels and anti-malware',
            body: '**Authentication** checks that users are who they claim to be.\n- **Passwords** should be **strong**: long, with a mix of upper and lower case letters, numbers and symbols, and not easy to guess. Systems can **lock an account after several failed attempts**, which defeats brute-force attacks.\n- **Biometrics** use a unique **physical characteristic**, such as a fingerprint, face, iris or voice. They cannot be forgotten and are hard to copy.\n- **Two-step verification** needs **two different checks**, for example a password and then a one-time code sent to the user’s phone. A stolen password alone is not enough.\n\n**Access levels** give each user only the **permissions they need**, e.g. read-only, read and write, or no access to certain files. This limits the damage a careless or malicious user, or a hacker using their account, can do.\n\n**Anti-malware** software (including anti-virus and anti-spyware) **scans files** and compares them with a database of **known malware signatures**, and watches for suspicious behaviour. It **quarantines or deletes** threats, and must be kept updated.'
          },
          {
            h: 'Protection: firewalls, proxies, updates and good habits',
            body: 'A **firewall** (hardware or software) sits between a computer or network and the internet. It **monitors incoming and outgoing traffic** and checks it against a set of **rules**; traffic that breaks the rules is **blocked**. It can block particular IP addresses, websites or ports and can log suspicious activity.\n\nA **proxy server** acts as an **intermediary** between users and the internet. Requests go through the proxy, so the **user’s IP address is hidden** from web servers. It can **filter content** and block websites, cache popular pages to speed up access, and absorb attacks such as DDoS before they reach the main server.\n\n**Automating software updates** makes sure security **patches** are installed as soon as they are released, closing weaknesses before attackers can use them.\n\n**Privacy settings** on social media and browsers control **what personal information is visible** and who can see it.\n\n**Checking communications**: be suspicious of messages with **poor spelling and grammar**, an **urgent or threatening tone**, or a generic greeting. **Check URLs** carefully for misspellings (e.g. `paypa1.com`) and make sure sensitive pages use `https`.'
          },
          {
            h: 'How SSL/TLS creates a secure connection',
            body: '**Secure Socket Layer (SSL)**, and its modern replacement **TLS**, is a protocol that **encrypts data sent between a browser and a web server**. It is what puts the “S” in HTTPS.\n\n1. The browser asks the web server for a **secure connection** and asks it to identify itself.\n2. The server sends its **digital certificate** (SSL certificate), which contains its **public key** and is issued by a trusted certificate authority.\n3. The browser **checks the certificate** is authentic, valid and not expired.\n4. If the certificate is trusted, the browser and server use the server’s public key to **agree a shared session key** securely.\n5. An **encrypted session begins**: all data sent in both directions is encrypted, so it is meaningless if intercepted.\n\nIf the certificate cannot be verified, the browser warns the user that the site may not be safe.'
          }
        ],
        keyTerms: [
          ['Brute-force attack', 'Trying every possible combination of characters (or a list of common passwords) until the correct password is found.'],
          ['DDoS attack', 'Using many compromised computers to flood a server with requests so it cannot respond to legitimate users.'],
          ['Hacking', 'Gaining unauthorised access to a computer system.'],
          ['Malware', 'Malicious software designed to damage a computer, disrupt it or steal data.'],
          ['Phishing', 'Sending fake emails or messages that appear legitimate, containing links to fake websites to steal personal details.'],
          ['Pharming', 'Malicious code that redirects a user to a fake website even when the correct URL is entered.'],
          ['Social engineering', 'Manipulating people into revealing confidential information or breaking security procedures.'],
          ['Firewall', 'Hardware or software that monitors traffic in and out of a network and blocks traffic that does not meet set rules.'],
          ['Proxy server', 'A server that acts as an intermediary between a user and the internet, hiding the user’s IP address and filtering content.'],
          ['Two-step verification', 'An authentication method that needs two separate checks, such as a password and a code sent to a phone.']
        ],
        worked: [
          {
            q: 'An employee gets an email: “URGENT: Your account will be closed today! Click here to confirm your password.” Identify the threat and describe three signs that the email is not genuine.',
            steps: [
              'The email tries to trick the user into clicking a link and entering a password on a fake site → this is phishing.',
              'Sign 1: an urgent, threatening tone designed to make the user act without thinking.',
              'Sign 2: a genuine organisation would not ask for a password by email.',
              'Sign 3: the link’s URL is likely to differ from the real site (e.g. a misspelt domain); hovering over it shows the real address.',
              'Other signs: generic greeting such as “Dear customer”, spelling or grammar mistakes, unfamiliar sender address.'
            ],
            answer: 'Phishing. Signs: urgent tone, request for a password, suspicious link/URL (also generic greeting, spelling errors).'
          }
        ],
        mistakes: [
          'Mixing up phishing and pharming. Phishing needs the user to click a link in a message; pharming redirects the user even when they type the correct URL.',
          'Saying a firewall removes viruses. It filters network traffic; anti-malware detects and removes malware.',
          'Giving “use a strong password” as a defence against everything. Match the solution to the threat (e.g. a proxy server or firewall for DDoS).'
        ],
        examTips: [
          'For each threat, describe both HOW it works and its AIM (e.g. to steal data, to make a site unavailable).',
          'When asked how a solution protects data, explain the mechanism (e.g. “compares traffic with a set of rules and blocks traffic that does not meet them”), not just its name.'
        ]
      }
    ],
    questions: [
      { sub: '5.1', q: 'Which activity uses the internet without necessarily using the World Wide Web?', options: ['Reading a news article on a website in a browser', 'Following a hyperlink from one web page to another', 'Making a video call with a dedicated calling app', 'Viewing an HTML page stored on a school web server'], correct: 2, hint: 'The web is websites and web pages viewed in a browser; the internet carries much more.', why: 'Video calls are one of the services that use the internet infrastructure without being part of the web. The other three all involve web pages, HTML or hyperlinks, which are the World Wide Web.' },
      { sub: '5.1', q: 'Which correctly splits the URL `https://revision.example.edu/cs/topic5/quiz.html` into its parts?', options: ['Protocol https; domain revision.example.edu; path /cs/topic5/quiz.html', 'Protocol https://revision; domain example.edu; path /cs/topic5/quiz.html', 'Protocol https; domain revision.example.edu/cs; path /topic5/quiz.html', 'Protocol https; domain quiz.html; path revision.example.edu/cs/topic5'], correct: 0, hint: 'The domain name ends at the first single slash after the protocol.', why: 'The protocol is https, the domain name identifies the web server (revision.example.edu) and everything from the first / is the path and file name. Folders such as /cs are part of the path, not the domain, and quiz.html is the file name.' },
      { sub: '5.1', q: 'Put these steps in the correct order: 1 browser sends a request to the web server; 2 DNS server returns the IP address; 3 browser renders the HTML; 4 browser sends the domain name to a DNS server; 5 web server sends the page files.', options: ['4, 1, 2, 5, 3', '1, 4, 2, 5, 3', '4, 2, 5, 1, 3', '4, 2, 1, 5, 3'], correct: 3, hint: 'The browser cannot contact the web server until it knows something.', why: 'The browser must first get the IP address from DNS (4, 2) before it can request the page from the web server (1), which sends the files (5) for the browser to render (3). Contacting the web server before DNS replies is impossible, because its IP address is not yet known.' },
      { sub: '5.1', q: 'A student logs in to a site using `http://` on café Wi-Fi while an attacker runs a packet sniffer. Which statement is correct?', options: ['The password is safe, as Wi-Fi packets cannot be intercepted', 'The password could be read, as HTTP sends the data unencrypted', 'The password could be read only if the site used HTTPS instead', 'The password is safe, as HTTP encrypts data and HTTPS hides IPs'], correct: 1, hint: 'What is the S in HTTPS for?', why: 'HTTP has no encryption, so intercepted packets can be read; HTTPS uses SSL/TLS to encrypt data so intercepted data is meaningless. Unsecured Wi-Fi is a common place for data interception, and the last two options reverse the roles of HTTP and HTTPS.' },
      { sub: '5.1', q: 'An online shop remembers your basket while you browse, and remembers your language choice when you come back next week. Which cookies are used?', options: ['Persistent for the basket; session for the language', 'Session for the basket; persistent for the language', 'Session for both, deleted when the browser closes', 'Persistent for both, as both are kept on the server'], correct: 1, hint: 'Which piece of data has to survive the browser being closed?', why: 'The basket only needs to last for the visit, so a session cookie (deleted when the browser closes) is enough; the language must survive until next week, so it needs a persistent cookie. Cookies are stored on the user’s device, not on the server.' },
      { sub: '5.1', q: 'Which of these is NOT a function of a web browser?', options: ['Rendering HTML into the page the user sees', 'Storing bookmarks and a history of visited pages', 'Checking a site’s certificate when using HTTPS', 'Translating domain names into IP addresses'], correct: 3, hint: 'The browser asks another kind of server to do one of these jobs.', why: 'Looking up the IP address for a domain name is done by a DNS server; the browser only sends it the domain name. Rendering HTML, storing bookmarks and history, and checking security certificates are all browser functions.' },
      { sub: '5.1', q: 'A domain name has not been looked up recently, and the first DNS server has no record of it. What happens next?', options: ['The request is passed to another DNS server until the IP is found', 'The DNS server asks the web server for its IP using the domain', 'The DNS server sends back the page’s HTML for the browser to show', 'The browser contacts the web server using only the domain name'], correct: 0, hint: 'DNS servers are arranged so that some know more than others.', why: 'If a DNS server does not have the address, it passes the request to another DNS server higher up until the IP address is found and returned. DNS servers return IP addresses, not HTML, and the browser needs the IP address before it can contact the web server.' },
      { sub: '5.1', q: 'Which pair correctly matches who does what when a page is viewed?', options: ['Web server: renders the HTML; browser: stores and sends page files', 'Web server: finds the IP address; browser: stores the page files', 'Web server: stores and sends page files; browser: renders the HTML', 'DNS server: sends the page files; browser: finds the IP address'], correct: 2, hint: 'One computer holds the pages; the other turns HTML into what you see.', why: 'The web server stores web pages and sends them to the browser that requested them, and the browser renders the HTML into the displayed page. Finding the IP address is the DNS server’s job, and DNS never sends page files.' },
      { sub: '5.1', q: 'A website records which pages a user visits over several weeks so it can show targeted adverts. Which type of cookie must it use, and why?', options: ['Session, as it is held in memory while the browser is open', 'Session, as it is kept on the web server, not on the device', 'Persistent, as it is deleted each time the browser is closed', 'Persistent, as it stays on the device until its expiry date'], correct: 3, hint: 'The data has to survive between visits on different days.', why: 'Tracking across weeks needs data that survives closing the browser, which is what a persistent cookie does: it stays until its expiry date or until deleted. A session cookie is deleted when the browser closes, and the last option describes a session cookie.' },
      { sub: '5.2', q: 'Which item is NOT stored in a block of a blockchain?', options: ['The data for each transaction', 'A timestamp for the block', 'The hash of the following block', 'The hash of the previous block'], correct: 2, hint: 'When a block is created, which blocks already exist?', why: 'Each block stores its transaction data, a timestamp, its own hash and the hash of the previous block. It cannot store the next block’s hash, because that block does not exist yet when this one is created.' },
      { sub: '5.2', q: 'A bank keeps one master copy of all its accounts on its own server. How is a blockchain ledger different?', options: ['One copy is held by a government, and nodes ask it for read access', 'Identical copies are held on many nodes, with no single master copy', 'Each node holds only its own transactions, not the whole ledger', 'The ledger is split up, and each block is stored on a different node'], correct: 1, hint: 'Decentralised means there is no single central copy.', why: 'A blockchain is decentralised: an identical copy of the whole ledger is held on many computers (nodes). It is not controlled by a central body, and nodes hold the full ledger, not just their own part or a single block.' },
      { sub: '5.2', q: 'In the chain shown, someone edits an amount stored in Block 2. How does the chain reveal the tampering?', code: 'Block 1: hash A71F\nBlock 2: prev hash A71F, hash 9C02\nBlock 3: prev hash 9C02, hash 3E5B', options: ['Block 2’s new hash no longer matches the 9C02 stored in Block 3', 'Block 2’s hash stays as 9C02, but its timestamp shows the edit', 'Block 1’s hash changes, because Block 1 stores Block 2’s hash', 'Block 3’s hash updates itself to match the edited Block 2’s hash'], correct: 0, hint: 'The hash is calculated from a block’s contents. Which later block remembers Block 2’s old hash?', why: 'Changing Block 2’s data changes its hash, but Block 3 still stores the old value 9C02 as its previous hash, so the chain no longer matches. Hashes are not updated automatically, and Block 1 stores nothing about Block 2.' },
      { sub: '5.2', q: 'A criminal recalculates the hashes of every affected block on one node’s copy of a blockchain. Why is the change still rejected?', options: ['Other nodes compare copies and reject one that disagrees with most', 'The new blocks get new timestamps, which are always checked first', 'A central bank server holds the master copy and restores the data', 'Hash values cannot be recalculated, so the edit cannot be finished'], correct: 0, hint: 'How many copies of the ledger exist?', why: 'Copies are held on many nodes, and nodes reject a version that does not agree with the majority, so the criminal would have to change most copies at once. There is no central master copy, and hashes can be recalculated but this takes huge processing.' },
      { sub: '5.2', q: 'Which statement about cryptocurrencies such as Bitcoin is correct?', options: ['They are issued by a central bank, which can reverse lost payments', 'They are decentralised, with transactions recorded on a blockchain', 'They exist as physical coins as well as in an electronic form', 'Their value is fixed, so they are a low-risk way to save money'], correct: 1, hint: 'Think about who controls them, and what the drawbacks are.', why: 'Cryptocurrencies are decentralised and their transactions are recorded on a blockchain. They are not controlled by a central bank (so there is limited protection if money is lost), they exist only electronically, and their value can change dramatically.' },
      { sub: '5.2', q: 'A blockchain has 8 blocks, numbered 1 to 8 in order. A criminal changes a transaction in block 5. How many blocks need their hashes recalculated for the chain to look valid?', options: ['3 blocks: 6, 7 and 8', '1 block: block 5 only', '4 blocks: 5, 6, 7 and 8', '5 blocks: 1, 2, 3, 4 and 5'], correct: 2, hint: 'Changing a block changes its hash, and the next block stores that hash as part of its own contents.', why: 'Block 5’s hash changes; block 6 must store the new value, which changes block 6’s contents and hash, and so on to block 8, giving 4 blocks (5 to 8). Earlier blocks do not store any later hash, and block 5 itself must be included.' },
      { sub: '5.3', q: 'During a sale, a shop’s web server is flooded with requests from thousands of devices in a botnet. Which measure from the notes would most help the site stay available?', options: ['Two-step verification added to every customer’s account', 'Locking accounts after three failed login attempts in a row', 'Anti-malware software installed and kept up to date on the server', 'A proxy server that absorbs the attack before it reaches the server'], correct: 3, hint: 'This attack does not try to log in or infect the server; it overwhelms it.', why: 'This is a DDoS attack; a proxy server can absorb it before it reaches the main server. Two-step verification and account locking defend against password attacks, and anti-malware on the server does not stop a flood of genuine-looking requests.' },
      { sub: '5.3', q: 'Malware spreads from one office PC to 200 others overnight while the staff are at home, and no files are opened. Which type is most likely, and why?', options: ['Virus: it replicates by attaching itself to files that users run', 'Trojan horse: it spreads by copying itself to other computers', 'Worm: it replicates across a network without a host file or user', 'Spyware: it spreads by sending recorded keystrokes to each PC'], correct: 2, hint: 'Nobody was there to run anything.', why: 'A worm is standalone and spreads across a network automatically, with no host file or user action. A virus needs a user to run an infected file, a Trojan relies on the user installing it, and spyware monitors a user rather than spreading itself.' },
      { sub: '5.3', q: 'Which statement correctly distinguishes pharming from phishing?', options: ['Phishing redirects a correctly typed URL; pharming needs a link click', 'Pharming uses fake emails; phishing alters records on a DNS server', 'Both need a link click; only pharming uses a fake-looking website', 'Pharming redirects a correctly typed URL; phishing needs a link click'], correct: 3, hint: 'In one of them, the user does everything right and still lands on a fake site.', why: 'Pharming uses malicious code on the computer or a DNS server to redirect users even when they type the correct URL, whereas phishing relies on the user clicking a link in a fake message. Both use fake websites; the second and third options swap the two attacks.' },
      { sub: '5.3', q: 'An employee’s bank login is stolen. Investigators find a program that recorded every key pressed and sent the data to a remote server. What is it?', options: ['Spyware, which logs keystrokes and sends them to a third party', 'Adware, which shows pop-ups that record what the user types', 'Ransomware, which encrypts the files holding the password', 'A worm, which copies the password to every computer on a LAN'], correct: 0, hint: 'The program watched the user secretly and reported back.', why: 'Spyware secretly monitors the user, for example with a keylogger, and sends the data to a third party. Adware shows unwanted adverts, ransomware encrypts files to demand payment, and a worm’s defining feature is spreading across a network.' },
      { sub: '5.3', q: 'Which statement about a firewall is correct?', options: ['It scans files for malware signatures and quarantines threats', 'It checks traffic against rules and can block given IPs or ports', 'It encrypts traffic between a browser and a server using a certificate', 'It hides the user’s IP address by forwarding requests on their behalf'], correct: 1, hint: 'A firewall sits between a network and the internet and watches what passes through.', why: 'A firewall monitors incoming and outgoing traffic against a set of rules and blocks traffic, IP addresses or ports that break them. Scanning for signatures is anti-malware, encryption with a certificate is SSL/TLS, and hiding the IP address is a proxy server.' },
      { sub: '5.3', q: 'A user’s correct password is stolen in a data breach. Which measure would still stop an attacker logging in?', options: ['A longer password with a mix of letters, numbers and symbols', 'Two-step verification with a one-time code sent to the user’s phone', 'An account lock after several failed attempts to log in', 'Anti-malware software scanning the user’s own computer'], correct: 1, hint: 'The attacker already has the right password, so will get it right first time.', why: 'Two-step verification needs a second check, so a stolen password alone is not enough. A strong password and an account lock only help against guessing, and the attacker succeeds at the first attempt; scanning the user’s computer does not affect a login from elsewhere.' },
      { sub: '5.3', q: 'During the SSL/TLS set-up, what does the browser do with the server’s digital certificate?', options: ['Checks it is valid, then uses its public key to agree a session key', 'Reads the server’s private key from it so it can decrypt the data', 'Uses it to find the server’s IP address instead of asking DNS', 'Stores it as a persistent cookie so the site is trusted next time'], correct: 0, hint: 'A certificate contains a key that is safe to share with anyone.', why: 'The browser checks the certificate is authentic, valid and not expired, then uses the server’s public key to agree a shared session key for the encrypted session. A certificate never contains the private key, and it has nothing to do with DNS or cookies.' },
      { sub: '5.3', q: 'An email says “Verify your account” and its link text shows `www.mybank.com`, but hovering over it reveals `http://www.mybank.com.verify-id.net/login`. Which conclusion is correct?', options: ['The link contains mybank.com, so it is safe to log in there', 'It is pharming, as the user would be taken to a fake website', 'It is safe, because a fake site would need HTTPS to steal data', 'The link leads to a different domain, so it is likely phishing'], correct: 3, hint: 'Read the whole domain name, right up to the first single slash.', why: 'The real domain is www.mybank.com.verify-id.net, not www.mybank.com, so this is a fake link in a message: phishing. Containing a familiar name does not make a domain genuine, pharming does not need the user to click a link, and fake sites can steal data over HTTP.' },
      { sub: '5.3', q: 'A caller claims to be from IT support, says the user’s account will be deleted in 10 minutes, and asks for their password. Which description is correct?', options: ['Pharming: the caller redirects the user to a fake IT support website', 'Brute force: the caller tries many passwords until one is accepted', 'Social engineering: it exploits trust and urgency, not a technical flaw', 'Hacking: the phone call itself gives unauthorised access to the system'], correct: 2, hint: 'Is the weakness being attacked in the computer or in the person?', why: 'Pretending to be IT support and creating urgency to obtain a password is social engineering, which exploits human weaknesses. No website redirection or password guessing is involved, and the call is a method of getting the password, not the unauthorised access itself.' },
      { sub: '5.3', q: 'A 4-digit PIN (each digit 0–9) is attacked by software that tries 50 PINs per second. What is the longest the attack could take, and which measure would defeat it?', options: ['131 seconds; lock the account after a few failed attempts', '200 seconds; use persistent cookies instead of session ones', '20 seconds; lock the account after a few failed attempts', '200 seconds; lock the account after a few failed attempts'], correct: 3, hint: 'Count the possible PINs from 0000 to 9999 first.', why: 'There are 10 × 10 × 10 × 10 = 10 000 PINs, and 10 000 ÷ 50 = 200 seconds; locking the account after a few failures defeats a brute-force attack. 131 s comes from using 9⁴ instead of 10⁴, 20 s from counting only three digits, and cookies do nothing to stop guessing.' },
    ],
    written: [
      { sub: '5.1', q: 'Describe how a web page is located and displayed after a user types a URL into a web browser.', marks: 6, markScheme: ['Browser sends the domain name / URL to a DNS server', 'DNS server searches its database for the matching IP address', 'If not found, the request is passed to another DNS server', 'The IP address is returned to the browser', 'Browser sends a request to the web server at that IP address', 'Web server sends the web page / HTML files to the browser', 'Browser renders / interprets the HTML to display the page'] },
      { sub: '5.1', q: 'Explain the difference between session cookies and persistent cookies, giving a use for each.', marks: 4, markScheme: ['Session cookies are temporary / stored in memory', 'Session cookies are deleted when the browser is closed', 'Use of session cookie, e.g. storing items in an online shopping basket during a visit', 'Persistent cookies are stored on the device’s storage / hard drive', 'Persistent cookies remain until their expiry date or until deleted', 'Use of persistent cookie, e.g. remembering login details / preferences / tracking for targeted adverts'] },
      { sub: '5.2', q: 'Explain how blockchain is used to keep a secure record of digital currency transactions.', marks: 4, markScheme: ['Blockchain is a decentralised (digital) ledger', 'Copies are stored on many computers / nodes across a network', 'Each block holds transaction data and a timestamp', 'Each block has a hash and stores the hash of the previous block', 'Changing a block changes its hash so it no longer matches the next block / chain is broken', 'Altered copies do not match other copies on the network so are rejected', 'New transactions are verified by the network before being added'] },
      { sub: '5.3', q: 'Describe what is meant by phishing and pharming, and explain one way a user can protect themselves from each.', marks: 6, markScheme: ['Phishing: fake emails / messages that appear to be from a legitimate organisation', 'Phishing: contain a link to a fake website where personal data is entered and stolen', 'Protection from phishing: check spelling/tone/sender address / do not click links in unexpected emails / check the URL', 'Pharming: malicious code installed on a computer or DNS server', 'Pharming: redirects the user to a fake website even when the correct URL is typed', 'Protection from pharming: anti-malware software / check the URL and HTTPS certificate before entering details'] },
      { sub: '5.3', q: 'Describe how SSL/TLS is used to set up a secure connection between a browser and a web server.', marks: 4, markScheme: ['Browser requests a secure connection / asks the server to identify itself', 'Server sends its digital (SSL) certificate', 'Certificate contains the server’s public key', 'Browser checks the certificate is valid / authentic / issued by a trusted authority', 'If valid, a session key is agreed / browser sends acknowledgement', 'Data is then encrypted during the session'] },
      { sub: '5.3', q: 'A school wants to protect its network from hackers and malware. Explain how a firewall and anti-malware software would each help.', marks: 4, markScheme: ['Firewall monitors incoming and outgoing traffic', 'Firewall compares traffic against set rules / criteria and blocks traffic that does not meet them / blocks unauthorised access', 'Firewall can block specific IP addresses / websites', 'Anti-malware scans files / compares with a database of known malware signatures', 'Anti-malware quarantines / deletes infected files', 'Anti-malware must be updated regularly to detect new threats'] },
      { sub: '5.1', q: 'Explain the difference between the internet and the World Wide Web.', marks: 3, markScheme: ['The internet is a global network of interconnected networks / the infrastructure (cables, routers, devices)', 'The World Wide Web is a collection of websites and web pages', 'The WWW is accessed using the internet, with protocols such as HTTP/HTTPS', 'The internet also supports services that are not part of the WWW, such as email or VoIP'] },
      { sub: '5.3', q: 'A user’s online banking details were stolen by spyware that recorded their key presses. Explain what spyware is and describe two ways the user could have protected their account.', marks: 4, markScheme: ['Spyware is malware that secretly monitors / records a user’s activity, such as key presses', 'The recorded data is sent back to a third party / the hacker', 'Anti-malware / anti-spyware software scans for and removes spyware', 'Selecting characters from drop-down menus or an on-screen keyboard means key presses are not recorded', 'Two-step verification means a stolen password alone is not enough to log in', 'Not downloading files or software from untrusted sources / keeping software updated'] }
    ]
  },
  {
    id: '6', paper: 1, emoji: '🤖',
    title: 'Automated and emerging technologies',
    subtitle: 'Automated systems, robotics and artificial intelligence',
    summary: 'Computers increasingly sense, decide and act in the real world on their own. This topic covers how automated systems use sensors, microprocessors and actuators, what makes something a robot, and how artificial intelligence, expert systems and machine learning work.',
    subtopics: [
      {
        id: '6.1', title: 'Automated systems',
        objectives: [
          'Describe how sensors, microprocessors and actuators are used together in automated systems',
          'Explain the role of stored (pre-set) values and the continuous monitoring loop',
          'Describe the advantages and disadvantages of automated systems in a given scenario',
          'Apply this to scenarios in industry, transport, agriculture, weather, gaming, lighting and science'
        ],
        notes: [
          {
            h: 'Sensors, microprocessor, actuators',
            body: 'An **automated system** is a combination of hardware and software that carries out a task **without needing human intervention**. Almost all automated systems have the same three parts:\n\n- **Sensors** measure physical quantities, such as temperature, light or pressure, and send the readings as input. Analogue readings are converted to digital by an **analogue-to-digital converter (ADC)**.\n- A **microprocessor** receives the data and **compares it with stored (pre-set) values**. It decides whether any action is needed.\n- **Actuators** (motors, valves, pumps, switches) carry out the action when the microprocessor sends them a signal.\n\nThe process is a **continuous loop**: the sensors keep taking readings, so the system can react as conditions change. Because the result of the action changes the next sensor reading, this is a form of **feedback**.'
          },
          {
            h: 'Worked scenario: a smart greenhouse',
            body: 'A greenhouse keeps plants at the ideal temperature and soil moisture automatically.\n\n1. A **temperature sensor** and a **moisture sensor** continually take readings.\n2. The analogue readings are converted to digital by an ADC and sent to the **microprocessor**.\n3. The microprocessor **compares** each reading with the pre-set range (e.g. 20–26 °C, and a minimum moisture level) stored in memory.\n4. If the temperature is **below** 20 °C, it sends a signal to switch the **heater on** and to an actuator (motor) to **close the windows**.\n5. If the temperature is **above** 26 °C, it switches the heater off and sends a signal to the motor to **open the windows**.\n6. If the soil moisture is **below** the minimum, it signals an actuator to **open a valve or start a pump** to water the plants, and closes it when the level is reached.\n7. If readings are within range, no action is taken. The loop **repeats continuously**.',
            code: 'REPEAT\n  read temperature and moisture sensors\n  IF temperature < 20 THEN heater ON, close windows\n  IF temperature > 26 THEN heater OFF, open windows\n  IF moisture < minimum THEN open water valve\n  ELSE close water valve\nUNTIL system switched off'
          },
          {
            h: 'Automated systems in different areas',
            body: 'The same sensor → microprocessor → actuator pattern appears in many different fields. In each case, think about which sensors are needed, what the microprocessor compares the readings with, and what the actuators do. Typical examples:',
            table: { head: ['Area', 'Example'], rows: [
              ['Industry', 'Production lines that fill, cap and label bottles; chemical plants controlling temperature and pressure'],
              ['Transport', 'Driverless trains, self-parking cars, aircraft autopilot, adaptive cruise control'],
              ['Agriculture', 'Automatic irrigation using soil-moisture sensors; automated milking and feeding'],
              ['Weather', 'Automatic weather stations recording temperature, humidity, wind speed and rainfall day and night'],
              ['Gaming', 'Motion controllers and VR headsets using accelerometers to track movement; game hardware adjusting to player input'],
              ['Lighting', 'Street lights using light sensors; motion-activated lights in corridors and car parks'],
              ['Science', 'Automated lab equipment carrying out repeated experiments or analysing samples and logging results']
            ] }
          },
          {
            h: 'Advantages and disadvantages',
            body: '**Advantages**\n- Work **24/7** without breaks, increasing output.\n- **Faster** and more **consistent** than humans, with fewer errors caused by tiredness or distraction.\n- Respond **instantly** to changes detected by sensors.\n- Can work in **dangerous environments** (heat, chemicals, radiation), improving safety.\n- Can **reduce running costs** over time (fewer staff, efficient use of energy, water or materials).\n\n**Disadvantages**\n- **Expensive to set up**, and need ongoing maintenance by skilled technicians.\n- Can lead to **job losses** for workers whose tasks are automated.\n- A **faulty sensor** or a software bug can cause the wrong action, sometimes with serious consequences.\n- May not cope well with **unexpected situations** that were not programmed for.\n- Systems connected to networks can be **hacked**.\n- People may become over-reliant on them and lose skills.\n\nIn the exam, always link advantages and disadvantages to the **specific scenario** in the question.'
          }
        ],
        keyTerms: [
          ['Automated system', 'A combination of hardware and software that carries out a task without human intervention.'],
          ['Sensor', 'An input device that measures a physical quantity and sends the reading to the microprocessor.'],
          ['Microprocessor', 'An integrated circuit that processes the sensor data and decides what action to take.'],
          ['Actuator', 'An output device, such as a motor or valve, that performs a physical action when it receives a signal.'],
          ['Pre-set value', 'A stored value or range that the microprocessor compares sensor readings with.'],
          ['ADC', 'Analogue-to-digital converter: turns an analogue sensor signal into digital data the microprocessor can process.'],
          ['Feedback', 'When the output of a system affects its next input, allowing it to keep conditions within a set range.']
        ],
        worked: [
          {
            q: 'An automatic street light system switches lights on when it gets dark. Describe how the system works.',
            steps: [
              'A light sensor continuously measures the light level.',
              'The analogue reading is converted to digital by an ADC and sent to the microprocessor.',
              'The microprocessor compares the reading with a stored pre-set value.',
              'If the light level is below the pre-set value, the microprocessor sends a signal to switch the light on.',
              'If the light level is above the pre-set value, it sends a signal to switch the light off (or keeps it off).',
              'The process repeats continuously.'
            ],
            answer: 'Light sensor → ADC → microprocessor compares with pre-set value → signal switches lights on/off → loop repeats.'
          }
        ],
        mistakes: [
          'Saying the sensor “decides” to turn something on. The MICROPROCESSOR makes the decision; the sensor only measures.',
          'Leaving out the comparison with stored/pre-set values, which is the key processing step.',
          'Forgetting that the process repeats continuously.'
        ],
        examTips: [
          'Use the structure: sensor reads → data sent to microprocessor (via ADC) → compared with pre-set value → signal sent to actuator → repeat.',
          'Name the specific sensor (e.g. “moisture sensor”) and the specific actuator action (e.g. “motor opens the window”).'
        ]
      },
      {
        id: '6.2', title: 'Robotics',
        objectives: [
          'Explain what is meant by robotics',
          'Describe the characteristics of a robot: mechanical structure, electrical components and programmability',
          'Describe the roles of robots in industry, transport, agriculture, medicine, domestic settings and entertainment',
          'Describe the advantages and disadvantages of using robots in each area'
        ],
        notes: [
          {
            h: 'What is a robot?',
            body: '**Robotics** is the branch of computer science that deals with the **design, construction and operation of robots**.\n\nA robot has three key **characteristics**:\n\n- a **mechanical structure or framework**: the physical body, such as arms, wheels, legs or grippers, designed for the task it carries out;\n- **electrical components**: such as **sensors** to gather information about its surroundings, a **microprocessor** to process it, and **actuators** to make it move;\n- it is **programmable**: it is controlled by a program that can be changed so it can carry out different tasks.\n\nSome robots repeat the same pre-programmed actions over and over, while others use sensors and AI to make decisions and adapt to their surroundings. A device that cannot be programmed, such as a simple wind-up toy, is not a robot.'
          },
          {
            h: 'Robots in different fields',
            body: 'Robots are used wherever tasks are repetitive, need great precision, are dangerous, or are physically difficult for people. In each field, think about why a robot is better suited than a person, and what might go wrong. Typical roles include:',
            table: { head: ['Field', 'Example roles'], rows: [
              ['Industry', 'Welding and spray-painting car bodies, assembling electronics, packing and moving goods in warehouses'],
              ['Transport', 'Driverless cars and trains, delivery robots and drones'],
              ['Agriculture', 'Fruit-picking, weeding, milking cows, crop-spraying drones, monitoring crops'],
              ['Medicine', 'Assisting in precise surgery, disinfecting rooms, delivering medicines in hospitals, robotic prosthetic limbs'],
              ['Domestic', 'Robot vacuum cleaners, robot lawn mowers, pool cleaners'],
              ['Entertainment', 'Theme park rides and animatronic characters, camera robots in filming, robot toys'],
              ['Exploration / safety', 'Planetary rovers, bomb disposal, exploring deep sea or disaster zones']
            ] }
          },
          {
            h: 'Advantages and disadvantages of robots',
            body: '**Advantages**\n- Can work **continuously** without breaks, holidays or tiredness, so productivity is higher.\n- Very **accurate and consistent**: every product is made to the same standard.\n- Can work in **hazardous environments** such as extreme heat, toxic chemicals, radiation or space, keeping people safe.\n- Can do **repetitive or physically demanding** tasks, freeing people for more skilled work.\n- Lower running costs in the long term.\n\n**Disadvantages**\n- **High initial cost** to buy and set up, plus maintenance and repair costs.\n- Can cause **unemployment** where they replace human workers, though new jobs in programming and maintenance are created.\n- Can only do what they are **programmed** for, and may struggle with unexpected or non-standard situations.\n- If a robot **malfunctions** it can stop production or cause harm, and networked robots can be hacked.\n- In fields such as medicine and domestic care, some people **do not trust** robots or prefer human contact.'
          }
        ],
        keyTerms: [
          ['Robotics', 'The branch of computer science dealing with the design, construction and operation of robots.'],
          ['Robot', 'A programmable machine with a mechanical structure and electrical components that can carry out tasks automatically.'],
          ['Mechanical structure', 'The physical framework of a robot, such as arms, wheels or grippers, designed for its task.'],
          ['Programmable', 'Able to be given a set of instructions that control its actions, which can be changed.'],
          ['End effector', 'The tool attached to the end of a robot arm, such as a gripper, welder or spray gun.']
        ],
        worked: [
          {
            q: 'A farm is considering a fruit-picking robot. Give two advantages and two disadvantages for the farm.',
            steps: [
              'Advantage 1: the robot can pick fruit around the clock, so the harvest is completed faster before fruit spoils.',
              'Advantage 2: there is less need to hire seasonal workers, which can be hard to find, reducing long-term costs.',
              'Disadvantage 1: the robot is expensive to buy and maintain, which is a large investment for the farm.',
              'Disadvantage 2: it may struggle with unusual situations, e.g. damaged or oddly shaped fruit, or bad weather, and may damage soft fruit.'
            ],
            answer: 'Advantages: works continuously; reduces reliance on seasonal labour. Disadvantages: high cost; may not cope with unexpected situations or damage delicate fruit.'
          }
        ],
        mistakes: [
          'Saying all robots are humanoid or intelligent. Most industrial robots are simple arms following a fixed program.',
          'Giving generic advantages that ignore the scenario. A robot surgeon’s key advantage is precision, not “working 24/7”.'
        ],
        examTips: [
          'Learn the three characteristics exactly: mechanical structure/framework, electrical components (sensors, microprocessor, actuators), programmable.',
          'Make each advantage/disadvantage specific to the field in the question.'
        ]
      },
      {
        id: '6.3', title: 'Artificial intelligence',
        objectives: [
          'Explain what is meant by artificial intelligence (AI)',
          'Describe the main characteristics of AI: collection of data and rules, ability to reason, and the ability to learn and adapt',
          'Describe the components of an expert system: knowledge base, rule base, inference engine and interface',
          'Describe how an expert system is used to reach a conclusion',
          'Explain what machine learning is and give examples'
        ],
        notes: [
          {
            h: 'What is artificial intelligence?',
            body: '**Artificial intelligence (AI)** is the branch of computer science concerned with making computers **simulate intelligent human behaviour**, such as making decisions, recognising speech or images, and solving problems.\n\nThe main **characteristics** of AI are:\n\n- a **collection of data** and the **rules** for using that data;\n- the **ability to reason**: to use the data and rules to draw logical conclusions or make predictions;\n- in more advanced systems, the **ability to learn and adapt**: to change its own rules or data based on experience and new information, improving its performance over time.\n\nExamples of AI in everyday life include voice assistants, face recognition to unlock phones, recommendation systems on streaming platforms, chatbots, navigation apps predicting traffic, and spam filters.'
          },
          {
            h: 'Expert systems',
            body: 'An **expert system** is an AI program that **imitates the knowledge and decision-making of a human expert** in a particular field. Uses include medical diagnosis, diagnosing faults in car engines, giving financial advice, identifying plants or animals and prospecting for minerals. It has four main parts:\n\n- **Knowledge base**: a database of **facts** about the subject, gathered from human experts.\n- **Rule base**: a set of **rules**, usually in the form IF … THEN …, that state how the facts relate to each other.\n- **Inference engine**: the part that **reasons**. It applies the rules in the rule base to the facts in the knowledge base and the user’s answers, decides which question to ask next, and **reaches conclusions**.\n- **Interface**: the **user interface** where the user answers questions and is shown the conclusion, often with a probability and an explanation of how it was reached.',
            code: 'Rule base example (car fault):\nIF engine will not start AND lights do not work\n   THEN battery is flat\nIF engine will not start AND lights work AND fuel gauge = empty\n   THEN out of fuel'
          },
          {
            h: 'How an expert system is used',
            body: '1. The **interface** asks the user a question, often with yes/no or multiple-choice answers.\n2. The user’s answer is passed to the **inference engine**.\n3. The inference engine searches the **knowledge base**, using the **rule base**, to decide what to ask next.\n4. Questions continue until the inference engine can reach a **conclusion**.\n5. The conclusion (e.g. a possible diagnosis) is displayed through the interface, often with the **probability** that it is correct and the **reasoning** used.\n\n**Advantages**: gives consistent answers; available at any time; can hold the knowledge of many experts; can be used by non-experts; provides an explanation. **Disadvantages**: only as good as the data and rules entered by experts; expensive to set up and keep up to date; lacks human common sense and empathy; users may trust it too much.'
          },
          {
            h: 'Machine learning',
            body: '**Machine learning** is a type of AI in which a program **automatically adapts its own processes and/or data** as it is used, so that its performance improves, **without being explicitly reprogrammed** by a person.\n\nThe program is given large amounts of data (training data) and finds **patterns** in it. It uses these patterns to make predictions or decisions about new data. When it gets feedback on whether it was right, it **adjusts** itself.\n\nExamples:\n- an **email spam filter** that improves as users mark messages as spam or not spam;\n- **recommendation systems** that learn which films or products a user is likely to enjoy;\n- **image and speech recognition** that becomes more accurate with more examples;\n- **fraud detection** that spots unusual card payments.\n\nThe difference from a basic expert system is that an expert system’s rules are written by humans and stay the same until changed, while a machine learning system **changes its own rules from experience**.'
          }
        ],
        keyTerms: [
          ['Artificial intelligence (AI)', 'A branch of computer science dealing with computer systems that simulate intelligent human behaviour.'],
          ['Expert system', 'An AI system that uses a knowledge base and rules to imitate the decision-making of a human expert in a specific field.'],
          ['Knowledge base', 'The database of facts in an expert system, gathered from human experts.'],
          ['Rule base', 'The set of rules (often IF…THEN) used to apply the facts in the knowledge base.'],
          ['Inference engine', 'The part of an expert system that applies the rules to the facts and user input to reach conclusions.'],
          ['Interface', 'The part of an expert system that lets the user enter data and see questions and results.'],
          ['Machine learning', 'A type of AI where a program automatically adapts its own processes and/or data to improve, without being reprogrammed.'],
          ['Training data', 'The data given to a machine learning program so it can find patterns.']
        ],
        worked: [
          {
            q: 'A doctor uses an expert system to help diagnose a patient. Describe how the expert system produces a diagnosis.',
            steps: [
              'The interface asks the doctor questions about the patient’s symptoms.',
              'The doctor enters the answers through the interface.',
              'The inference engine applies the rules in the rule base to the facts in the knowledge base and the answers given.',
              'Based on the answers, the inference engine chooses the next relevant question.',
              'When it has enough information, the inference engine reaches a conclusion.',
              'The interface displays the possible diagnosis, with a probability and an explanation of the reasoning.'
            ],
            answer: 'Interface collects symptoms → inference engine applies rule base to knowledge base → further questions → diagnosis shown with probability and explanation.'
          }
        ],
        mistakes: [
          'Mixing up the knowledge base (facts) and the rule base (IF…THEN rules that use the facts).',
          'Saying the expert system “learns” on its own. A basic expert system does not; that is machine learning.',
          'Describing AI as “a robot”. AI is software; a robot may or may not use AI.'
        ],
        examTips: [
          'For expert systems, name all four components and give the role of each, especially the inference engine.',
          'For machine learning, the key phrase is that the program adapts its own processes/data automatically, without being reprogrammed.'
        ]
      }
    ],
    questions: [
      { sub: '6.1', q: 'The greenhouse algorithm shown runs once with a temperature reading of 27 °C and soil moisture above the minimum. Which actions result?', code: 'REPEAT\n  read temperature and moisture sensors\n  IF temperature < 20 THEN heater ON, close windows\n  IF temperature > 26 THEN heater OFF, open windows\n  IF moisture < minimum THEN open water valve\n  ELSE close water valve\nUNTIL system switched off', options: ['Heater on, windows closed, water valve closed', 'Heater off, windows opened, water valve opened', 'Heater off, windows opened, water valve closed', 'Heater off, windows closed, water valve closed'], correct: 2, hint: 'Check each IF in turn. Which conditions are true for 27 °C and moisture above the minimum?', why: '27 > 26, so the heater is switched off and the windows opened; moisture is not below the minimum, so the ELSE closes the water valve. Opening the valve would need moisture below the minimum, and closing the windows only happens below 20 °C.' },
      { sub: '6.1', q: 'A temperature sensor outputs a continuously varying voltage. Why must an ADC sit between the sensor and the microprocessor?', options: ['The microprocessor can only process digital data, not analogue signals', 'The ADC compares each reading with the pre-set values before sending it', 'The ADC stores the readings so the actuator can act on them later on', 'The ADC turns the microprocessor’s output signal into motor movement'], correct: 0, hint: 'What kind of signal does the sensor give, and what kind can the microprocessor use?', why: 'An analogue-to-digital converter turns the analogue sensor signal into digital data the microprocessor can process. Comparing with pre-set values is the microprocessor’s job, and moving a motor is done by an actuator.' },
      { sub: '6.1', q: 'In the greenhouse algorithm shown, the windows were opened at 28 °C. On a later loop the temperature reads 24 °C. What does the system do, and what is this an example of?', code: 'REPEAT\n  read temperature and moisture sensors\n  IF temperature < 20 THEN heater ON, close windows\n  IF temperature > 26 THEN heater OFF, open windows\n  IF moisture < minimum THEN open water valve\n  ELSE close water valve\nUNTIL system switched off', options: ['Closes the windows, as 24 is below 26; this is feedback', 'Turns the heater on, as 24 is below 26; this is feedback', 'Stops the loop, as the target is reached; this is an ADC', 'No temperature action, as 24 is in range; this is feedback'], correct: 3, hint: 'Look for an IF that is true when the temperature is 24.', why: 'Neither temperature condition (< 20 or > 26) is true at 24, so no heater or window action is taken; the earlier action changed the next reading, which is feedback. Windows only close and the heater only turns on below 20, and the loop never stops on its own.' },
      { sub: '6.1', q: 'A hospital pharmacy uses an automated system to count and pack patients’ tablets. Which is a disadvantage of this system?', options: ['It can pack prescriptions 24 hours a day without breaks', 'A faulty sensor could cause the wrong dose to be packed', 'It packs each dose more consistently than tired staff', 'It responds instantly to each new order that is received'], correct: 1, hint: 'Three of these are advantages; link the disadvantage to this scenario.', why: 'A faulty sensor or software bug can cause the wrong action, which here means a patient gets the wrong dose. Working 24/7, consistency and instant response are all advantages of automated systems.' },
      { sub: '6.1', q: 'A car park light must switch on only when it is dark AND someone is moving nearby. Which sensors does the system need?', options: ['A light sensor and a temperature sensor only', 'A light sensor and a motion (infrared) sensor', 'A motion (infrared) sensor and a humidity sensor', 'A pressure sensor and a soil moisture sensor'], correct: 1, hint: 'One sensor for each of the two conditions.', why: 'Darkness is detected by a light sensor and movement by a motion (infrared) sensor, so both are needed for the AND condition. Temperature, humidity, pressure and moisture do not measure either condition.' },
      { sub: '6.1', q: 'A bottling line must stop filling each bottle at 500 ml. Which sequence is correct?', options: ['Level sensor compares with 500 → ADC → microprocessor → valve closes', 'Level sensor reads → microprocessor → ADC compares with 500 → valve closes', 'Level sensor reads → ADC → valve compares with 500 → microprocessor closes', 'Level sensor reads → ADC → microprocessor compares with 500 → valve closes'], correct: 3, hint: 'Only one component compares readings with stored values.', why: 'The sensor measures, the ADC converts the reading to digital, the microprocessor compares it with the pre-set 500 ml, and an actuator (the valve) acts. Sensors and actuators never do the comparing, and the ADC comes before the microprocessor.' },
      { sub: '6.1', q: 'A student writes: “The infrared sensor opens the supermarket doors.” Why is this wrong?', options: ['The sensor only sends data; the microprocessor signals a motor to open them', 'The sensor only sends data; the ADC decides when the motor opens the doors', 'The sensor only opens the doors if the microprocessor is switched off', 'The motor is the sensor here, as it detects and opens in a single step'], correct: 0, hint: 'Separate the jobs: measuring, deciding and acting.', why: 'A sensor is an input device that sends readings; the microprocessor decides and sends a signal to an actuator, such as a motor, which opens the doors. The ADC only converts signals, and a motor is an actuator, not a sensor.' },
      { sub: '6.1', q: 'Which advantage best applies to an automated weather station on a remote mountain?', options: ['It avoids job losses, as staff still visit to take the readings', 'It never needs maintenance, as it has no moving parts at all', 'It records data day and night without anyone travelling there', 'It copes better than people with events it was not set up for'], correct: 2, hint: 'Link the advantage to the words “remote” and “weather”.', why: 'Automatic weather stations record readings 24/7 without people, which matters most in a remote place. Automated systems still need maintenance, may cause job losses rather than avoid them, and cope poorly with situations they were not programmed for.' },
      { sub: '6.2', q: 'Using the three characteristics of a robot, which device is NOT a robot?', options: ['A robot vacuum cleaner with bump sensors and wheels', 'A welding arm on a car production line that can be reprogrammed', 'A planetary rover run by a program uploaded from Earth', 'A wind-up toy car that always drives in a straight line'], correct: 3, hint: 'Check each device for a mechanical structure, electrical components and being programmable.', why: 'A wind-up toy has a mechanical structure but no electrical components and cannot be programmed, so it is not a robot. The vacuum cleaner, welding arm and rover all have a structure, electrical components such as sensors and motors, and a changeable program.' },
      { sub: '6.2', q: 'Which pair gives a correct advantage AND a correct disadvantage of using robots to spray-paint car bodies?', options: ['Adv: copes with unexpected faults; Dis: needs regular breaks', 'Adv: creates painter jobs; Dis: paint quality varies more', 'Adv: even finish, no fume exposure; Dis: high set-up cost', 'Adv: no maintenance needed; Dis: unsafe in hazardous areas'], correct: 2, hint: 'Both halves of the answer must be true.', why: 'Robots paint consistently and keep workers away from harmful fumes, but are expensive to buy and set up. Robots struggle with unexpected situations, need no breaks, tend to replace painters, need maintenance and are well suited to hazardous areas.' },
      { sub: '6.2', q: 'A hospital uses a robot arm to assist with keyhole surgery. Which is a valid disadvantage?', options: ['Its movements are less precise and steady than a human hand', 'Some patients may not trust a robot and prefer a human surgeon', 'It must be rebuilt, not reprogrammed, to do a new procedure', 'It becomes tired during long operations, leading to errors'], correct: 1, hint: 'Three options describe the opposite of what robots are like.', why: 'In medicine some people do not trust robots or prefer human contact, which is a real disadvantage. Surgical robots are used precisely because they are very accurate, they are programmable, and they do not get tired.' },
      { sub: '6.2', q: 'A factory switches its robots from welding car doors to welding bonnets without buying new robots. Which characteristic makes this possible?', options: ['They are programmable, so a new program can be loaded', 'They have sensors, so they detect the new part by themselves', 'They have a mechanical structure built for one fixed task', 'They use AI, so every robot learns any new task on its own'], correct: 0, hint: 'What can be changed without changing the hardware?', why: 'A robot is programmable: its program can be changed so it carries out a different task. Sensors gather information but do not set the task, a structure built for one fixed task would prevent the change, and robots do not need AI.' },
      { sub: '6.2', q: 'Which statement about robots and employment is most accurate?', options: ['They can replace some workers but create jobs in programming and repair', 'They create no new jobs at all, because robots also repair other robots', 'They never replace any workers, because a person must watch every robot', 'They only replace workers in hospitals, never in factories or farming'], correct: 0, hint: 'Robots affect jobs in two directions.', why: 'Robots can cause unemployment where they replace human workers, but new jobs are created in programming and maintenance. The other statements are absolute claims that the notes contradict.' },
      { sub: '6.2', q: 'Which agricultural device has all three characteristics of a robot?', options: ['A spreadsheet that predicts the harvest from rainfall figures', 'A programmable fruit-picker with a camera, gripper and motors', 'A hand-operated seed drill pulled along behind a tractor', 'A soil-moisture sensor that logs its readings to a website'], correct: 1, hint: 'It needs a body, electrical parts and a program.', why: 'The fruit-picker has a mechanical structure (gripper), electrical components (camera, motors) and is programmable. A spreadsheet has no body, a hand-operated drill has no electrical parts or program, and a lone sensor has no mechanical structure or actuators.' },
      { sub: '6.2', q: 'A warehouse robot follows a painted line and repeats exactly the same route all day. Which statement is correct?', options: ['It is not a robot, as it cannot learn or adapt by itself', 'It is an expert system, as it uses rules to make choices', 'It is a robot even without AI, as it follows a program', 'It is not a robot, as it has no human-like body or arms'], correct: 2, hint: 'Check the three characteristics; is AI one of them?', why: 'Some robots simply repeat pre-programmed actions; AI is not one of the three characteristics, so it is still a robot. Robots do not need a human shape, and an expert system is AI software, not a machine that moves.' },
      { sub: '6.3', q: 'In a car-fault expert system, which part decides which question to ask the user next?', options: ['The rule base only', 'The knowledge base', 'The user interface', 'The inference engine'], correct: 3, hint: 'Which part does the reasoning?', why: 'The inference engine applies the rules to the facts and the user’s answers and decides what to ask next. The rule base and knowledge base only store rules and facts, and the interface just displays the question it is given.' },
      { sub: '6.3', q: 'In a car-fault expert system, where is each item stored? (i) facts about engine parts gathered from mechanics; (ii) IF engine will not start AND lights do not work THEN battery is flat', options: ['(i) rule base; (ii) knowledge base', '(i) knowledge base; (ii) inference engine', '(i) knowledge base; (ii) rule base', '(i) interface; (ii) rule base'], correct: 2, hint: 'One part stores facts, another stores IF … THEN statements.', why: 'Facts gathered from experts are kept in the knowledge base, and IF … THEN rules are kept in the rule base. The inference engine applies the rules but does not store them, and the interface only handles input and output.' },
      { sub: '6.3', q: 'A chess program chooses moves using a fixed set of rules written by programmers, and the rules never change however many games it plays. Which AI characteristic does it lack?', options: ['A collection of data and rules', 'The ability to reason logically', 'A way of showing its decisions', 'The ability to learn and adapt'], correct: 3, hint: 'It already has rules and uses them to choose moves.', why: 'Since its rules never change with experience, it lacks the ability to learn and adapt. It does have data and rules, and it reasons with them to choose a move; displaying output is not one of the AI characteristics.' },
      { sub: '6.3', q: 'Which system is the best example of machine learning?', options: ['A card-fraud checker that adjusts its patterns after each confirmed fraud', 'A car-fault expert system whose rules are updated by engineers each year', 'A thermostat that switches heating on below a fixed pre-set temperature', 'A spam filter that blocks any email containing words from a fixed list'], correct: 0, hint: 'Who changes the rules: a person, or the program itself?', why: 'Machine learning adapts its own processes or data from feedback without being reprogrammed, as the fraud checker does. The expert system is changed by people, and the thermostat and fixed-list filter never change their rules.' },
      { sub: '6.3', q: 'Put these steps in order: P the inference engine applies the rules to the answer; Q the interface shows a conclusion with a probability; R the interface asks a question; S the user enters an answer.', options: ['S, R, P, Q', 'R, S, P, Q', 'R, P, S, Q', 'P, R, S, Q'], correct: 1, hint: 'The system has to ask before the user can answer.', why: 'The interface asks a question (R), the user answers (S), the inference engine uses the rules and knowledge base on that answer (P), and once it can reach a conclusion it is shown with a probability (Q). The inference engine cannot work on an answer that has not been given.' },
      { sub: '6.3', q: 'A clinic introduces a medical expert system. Which of these is a disadvantage?', options: ['It gives the same diagnosis whenever the same symptoms are entered', 'It lacks common sense, so it may miss what a doctor would notice', 'It can explain the reasoning that it used to reach a diagnosis', 'It can be used by staff who are not medical experts themselves'], correct: 1, hint: 'Three of these are listed as advantages of expert systems.', why: 'Expert systems lack human common sense and empathy, so they can miss things a doctor would pick up. Consistent answers, explaining their reasoning and being usable by non-experts are all advantages.' },
      { sub: '6.3', q: 'In a medical expert system, which part stores the rule IF fever AND rash THEN possible measles, and which part applies it?', options: ['Rule base stores it; inference engine applies it', 'Inference engine stores it; rule base applies it', 'Knowledge base stores it; interface applies it', 'Rule base stores it; knowledge base applies it'], correct: 0, hint: 'IF … THEN statements live in one part; reasoning happens in another.', why: 'IF … THEN rules are stored in the rule base, and the inference engine applies them to the facts and the user’s answers. The second option swaps the two, and the knowledge base and interface store facts and handle input/output respectively.' },
      { sub: '6.3', q: 'Which statement correctly contrasts a basic expert system with a machine learning system?', options: ['ML rules are human-written and fixed; expert systems change their own', 'Both change their own rules, but only ML has a knowledge base of facts', 'Neither uses data; both rely only on IF … THEN rules from programmers', 'Expert system rules are human-written and fixed; ML changes its own'], correct: 3, hint: 'Who changes the rules in each system?', why: 'An expert system’s rules are written by humans and stay the same until a person changes them, while a machine learning system changes its own rules from experience. The second option reverses this, and both systems rely on data.' },
    ],
    written: [
      { sub: '6.1', q: 'A factory uses an automated system to keep the temperature of a chemical tank between 40 °C and 45 °C. Explain how the system works.', marks: 6, markScheme: ['Temperature sensor measures / takes readings of the tank temperature', 'Readings converted from analogue to digital using an ADC', 'Data sent to the microprocessor', 'Microprocessor compares the reading with the stored / pre-set values (40 °C and 45 °C)', 'If below 40 °C, microprocessor sends a signal to an actuator to switch the heater on', 'If above 45 °C, microprocessor sends a signal to switch the heater off / turn on cooling', 'If within range, no action is taken', 'Process repeats continuously'] },
      { sub: '6.1', q: 'A city is introducing driverless buses. Describe two advantages and two disadvantages of this automated system.', marks: 4, markScheme: ['Advantage: fewer accidents caused by human error, e.g. tiredness / distraction', 'Advantage: can run continuously / more frequently without driver shifts', 'Advantage: lower long-term staffing costs / more efficient driving reduces fuel use', 'Disadvantage: expensive to develop, install and maintain', 'Disadvantage: bus drivers may lose their jobs', 'Disadvantage: sensor faults / software errors / hacking could cause accidents', 'Disadvantage: may not cope with unexpected situations / passengers may not trust them'] },
      { sub: '6.2', q: 'Describe the three main characteristics of a robot.', marks: 3, markScheme: ['Mechanical structure / framework designed for its task, e.g. arms, wheels, grippers', 'Electrical components, e.g. sensors, microprocessor, actuators / motors', 'Programmable: controlled by a program that can be changed'] },
      { sub: '6.2', q: 'A hospital is considering using robots to assist surgeons. Explain two advantages and one disadvantage.', marks: 3, markScheme: ['Advantage: greater precision / steadier movements than a human hand', 'Advantage: smaller incisions so faster patient recovery', 'Advantage: does not get tired during long operations', 'Disadvantage: very expensive to buy and maintain / surgeons need training', 'Disadvantage: a malfunction during surgery could harm the patient', 'Disadvantage: patients may not trust robots'] },
      { sub: '6.3', q: 'Describe the purpose of each component of an expert system.', marks: 4, markScheme: ['Knowledge base: stores facts about the subject, gathered from experts', 'Rule base: stores the rules (IF…THEN) used to apply the facts', 'Inference engine: applies the rules to the knowledge base and user input to reach conclusions / decides the next question', 'Interface: allows the user to enter data / answer questions and displays the results and explanations'] },
      { sub: '6.3', q: 'Explain what is meant by machine learning, using an example.', marks: 3, markScheme: ['A type of AI / program that can automatically adapt its own processes and/or data', 'Without being explicitly reprogrammed by a person', 'Learns from experience / finds patterns in (training) data to improve performance', 'Example, e.g. a spam filter learning from emails marked as spam / recommendation system / image recognition'] },
      { sub: '6.2', q: 'A warehouse uses robots to move goods along aisles. Describe how a robot can use sensors, a microprocessor and actuators to avoid colliding with people.', marks: 4, markScheme: ['A sensor (e.g. infrared / ultrasonic / proximity) continuously measures the distance to objects ahead', 'Readings are converted to digital by an ADC and sent to the microprocessor', 'The microprocessor compares the distance with a stored minimum safe value', 'If the distance is below the stored value, the microprocessor sends signals to actuators (motors) to stop or change direction', 'If it is safe, the robot continues on its programmed route', 'The process repeats continuously while the robot is moving'] },
      { sub: '6.3', q: 'Describe how a car mechanic could use an expert system to find out what is wrong with a car.', marks: 5, markScheme: ['The user interface asks the mechanic questions about the symptoms', 'The mechanic enters answers, e.g. by choosing from a list or yes/no options', 'The inference engine applies the rules in the rule base to the facts in the knowledge base and the answers', 'The inference engine decides which question to ask next', 'The system outputs a likely fault and suggested repair, often with a probability', 'The explanation system shows how the conclusion was reached'] }
    ]
  }
];

// more written questions, added after each topic's own (saved marks are kept by position)
for (const t of PAPER1) t.written.push(...(MORE_P1[t.id] || []));
