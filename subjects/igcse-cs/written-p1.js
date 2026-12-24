// More written questions for Paper 1 (topics 1 to 6), added to the end of each topic's list in content-p1.js.
// Saved marks are keyed by topic and position: only ever add at the END of a topic's list, never move or delete.
// q(section, marks, question, mark points, model answer, {table, circuit, code}):
//   - as many points as marks, or a longer list where the question asks for "any" of them
//   - " / " separates alternatives in a point; "Row “label”: answer" and "Name column: a, b, c" are read exactly
//   - an empty cell ('') in a table is a box to fill in (question-parts.js)
// tests/cs-written.test.mjs marks every model answer (full marks) and a wrong answer (few), and works out the numbers.
const q = (sub, marks, text, markScheme, model, more = {}) => ({sub, q: text, marks, markScheme, model, ...more});

export const MORE_P1 = {
  1: [
    q('1.1', 3, 'An error code is shown on a screen as the hexadecimal number 3FA. (a) Convert 3FA to 12-bit binary. (b) Convert 3FA to denary. Show your working.', [
      '(a) 0011 1111 1010 (one group of 4 bits for each hexadecimal digit)',
      '(b) Working: 3 × 256 = 768 and 15 × 16 = 240',
      '(b) 768 + 240 + 10 = 1018',
    ], '(a) 3 = 0011, F = 1111, A = 1010, so 3FA = 0011 1111 1010\n(b) 3 × 256 = 768, 15 × 16 = 240, 10 × 1 = 10\n768 + 240 + 10 = 1018'),
    q('1.1', 4, '(a) Add the 8-bit binary numbers 01101101 and 10110110. Show the carries, and give the 8-bit result that is stored. (b) State the name of the error that occurs and explain why it happens.', [
      '(a) 00100011 (is stored in the 8 bits)',
      '(a) A carry of 1 is left over from the leftmost column / there is a carry out of the most significant bit / the full sum is the 9-bit number 100100011',
      '(b) Overflow (error)',
      '(b) The sum is 291, which is greater than 255, the largest value 8 bits can hold / the sum needs 9 bits',
    ], '(a) 01101101 + 10110110 = 100100011. A carry of 1 is left over from the leftmost column, so the 8 bits stored are 00100011.\n(b) This is an overflow error. 109 + 182 = 291, which is greater than 255, the largest value that 8 bits can hold.'),
    q('1.1', 3, 'A freezer controller stores temperatures as 8-bit two’s complement numbers. (a) State the lowest and highest temperatures it can store. (b) The register holds 11110110. Work out the temperature in denary.', [
      '(a) Lowest value is −128',
      '(a) Highest value is 127',
      '(b) −128 + 64 + 32 + 16 + 4 + 2 = −10',
    ], '(a) The lowest value is −128 (10000000) and the highest value is 127 (01111111).\n(b) −128 + 64 + 32 + 16 + 4 + 2 = −10'),
    q('1.1', 4, 'An 8-bit register holds 00010110. (a) Show the contents after a logical left shift of 2 places. (b) State the effect of this shift on the denary value. (c) The original value 00010110 is shifted left 4 places instead. Show the result, and explain why it is not the correct answer to 22 × 16.', [
      '(a) 01011000',
      '(b) The value is multiplied by 4 / multiplies the value by 4 / the value is four times as large',
      '(c) 01100000',
      '(c) A 1 is shifted out of the left end and lost / a bit is lost / the answer 352 is greater than 255 (so it does not fit in 8 bits) / the answer needs more than 8 bits',
    ], '(a) 01011000\n(b) The value is multiplied by 4 (22 becomes 88).\n(c) 01100000, which is 96. 22 × 16 = 352, which is greater than 255, so it does not fit in 8 bits: a 1 is shifted out of the left end and lost.'),
    q('1.2', 4, 'A recording studio changes the sample resolution of its recordings from 8 bits to 16 bits. The sample rate stays the same. (a) State what is meant by sample resolution. (b) Explain the effect of the change on the quality of the recording and on the file size.', [
      '(a) The number of bits used to store each sample / how many bits each sample uses',
      '(b) More bits give more amplitude levels / more possible values for each sample',
      '(b) The recording is closer to the original sound / the sound is more accurate / the quality is better',
      '(b) The file size doubles / the file is larger because each sample needs more bits',
    ], '(a) Sample resolution is the number of bits used to store each sample.\n(b) With 16 bits there are more amplitude levels, so each sample is stored more accurately and the recording is closer to the original sound. The file size doubles, because each sample now uses twice as many bits.'),
    q('1.2', 3, 'The artwork for a game uses exactly 20 different colours. (a) State the smallest colour depth, in bits, that can be used. (b) Explain your answer.', [
      '(a) 5 (bits)',
      '(b) 4 bits give only 16 colours (which is not enough)',
      '(b) 5 bits give 32 colours (so every colour can have its own code)',
    ], '(a) 5 bits\n(b) 4 bits give only 2^4 = 16 colours, which is not enough. 5 bits give 2^5 = 32 colours, so each of the 20 colours can have its own binary code.'),
    q('1.2', 4, 'A photographer saves a photo again with twice as many pixels across and twice as many pixels down. The colour depth does not change. (a) State what is meant by image resolution. (b) State what happens to the file size. (c) Give one benefit and one drawback of the higher resolution.', [
      '(a) Resolution is the number of pixels in the image / the number of pixels wide by the number of pixels high',
      '(b) The file size is multiplied by 4 (or is quadrupled) / the size becomes 4 times as large (as before) / it is 4 times bigger',
      '(c) Benefit: the image has more detail / is sharper / can be enlarged without looking pixelated',
      '(c) Drawback: the file takes more storage (space) / the file is larger / takes longer to upload or download',
    ], '(a) Resolution is the number of pixels in the image, given as pixels wide by pixels high.\n(b) There are 2 × 2 = 4 times as many pixels, so the file size is multiplied by 4.\n(c) The image has more detail, so it can be enlarged without looking pixelated. However, the file takes more storage space and takes longer to download.'),
    q('1.3', 4, 'One row of a simple image is stored as the pixels WWWWWWBBBWWWWRRRRR, where each letter is one byte. Run-length encoding (RLE) stores each run as a count (1 byte) and a colour (1 byte). (a) Show the row after RLE. (b) Work out how many bytes the row uses before and after RLE. (c) Explain why RLE would not work well on a photograph.', [
      '(a) 6W 3B 4W 5R',
      '(b) 18 bytes before',
      '(b) 8 bytes after',
      '(c) Neighbouring pixels in a photograph are rarely the same colour / there are few long runs of repeated pixels, so RLE saves little or makes the file larger',
    ], '(a) 6W 3B 4W 5R\n(b) Before RLE there are 18 pixels, so 18 bytes before. After RLE there are 4 runs of 2 bytes each, so 8 bytes after.\n(c) Neighbouring pixels in a photograph are rarely the same colour, so there are few long runs and the file could even become larger.'),
    q('1.3', 3, 'A camera has a 32 GiB memory card. Each photo uses 8 MiB. (a) Calculate how many photos the card can hold. Show your working. (b) State the size of one photo in KiB.', [
      '(a) 32 × 1024 = 32 768 MiB',
      '(a) 32 768 ÷ 8 = 4096 photos',
      '(b) 8 × 1024 = 8192 KiB',
    ], '(a) 32 × 1024 = 32768 MiB. 32768 ÷ 8 = 4096 photos.\n(b) 8 × 1024 = 8192 KiB'),
  ],
  2: [
    q('2.1', 4, 'A keyboard is connected to a computer with a USB cable. (a) State whether USB uses serial or parallel transmission, and what this means. (b) Give two benefits of connecting the keyboard by USB.', [
      '(a) Serial transmission',
      '(a) One bit at a time / bits are sent one after another along a single wire',
      '(b) The device is detected automatically / the driver is loaded automatically',
      '(b) The connector only fits one way, so it cannot be plugged in wrongly',
      '(b) The cable also supplies power to the keyboard',
      '(b) USB is a standard, so the keyboard works with many computers / most computers have a USB port',
    ], '(a) USB uses serial transmission: bits are sent one at a time over a single wire.\n(b) The keyboard is detected automatically and its driver is loaded. The cable also supplies power to the keyboard, so it needs no battery.'),
    q('2.1', 3, 'Complete the table to show the direction of data transmission in each situation. Use simplex, half-duplex or full-duplex.', [
      'Row “Mouse to computer”: simplex',
      'Row “Pair of walkie-talkies”: half-duplex',
      'Row “Telephone call”: full-duplex',
    ], 'Situation   Direction\nMouse to computer   simplex\nPair of walkie-talkies   half-duplex\nTelephone call   full-duplex', {
      table: {head: ['Situation', 'Direction'], rows: [['Mouse to computer', ''], ['Pair of walkie-talkies', ''], ['Telephone call', '']]},
    }),
    q('2.2', 4, 'Bytes 1 to 4 were sent with a parity byte, using an even parity block check. The table shows what was received. One bit changed during transmission. (a) Identify the byte that contains the error. (b) Identify the column that contains the error. (c) Explain how you found the bit, and state the correct value of that byte.', [
      '(a) Byte 3 has the error',
      '(b) The error is in column 5',
      '(c) That row and that column each have an odd number of 1s',
      '(c) Byte 3 should be 11000011',
    ], '(a) Byte 3 has the error.\n(b) The error is in column 5.\n(c) Even parity means every row and column should have an even number of 1s. The row for byte 3 and column 5 each have an odd number of 1s, so the bit where they cross is wrong. Byte 3 should be 11000011.', {
      table: {head: ['', '1', '2', '3', '4', '5', '6', '7', '8'], rows: [
        ['Byte 1', '0', '1', '1', '0', '1', '0', '0', '1'],
        ['Byte 2', '1', '0', '1', '0', '0', '1', '1', '0'],
        ['Byte 3', '1', '1', '0', '0', '1', '0', '1', '1'],
        ['Byte 4', '0', '0', '1', '1', '1', '1', '0', '0'],
        ['Parity byte', '0', '0', '1', '1', '0', '0', '0', '0']]},
    }),
    q('2.2', 4, 'Describe how a checksum is used to find out whether a block of data was changed during transmission.', [
      'The sender calculates a value from the data using an algorithm',
      'The checksum is sent with the data',
      'The receiver calculates the checksum again from the received data using the same algorithm',
      'The two values are compared, and if they are different an error has occurred / if they do not match there is an error',
    ], 'The sender calculates a value from the block of data using an agreed algorithm. The checksum is sent with the data. The receiver calculates the checksum again from the data it received, using the same algorithm. The two values are compared: if they are different, an error has occurred and the data is sent again.'),
    q('2.2', 3, 'Describe how an echo check works, and give one drawback of using it.', [
      'The receiver sends a copy of the data back to the sender',
      'The sender compares it with the original data (any difference means there was an error) / the sender checks that it is the same as the data sent',
      'Drawback: the data is sent twice, so it takes longer / the error may have happened on the way back, so you cannot tell where it happened',
    ], 'The receiver sends a copy of the data back to the sender. The sender compares it with the original data; if there is a difference, there was an error. A drawback is that all the data is sent twice, so transmission takes longer. You also cannot tell whether the error happened on the way there or on the way back.'),
    q('2.2', 3, 'A ticket code has four digits and a check digit. Multiply the first digit by 5, the second by 4, the third by 3 and the fourth by 2, and add the results. Divide the total by 11 and subtract the remainder from 11 to give the check digit. (a) Calculate the check digit for the code 3718. Show your working. (b) A clerk types the code as 3781, with the same check digit. Explain how the error is found.', [
      '(a) Total: 3 × 5 + 7 × 4 + 1 × 3 + 8 × 2 = 62',
      '(a) The remainder is 7, so the check digit is 11 − 7 = 4',
      '(b) The check digit is calculated again from the digits typed (it gives 8), and it does not match the one entered, so the code is rejected / the check digit for 3781 is 8, which is different from 4',
    ], '(a) 3 × 5 + 7 × 4 + 1 × 3 + 8 × 2 = 15 + 28 + 3 + 16 = 62. 62 ÷ 11 = 5 remainder 7. 11 − 7 = 4, so the check digit is 4.\n(b) The computer calculates the check digit again from the digits typed. 3781 gives 8, which does not match the 4 that was entered, so the code is rejected as an error.'),
    q('2.3', 4, 'A shop encrypts card payments before sending them over the internet. (a) Explain the terms plaintext and ciphertext. (b) Explain why encryption does not stop the data from being intercepted, but still protects the customer.', [
      '(a) Plaintext is the original data before it is encrypted',
      '(a) Ciphertext is the data after encryption / the scrambled data',
      '(b) A hacker can still copy or capture the data while it is being sent / the data can still be intercepted / encryption does not stop someone copying it',
      '(b) The data cannot be understood without the decryption key',
    ], '(a) Plaintext is the original data before it is encrypted. Ciphertext is the scrambled data after encryption.\n(b) A hacker can still capture the data while it is being sent. However, the ciphertext cannot be understood without the decryption key, so the card details stay secret.'),
  ],
  3: [
    q('3.1', 5, 'Complete the table by naming the register that matches each description. Each register is part of the CPU.', [
      'Row “Holds the address of the next instruction”: PC / program counter',
      'Row “Holds the address of the memory location being read or written”: MAR / memory address register',
      'Row “Holds the data or instruction just read from memory”: MDR / memory data register',
      'Row “Holds the instruction being decoded”: CIR / current instruction register',
      'Row “Holds the result of a calculation from the ALU”: ACC / accumulator',
    ], 'Description   Register\nHolds the address of the next instruction   PC\nHolds the address of the memory location being read or written   MAR\nHolds the data or instruction just read from memory   MDR\nHolds the instruction being decoded   CIR\nHolds the result of a calculation from the ALU   ACC', {
      table: {head: ['Description', 'Register'], rows: [['Holds the address of the next instruction', ''], ['Holds the address of the memory location being read or written', ''], ['Holds the data or instruction just read from memory', ''], ['Holds the instruction being decoded', ''], ['Holds the result of a calculation from the ALU', '']]},
    }),
    q('3.1', 4, 'Two computers have CPUs with the same clock speed. Computer A has two cores and a small cache. Computer B has four cores and a larger cache. (a) Explain two reasons why computer B may run programs faster. (b) Explain why computer B is not always twice as fast.', [
      '(a) Four cores can process four instructions at the same time / more cores can process more instructions at once / more cores can execute more instructions simultaneously',
      '(a) A larger cache stores more of the data and instructions that are used often',
      '(a) Cache is faster to access than RAM (so the CPU waits less)',
      '(b) Some programs cannot be split between the cores / software may not be written to use four cores / the cores have to communicate with each other',
    ], '(a) Four cores can process four instructions at the same time, where computer A can process two. A larger cache stores more of the data and instructions that are used often. The cache is faster to access than RAM, so the CPU spends less time waiting.\n(b) Some programs cannot be split between the cores, so the extra cores are not used.'),
    q('3.2', 4, 'Describe how a barcode scanner at a shop till reads the barcode on a product.', [
      'A light / laser shines on the barcode',
      'The white spaces reflect more light and the black bars reflect less light / the black bars absorb the light',
      'Sensors / photodiodes detect the reflected light',
      'The pattern is converted into digital data / into binary / into a digital signal (which the computer uses to look up the product)',
    ], 'A laser shines light on the barcode. The white spaces reflect more light and the black bars reflect less light. Sensors (photodiodes) detect the reflected light. The pattern of light and dark is converted into digital data, which the computer uses to look up the product.'),
    q('3.2', 4, 'A school office prints 400 letters in black and white each day. A photographer prints a few large colour photos each week. Recommend a suitable type of printer for each and justify each choice.', [
      'School office: a laser printer',
      'A laser printer prints quickly / toner cartridges last for many pages / the cost per page is low for large print runs',
      'Photographer: an inkjet printer',
      'An inkjet printer gives high-quality colour photos / can print on special photo paper / is cheaper to buy for a small number of prints',
    ], 'The school office should use a laser printer. It prints quickly and one toner cartridge lasts for many pages. The photographer should use an inkjet printer. It gives high-quality colour photos and can print on photo paper, and slow printing does not matter for a few prints.'),
    q('3.3', 4, 'A laptop has both RAM and ROM. (a) Describe two differences between RAM and ROM. (b) State what is stored in each when the laptop is in use.', [
      '(a) RAM is volatile but ROM is non-volatile / RAM loses its contents when the power is off, but ROM keeps them',
      '(a) RAM can be read from and written to, but ROM can only be read',
      '(b) RAM stores the programs and data that are currently in use',
      '(b) ROM stores the start-up instructions / BIOS / bootstrap / firmware',
    ], '(a) RAM is volatile, so it loses its contents when the power is off, but ROM is non-volatile and keeps them. RAM can be read from and written to, but ROM can only be read.\n(b) RAM stores the programs and data that are currently in use. ROM stores the start-up instructions (the BIOS).'),
    q('3.3', 4, 'A design company moves its files from its own server to cloud storage. Give two advantages and two disadvantages of cloud storage for the company.', [
      'Advantage: files can be accessed from any device / from anywhere (with an internet connection)',
      'Advantage: there is no need to buy or maintain storage hardware / the company does not need its own servers',
      'Advantage: more storage can be added easily',
      'Advantage: the cloud provider keeps backups of the files / the files are backed up',
      'Disadvantage: files cannot be accessed without an internet connection / a slow connection makes files slow to open / no access when the internet is down',
      'Disadvantage: the company relies on the provider for security, so files could be hacked',
      'Disadvantage: there is a regular fee to pay / a monthly fee',
    ], 'Staff can access the files from any device or place with an internet connection. The company does not need to buy or maintain storage hardware. However, the files cannot be accessed without an internet connection, and the company relies on the provider for security, so files could be hacked.'),
    q('3.4', 3, 'A laptop’s network interface card has the MAC address 3C-5A-B4-01-9F-2E. (a) State the number of bits in this address. (b) Explain what the first half and the second half of the address identify.', [
      '(a) 48 (bits)',
      '(b) The first half (3C-5A-B4) identifies the manufacturer / tells you the manufacturer',
      '(b) The second half (01-9F-2E) is the serial number (of the device) / the last digits are the serial number',
    ], '(a) 48 bits (12 hexadecimal digits × 4 bits).\n(b) The first half, 3C-5A-B4, identifies the manufacturer of the network interface card. The second half, 01-9F-2E, is the serial number of the device.'),
    q('3.4', 4, 'Give two differences between the format of an IPv4 address and an IPv6 address, and explain why IPv6 was introduced.', [
      'IPv4 uses 32 bits, but IPv6 uses 128 bits',
      'IPv4 is written in denary, but IPv6 is written in hexadecimal',
      'IPv4 has four groups separated by dots, but IPv6 has eight groups separated by colons',
      'IPv4 does not have enough addresses for all the devices on the internet / IPv4 addresses were running out',
      'IPv6 allows many more unique addresses',
    ], 'IPv4 uses 32 bits, but IPv6 uses 128 bits. IPv4 is written as four denary numbers separated by dots, but IPv6 is written as eight groups of hexadecimal digits separated by colons. IPv6 was introduced because IPv4 addresses were running out as more devices joined the internet. IPv6 allows many more unique addresses.'),
  ],
  4: [
    q('4.1', 4, 'Complete the table to show whether each item is system software or application software.', [
      'Row “Word processor”: application',
      'Row “Operating system”: system',
      'Row “Disk defragmenter”: system',
      'Row “Photo editor”: application',
    ], 'Software   Type\nWord processor   application\nOperating system   system\nDisk defragmenter   system\nPhoto editor   application', {
      table: {head: ['Software', 'Type'], rows: [['Word processor', ''], ['Operating system', ''], ['Disk defragmenter', ''], ['Photo editor', '']]},
    }),
    q('4.1', 4, 'Complete the table to show whether each event causes a hardware interrupt or a software interrupt.', [
      'Row “A key is pressed on the keyboard”: hardware',
      'Row “A program divides a number by zero”: software',
      'Row “The printer runs out of paper”: hardware',
      'Row “Two programs try to use the same memory location”: software',
    ], 'Event   Type of interrupt\nA key is pressed on the keyboard   hardware\nA program divides a number by zero   software\nThe printer runs out of paper   hardware\nTwo programs try to use the same memory location   software', {
      table: {head: ['Event', 'Type of interrupt'], rows: [['A key is pressed on the keyboard', ''], ['A program divides a number by zero', ''], ['The printer runs out of paper', ''], ['Two programs try to use the same memory location', '']]},
    }),
    q('4.2', 4, 'A team is writing a new game. They use an interpreter while they develop the game and a compiler when it is ready to sell. Justify each choice.', [
      'The interpreter stops at the line with the error / reports each error as it is found',
      'The error can be corrected and the program run again straight away, without translating the whole program first',
      'The compiler produces an executable file (so customers do not need a translator)',
      'The compiled program runs faster (because it is already in machine code)',
      'The customers do not get the source code (so they cannot copy or change it) / the source code is hidden',
    ], 'While the game is being developed, an interpreter stops at the line with the error, so it is easy to find. The error can be corrected and the program run again straight away. When the game is ready, a compiler produces an executable file, so customers do not need a translator. Customers do not get the source code, so they cannot copy or change it.'),
    q('4.2', 3, 'Explain what is meant by assembly language and the role of an assembler.', [
      'Assembly language is a low-level language',
      'It uses mnemonics, e.g. ADD or LDA, for the instructions',
      'An assembler translates assembly language into machine code',
    ], 'Assembly language is a low-level language that is close to the instructions of one type of processor. It uses mnemonics such as ADD and LDA for the instructions. An assembler translates assembly language into machine code, so that the processor can run it.'),
  ],
  5: [
    q('5.1', 3, 'The URL of a web page is https://www.riverschool.org/events/sports.html. Complete the table to name each part of the URL.', [
      'Row “https”: protocol',
      'Row “www.riverschool.org”: domain name / domain',
      'Row “/events/sports.html”: file name / web page / file path',
    ], 'Part of the URL   Name of the part\nhttps   protocol\nwww.riverschool.org   domain name\n/events/sports.html   file name', {
      table: {head: ['Part of the URL', 'Name of the part'], rows: [['https', ''], ['www.riverschool.org', ''], ['/events/sports.html', '']]},
    }),
    q('5.1', 4, 'State four functions of a web browser.', [
      'Displays web pages / renders HTML',
      'Stores bookmarks / favourites',
      'Records the user’s history',
      'Allows several tabs to be open at the same time',
      'Stores cookies',
      'Has navigation tools, e.g. back, forward and refresh buttons',
      'Has an address bar where the user types a URL',
    ], 'It displays web pages by rendering their HTML. It stores bookmarks so that pages can be found again. It records the user’s browsing history. It lets several tabs be open at the same time.'),
    q('5.1', 3, 'Explain the difference between HTTP and HTTPS, and why an online shop should use HTTPS.', [
      'HTTP is the protocol used to send web pages between a web server and a browser',
      'HTTPS is secure because the data is encrypted (using SSL / TLS)',
      'Customers’ card details / passwords cannot be read if the data is intercepted',
    ], 'HTTP is the protocol used to send web pages between a web server and a browser. HTTPS does the same job, but it is secure because the data is encrypted using SSL or TLS. An online shop should use it so that customers’ card details cannot be understood if the data is intercepted.'),
    q('5.2', 3, 'Explain what is meant by a digital currency, and give one way in which it is different from notes and coins.', [
      'A digital currency is money that exists only in electronic form / only exists electronically',
      'It can be used to pay for goods and services (online) / used to buy things / it is transferred between accounts electronically',
      'Notes and coins are physical / can be held in your hand / many digital currencies are not controlled by a bank or government',
    ], 'A digital currency is money that exists only in electronic form. It can be used to pay for goods and services online. Notes and coins are physical, but a digital currency has no physical form. Many digital currencies are also not controlled by a central bank or government.'),
    q('5.2', 4, 'A thief tries to change the amount of money in an old transaction stored in a blockchain. Explain why the change would be noticed and rejected.', [
      'Each block contains its own hash value, which is calculated from its data',
      'Changing the transaction changes the hash of that block',
      'The next block stores the hash of the previous block, so the hashes no longer match and the chain is broken',
      'Many computers in the network hold a copy of the ledger, so the changed copy is different from the others and is rejected',
    ], 'Each block contains a hash value that is calculated from the data in the block. Changing the transaction changes the hash of that block. The next block stores the hash of the previous block, so the hashes no longer match and the chain is broken. Many computers in the network hold a copy of the ledger, so they see that this copy is different and reject it.'),
    q('5.3', 4, 'An online shop stops working on its busiest day because of a distributed denial of service (DDoS) attack. (a) Describe how a DDoS attack works. (b) State one way the shop could reduce the effect of an attack.', [
      '(a) Many computers are used in the attack / a botnet of computers infected with malware is used',
      '(a) They send a very large number of requests to the web server (at the same time) / they flood the server with requests',
      '(a) The server is overloaded / the server crashes (so real customers cannot use the website)',
      '(b) Use a proxy server / firewall to filter or block the requests',
    ], '(a) A botnet of many computers infected with malware is used. They all send a very large number of requests to the web server at the same time. The server cannot deal with them all, so it crashes and real customers cannot use the website.\n(b) The shop could use a proxy server or a firewall to filter out and block the requests from the attack.'),
    q('5.3', 4, 'A hacker uses a brute-force attack on a student’s email account. (a) Describe what happens in a brute-force attack. (b) Give two ways to protect the account from this attack.', [
      '(a) The hacker tries every possible password / tries different combinations of characters (usually with a program) / tries all combinations (of letters and numbers)',
      '(a) This is repeated until the correct password is found / until it gets the right password',
      '(b) Use a strong / long password with a mix of letters, numbers and symbols',
      '(b) Lock the account after a set number of failed attempts / limit the number of attempts',
      '(b) Two-step verification / two-factor authentication',
      '(b) Use biometrics, e.g. a fingerprint',
    ], '(a) The hacker uses a program that tries different combinations of characters as the password. It carries on until the correct password is found.\n(b) The student should use a long, strong password with a mix of letters, numbers and symbols, because there are more combinations to try. The email service can lock the account after three failed attempts, or use two-step verification.'),
    q('5.3', 4, 'A company replaces passwords with fingerprint scanners on its staff laptops. Give two advantages and two disadvantages of using fingerprints instead of passwords.', [
      'Advantage: a fingerprint is unique to one person / a fingerprint is very hard to copy / hard to guess / everyone has a different fingerprint',
      'Advantage: staff do not need to remember a password / a fingerprint cannot be forgotten',
      'Disadvantage: the scanner is extra hardware that costs money / scanners are expensive',
      'Disadvantage: a cut or dirty finger may not be recognised',
      'Disadvantage: staff may worry about their personal data being stored',
      'Disadvantage: a stolen fingerprint cannot be changed, but a password can',
    ], 'A fingerprint is unique to one person and very hard to copy. Staff do not need to remember a password. However, fingerprint scanners are extra hardware that costs money, and a dirty or cut finger may not be recognised.'),
  ],
  6: [
    q('6.1', 5, 'The barrier at a car park opens automatically when a car arrives, and closes after the car has passed. Describe how sensors, a microprocessor and an actuator are used to do this.', [
      'A sensor, e.g. a pressure or infrared sensor, detects the car / collects data and sends it to the microprocessor',
      'The data is converted from analogue to digital / converted to digital (using an ADC)',
      'The microprocessor compares the data with a stored value',
      'If a car is there, the microprocessor sends a signal to an actuator / motor, which raises the barrier',
      'The process repeats continuously / the barrier is lowered or closed when the sensor no longer detects the car / it closes when the car has gone',
    ], 'A pressure sensor in the road detects the car and sends data to the microprocessor. The data is converted from analogue to digital using an ADC. The microprocessor compares the data with a stored value. If a car is there, the microprocessor sends a signal to an actuator, which turns a motor to raise the barrier. The process repeats continuously, so the barrier is lowered when the sensor no longer detects the car.'),
    q('6.1', 3, 'An automated system controls the blinds in an office. Complete the table to name the part of the system that does each job.', [
      'Row “Measures the amount of light”: sensor / light sensor',
      'Row “Compares the reading with a stored value”: microprocessor / processor',
      'Row “Moves the blinds up or down”: actuator / motor',
    ], 'Job   Part of the system\nMeasures the amount of light   light sensor\nCompares the reading with a stored value   microprocessor\nMoves the blinds up or down   actuator', {
      table: {head: ['Job', 'Part of the system'], rows: [['Measures the amount of light', ''], ['Compares the reading with a stored value', ''], ['Moves the blinds up or down', '']]},
    }),
    q('6.2', 4, 'A car factory replaces its paint sprayers with robot arms. Explain two advantages for the company and two disadvantages for the workers or the company.', [
      'Advantage: robots can work all day and night without breaks (so more cars are painted) / work 24 hours a day / robots do not get tired',
      'Advantage: every car is painted to the same standard / painted the same every time / robots are more accurate, so there is less waste',
      'Advantage: workers are kept away from harmful paint fumes',
      'Disadvantage: workers may lose their jobs / need to be retrained',
      'Disadvantage: robots are expensive to buy and maintain / robots cost a lot to buy',
      'Disadvantage: production stops if a robot breaks down',
    ], 'Robots can work all day and night without breaks, so more cars are painted. The paint is applied to the same standard every time, and workers are kept away from harmful fumes. However, some workers may lose their jobs or need to be retrained, and the robots are expensive to buy and maintain.'),
    q('6.3', 3, 'State three main characteristics of an artificial intelligence (AI) system.', [
      'It collects data and the rules for using that data',
      'It has the ability to reason / it can reason',
      'It has the ability to learn and adapt / it can change its own rules and data',
    ], 'It collects data and the rules for using that data. It has the ability to reason, so it can reach a conclusion. It has the ability to learn and adapt, for example by changing its own rules.'),
    q('6.3', 4, 'A video streaming service uses machine learning to recommend films to each user. Describe how the system could learn what a user likes and improve its recommendations.', [
      'It collects data about the films the user watches / likes / rates / searches for',
      'It looks for patterns in the data / compares the user with other users who watch similar films',
      'It recommends films that match the pattern / it recommends similar films / it suggests similar films',
      'It uses the user’s response to each recommendation to adapt its rules (without being reprogrammed) / it changes its rules (to make better recommendations) / it learns from what the user does',
    ], 'The system collects data about the films the user watches, searches for and rates. It looks for patterns in this data and compares the user with other users who watch similar films. It recommends films that match the pattern. It then uses the user’s response to each recommendation to adapt its own rules, so the recommendations improve without a programmer changing the code.'),
  ],
};
