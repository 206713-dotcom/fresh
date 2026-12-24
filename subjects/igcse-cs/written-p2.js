// More written questions for Paper 2 (topics 7 to 10), added to the end of each topic's list in content-p2.js.
// The rules are at the top of written-p1.js. Also here:
//   circuit       'X = (A AND B) OR C' draws the logic circuit; modelCircuit draws one with the model answer
//   test          what tests/cs-written.test.mjs gives the model answer when it runs it, and what it must output
//   probe         for a trace table: the values of `cols` after each `at` line, worked out by running the code
const q = (sub, marks, text, markScheme, model, more = {}) => ({sub, q: text, marks, markScheme, model, ...more});
const bits = n => Array.from({length: 2 ** n}, (_, r) => Array.from({length: n}, (_, i) => String((r >> (n - 1 - i)) & 1)));
// a truth table with its inputs written in and the other columns left to fill
const truth = (inputs, cols) => ({num: true, head: [...inputs, ...cols], rows: bits(inputs.length).map(r => [...r, ...cols.map(() => '')])});

const PLANTS = {head: ['PlantID', 'Name', 'Type', 'Price', 'Stock', 'Indoor'], rows: [
  ['P01', 'Basil', 'Herb', '2.50', '40', 'TRUE'], ['P02', 'Rose', 'Flower', '8.00', '12', 'FALSE'], ['P03', 'Fern', 'Foliage', '6.75', '0', 'TRUE'],
  ['P04', 'Mint', 'Herb', '2.25', '35', 'FALSE'], ['P05', 'Orchid', 'Flower', '15.00', '6', 'TRUE'], ['P06', 'Tulip', 'Flower', '3.20', '0', 'FALSE'], ['P07', 'Palm', 'Foliage', '22.50', '4', 'TRUE']]};
const TRIPS = {head: ['TripID', 'Place', 'Days', 'Cost', 'Places', 'Full'], rows: [
  ['T1', 'Langkawi', '4', '620', '30', 'FALSE'], ['T2', 'Penang', '2', '310', '40', 'TRUE'], ['T3', 'Taman Negara', '3', '450', '20', 'FALSE'],
  ['T4', 'Malacca', '1', '95', '45', 'FALSE'], ['T5', 'Cameron Highlands', '2', '280', '25', 'TRUE'], ['T6', 'Ipoh', '1', '110', '45', 'FALSE']]};

export const MORE_P2 = {
  7: [
    q('7.1', 4, 'A company is developing a booking system for a dentist. Complete the table to name the stage of the program development life cycle in which each task is done.', [
      'Row “Interviewing the staff to find out what they need”: analysis',
      'Row “Drawing a structure diagram and flowcharts”: design',
      'Row “Writing the program and testing each module”: coding',
      'Row “Running the finished program with normal, abnormal and extreme data”: testing',
    ], 'Task   Stage\nInterviewing the staff to find out what they need   analysis\nDrawing a structure diagram and flowcharts   design\nWriting the program and testing each module   coding\nRunning the finished program with normal, abnormal and extreme data   testing', {
      table: {head: ['Task', 'Stage'], rows: [['Interviewing the staff to find out what they need', ''], ['Drawing a structure diagram and flowcharts', ''], ['Writing the program and testing each module', ''], ['Running the finished program with normal, abnormal and extreme data', '']]},
    }),
    q('7.1', 4, 'Explain the difference between iterative testing during the coding stage and the final testing stage. Give one reason why each is needed.', [
      'Iterative testing tests each module while the program is being written',
      'Errors are found and corrected early (before the modules are joined together) / bugs are fixed early / errors are fixed before more code depends on them',
      'Final testing tests the whole program after it is finished, using test data',
      'It checks that all the modules work together / that the program meets the requirements',
    ], 'Iterative testing tests each module while the program is being written. Errors are found and corrected early, before the modules are joined together. Final testing tests the whole program after it is finished, using a range of test data. It checks that all the modules work together and that the program meets its requirements.'),
    q('7.2', 4, 'At a gym, a member taps a card on a reader. The system finds the member’s record, checks that the membership has not expired and opens the gate. The time of each visit is kept. Decompose the problem: identify one input, one process, one output and one item of data that is stored.', [
      'Input: the member taps the card / the card number is read',
      'Process: find the member’s record / check that the membership has not expired',
      'Output: a signal opens the gate / a message is shown if the membership has expired',
      'Storage: the member records / the date and time of each visit',
    ], 'Input: the card number read when the member taps the card.\nProcess: check that the membership has not expired.\nOutput: a signal that opens the gate.\nStorage: the date and time of each visit.'),
    q('7.2', 4, 'Complete the table to show what each flowchart symbol is used for.', [
      'Row “Diamond”: decision',
      'Row “Parallelogram”: input / output',
      'Row “Rectangle”: process',
      'Row “Rounded box”: start / stop / end / terminator',
    ], 'Symbol   Used for\nDiamond   decision\nParallelogram   input or output\nRectangle   process\nRounded box   start or stop', {
      table: {head: ['Symbol', 'Used for'], rows: [['Diamond', ''], ['Parallelogram', ''], ['Rectangle', ''], ['Rounded box', '']]},
    }),
    q('7.3', 6, 'The array `Codes[1:50]` holds 50 product codes. Write an algorithm in pseudocode that inputs a product code and uses a linear search to find it. Output its position in the array, or the message "Not found" if it is not there. The search must stop as soon as the code is found.', [
      'Inputs the code to search for',
      'Initialises a Found flag to FALSE / a position counter to 1 before the loop',
      'A WHILE or REPEAT loop (that stops when the code is found or the end of the array is reached)',
      'Compares the array element Codes[Index] with the code entered',
      'Sets Found to TRUE when they match, and adds 1 to Index when they do not',
      'Outputs the position if found, or the message "Not found" after the loop',
    ], 'DECLARE Target : STRING\nDECLARE Found : BOOLEAN\nDECLARE Index : INTEGER\nOUTPUT "Enter a product code"\nINPUT Target\nFound ← FALSE\nIndex ← 1\nWHILE Found = FALSE AND Index <= 50 DO\n    IF Codes[Index] = Target\n      THEN\n        Found ← TRUE\n      ELSE\n        Index ← Index + 1\n    ENDIF\nENDWHILE\nIF Found = TRUE\n  THEN\n    OUTPUT "Position: ", Index\n  ELSE\n    OUTPUT "Not found"\nENDIF', {
      test: [
        {before: 'DECLARE Codes : ARRAY[1:50] OF STRING\nDECLARE K : INTEGER\nFOR K ← 1 TO 50\n    Codes[K] ← NUM_TO_STR(K * 3)\nNEXT K', inputs: ['51'], out: ['Enter a product code', 'Position: 17']},
        {before: 'DECLARE Codes : ARRAY[1:50] OF STRING\nDECLARE K : INTEGER\nFOR K ← 1 TO 50\n    Codes[K] ← NUM_TO_STR(K * 3)\nNEXT K', inputs: ['8'], out: ['Enter a product code', 'Not found']},
      ],
    }),
    q('7.3', 3, 'A bubble sort puts the list 7, 3, 9, 2, 5 into ascending order. Complete the table to show the list after each pass.', [
      'Row “Pass 1”: 3, 7, 2, 5, 9',
      'Row “Pass 2”: 3, 2, 5, 7, 9',
      'Row “Pass 3”: 2, 3, 5, 7, 9',
    ], 'Pass   1st   2nd   3rd   4th   5th\nPass 1   3   7   2   5   9\nPass 2   3   2   5   7   9\nPass 3   2   3   5   7   9', {
      table: {num: true, head: ['Pass', '1st', '2nd', '3rd', '4th', '5th'], rows: [['Pass 1', '', '', '', '', ''], ['Pass 2', '', '', '', '', ''], ['Pass 3', '', '', '', '', '']]},
    }),
    q('7.4', 4, 'Complete the table to name the most suitable validation check for each item of data.', [
      'Row “An exam mark must be from 0 to 100”: range check / range',
      'Row “A PIN must have exactly 6 digits”: length check / length',
      'Row “The surname box must not be left empty”: presence check / presence',
      'Row “A product code must be two letters followed by three digits”: format check / format',
    ], 'Rule   Validation check\nAn exam mark must be from 0 to 100   range check\nA PIN must have exactly 6 digits   length check\nThe surname box must not be left empty   presence check\nA product code must be two letters followed by three digits   format check', {
      table: {head: ['Rule', 'Validation check'], rows: [['An exam mark must be from 0 to 100', ''], ['A PIN must have exactly 6 digits', ''], ['The surname box must not be left empty', ''], ['A product code must be two letters followed by three digits', '']]},
    }),
    q('7.4', 6, 'A product code must have exactly 6 characters and must start with the letter "P". Write an algorithm in pseudocode that inputs a code, outputs an error message and asks again while the code is not valid, and outputs "Accepted" when it is.', [
      'Inputs the code with a suitable prompt',
      'Uses LENGTH (to check for exactly 6 characters)',
      'Uses SUBSTRING (to check that the first character is "P")',
      'A WHILE or REPEAT loop (that asks again until both rules are met)',
      'Outputs an error message (while the code is wrong) / outputs that the code is not valid / outputs invalid code',
      'Outputs "Accepted" (after the loop)',
    ], 'DECLARE Code : STRING\nOUTPUT "Enter the product code"\nINPUT Code\nWHILE LENGTH(Code) <> 6 OR SUBSTRING(Code, 1, 1) <> "P" DO\n    OUTPUT "Error: 6 characters, starting with P"\n    INPUT Code\nENDWHILE\nOUTPUT "Accepted"', {
      test: [{inputs: ['P123', 'Q12345', 'P12345'], out: ['Enter the product code', 'Error: 6 characters, starting with P', 'Error: 6 characters, starting with P', 'Accepted']}],
    }),
    q('7.5', 4, 'A program accepts whole-number percentages from 0 to 100 inclusive. Complete the table to name the type of test data used in each test. Use normal, abnormal, extreme or boundary.', [
      'Row “55”: normal',
      'Row “ten”: abnormal',
      'Row “100, the largest value that is accepted”: extreme',
      'Row “100 and 101, tested as a pair”: boundary',
    ], 'Test data   Type\n55   normal\nten   abnormal\n100, the largest value that is accepted   extreme\n100 and 101, tested as a pair   boundary', {
      table: {head: ['Test data', 'Type'], rows: [['55', ''], ['ten', ''], ['100, the largest value that is accepted', ''], ['100 and 101, tested as a pair', '']]},
    }),
    q('7.5', 4, 'Marks from 0 to 100 inclusive should be accepted. A programmer writes the condition `IF Mark > 0 AND Mark < 100 THEN`. (a) Give two values that would show the error, and state what the program does with them. (b) Explain why testing with the mark 60 would not find the error. (c) Write the correct condition.', [
      '(a) The marks 0 and 100',
      '(a) They are rejected (but they should be accepted) / they are not accepted',
      '(b) The mark 60 is accepted by both conditions / it works with either condition / it is accepted by the wrong condition and the correct one',
      '(c) IF Mark >= 0 AND Mark <= 100 THEN',
    ], '(a) The marks 0 and 100. The program rejects them, but they should be accepted.\n(b) 60 is normal data in the middle of the range, so it is accepted by the wrong condition and by the correct one.\n(c) IF Mark >= 0 AND Mark <= 100 THEN'),
    q('7.6', 5, 'Complete the trace table for this algorithm when the input is 582. State the output, and state the purpose of the algorithm.', [
      'Digit column: 2, 8, 5',
      'Total column: 2, 10, 15',
      'Number column: 58, 5, 0',
      'The output is 15',
      'Purpose: it adds up / finds the sum of the digits of the number',
    ], 'Loop   Digit   Total   Number\n1st   2   2   58\n2nd   8   10   5\n3rd   5   15   0\nThe output is 15.\nThe purpose of the algorithm is to find the sum of the digits of the number.', {
      code: 'INPUT Number\nTotal ← 0\nWHILE Number > 0 DO\n    Digit ← MOD(Number, 10)\n    Total ← Total + Digit\n    Number ← DIV(Number, 10)\nENDWHILE\nOUTPUT Total',
      table: {num: true, head: ['Loop', 'Digit', 'Total', 'Number'], rows: [['1st', '', '', ''], ['2nd', '', '', ''], ['3rd', '', '', '']]},
      probe: {inputs: ['582'], at: 'ENDWHILE', cols: ['Digit', 'Total', 'Number'], out: '15'},
    }),
    q('7.6', 5, 'The input data for this algorithm is 14, 9, 21, 6, 18. Complete the trace table to show the values at the end of each time round the loop. State the output, and what it tells you about the data.', [
      'Value column: 14, 9, 21, 6, 18',
      'High column: 14, 14, 21, 21, 21',
      'Low column: 14, 9, 9, 6, 6',
      'The output is 15',
      'It is the range of the data / the difference between the highest and the lowest values',
    ], 'Count   Value   High   Low\n1   14   14   14\n2   9   14   9\n3   21   21   9\n4   6   21   6\n5   18   21   6\nThe output is 15.\nThis is the range of the data: the difference between the highest value, 21, and the lowest, 6.', {
      code: 'FOR Count ← 1 TO 5\n    INPUT Value\n    IF Count = 1\n      THEN\n        High ← Value\n        Low ← Value\n    ENDIF\n    IF Value > High\n      THEN\n        High ← Value\n    ENDIF\n    IF Value < Low\n      THEN\n        Low ← Value\n    ENDIF\nNEXT Count\nOUTPUT High - Low',
      table: {num: true, head: ['Count', 'Value', 'High', 'Low'], rows: ['1', '2', '3', '4', '5'].map(n => [n, '', '', ''])},
      probe: {inputs: ['14', '9', '21', '6', '18'], at: 'NEXT Count', cols: ['Value', 'High', 'Low'], out: '15'},
    }),
    q('7.6', 6, 'The array `List[1:4]` holds 5, 2, 8, 1. This algorithm is one pass of a sort. Complete the trace table to show the array at the end of each time round the loop. State what the pass has done. Then state what must be added to sort the whole list, and when the sorting can stop.', [
      'Row “1”: 2, 5, 8, 1',
      'Row “2”: 2, 5, 8, 1',
      'Row “3”: 2, 5, 1, 8',
      'The largest value has moved to the end of the list',
      'An outer loop is needed to repeat the pass',
      'The passes stop when no swaps are made / after 3 passes / after one pass fewer than the number of items',
    ], 'Index   List[1]   List[2]   List[3]   List[4]\n1   2   5   8   1\n2   2   5   8   1\n3   2   5   1   8\nThe largest value, 8, has moved to the end of the list. An outer loop is needed to repeat the pass. The passes stop when no swaps are made.', {
      code: 'FOR Index ← 1 TO 3\n    IF List[Index] > List[Index + 1]\n      THEN\n        Temp ← List[Index]\n        List[Index] ← List[Index + 1]\n        List[Index + 1] ← Temp\n    ENDIF\nNEXT Index',
      table: {num: true, head: ['Index', 'List[1]', 'List[2]', 'List[3]', 'List[4]'], rows: ['1', '2', '3'].map(n => [n, '', '', '', ''])},
      probe: {before: 'DECLARE List : ARRAY[1:4] OF INTEGER\nList[1] ← 5\nList[2] ← 2\nList[3] ← 8\nList[4] ← 1', inputs: [], at: 'NEXT Index', cols: ['List[1]', 'List[2]', 'List[3]', 'List[4]'], byRow: true},
    }),
    q('7.7', 4, 'This algorithm should keep asking for a password until the user types "sesame", counting the attempts, and then output the number of attempts. Identify the four errors and write a correction for each.', [
      'Line 02: Attempts should start at 0: Attempts ← 0',
      'Line 05: input the password: INPUT Password',
      'Line 06: the counter must add 1 to itself: Attempts ← Attempts + 1',
      'Line 07: the loop should end when the password is correct: UNTIL Password = "sesame"',
    ], 'Line 02: Attempts should start at 0: Attempts ← 0\nLine 05: input the password: INPUT Password\nLine 06: the counter must add 1 to itself: Attempts ← Attempts + 1\nLine 07: the loop should end when the password is correct: UNTIL Password = "sesame"', {
      code: '01 DECLARE Password : STRING\n02 Attempts ← 1\n03 REPEAT\n04     OUTPUT "Enter the password"\n05     OUTPUT Password\n06     Attempts ← 1 + 1\n07 UNTIL Password <> "sesame"\n08 OUTPUT Attempts',
    }),
    q('7.7', 4, 'This algorithm inputs the heights of 25 students and outputs the average height of those who are taller than 150 cm. Four parts have been left out. Complete the table with the missing parts.', [
      'Row “(i)”: 25',
      'Row “(ii)”: Height > 150',
      'Row “(iii)”: Total + Height',
      'Row “(iv)”: Total / Tall',
    ], 'Part   Missing code\n(i)   25\n(ii)   Height > 150\n(iii)   Total + Height\n(iv)   Total / Tall', {
      code: 'Total ← 0\nTall ← 0\nFOR Student ← 1 TO …(i)…\n    INPUT Height\n    IF …(ii)…\n      THEN\n        Tall ← Tall + 1\n        Total ← …(iii)…\n    ENDIF\nNEXT Student\nIF Tall > 0\n  THEN\n    OUTPUT "Average: ", …(iv)…\n  ELSE\n    OUTPUT "Nobody is taller than 150 cm"\nENDIF',
      table: {head: ['Part', 'Missing code'], rows: [['(i)', ''], ['(ii)', ''], ['(iii)', ''], ['(iv)', '']]},
    }),
    q('7.7', 5, 'This algorithm in pseudocode outputs the total of ten numbers. Rewrite it so that it also counts how many of the numbers are greater than 50, ignores any negative number and asks for another in its place, and outputs the average of the ten numbers as well as the total and the count.', [
      'Initialises a counter to 0 before the loop',
      'A REPEAT or WHILE loop inputs the number again (while it is negative)',
      'IF the number is greater than 50 (adds 1 to the counter)',
      'Calculates the average as Total / 10 after the loop',
      'Outputs the total, the count and the average with messages',
    ], 'DECLARE Total, Number : REAL\nDECLARE Over50, Count : INTEGER\nTotal ← 0\nOver50 ← 0\nFOR Count ← 1 TO 10\n    REPEAT\n        INPUT Number\n    UNTIL Number >= 0\n    Total ← Total + Number\n    IF Number > 50\n      THEN\n        Over50 ← Over50 + 1\n    ENDIF\nNEXT Count\nOUTPUT "Total: ", Total\nOUTPUT "Greater than 50: ", Over50\nOUTPUT "Average: ", Total / 10', {
      code: 'Total ← 0\nFOR Count ← 1 TO 10\n    INPUT Number\n    Total ← Total + Number\nNEXT Count\nOUTPUT Total',
      test: [{inputs: ['10', '-5', '60', '50', '51', '0', '100', '-1', '20', '30', '40', '39'], out: ['Total: 400', 'Greater than 50: 3', 'Average: 40']}],
    }),
  ],
  8: [
    q('8.1a', 4, 'A shop’s till program needs the following. Write a pseudocode statement to declare each one: (a) a constant called TaxRate with the value 0.06, (b) a variable for the number of items bought, (c) a variable for the total price, (d) a variable that records whether the customer has paid.', [
      '(a) CONSTANT TaxRate ← 0.06 / CONSTANT TaxRate = 0.06',
      '(b) DECLARE ItemCount : INTEGER',
      '(c) DECLARE TotalPrice : REAL',
      '(d) DECLARE Paid : BOOLEAN',
    ], 'CONSTANT TaxRate ← 0.06\nDECLARE ItemCount : INTEGER\nDECLARE TotalPrice : REAL\nDECLARE Paid : BOOLEAN', {test: [{inputs: [], out: []}]}),
    q('8.1a', 4, 'Complete the table to show the result of each expression.', [
      'Row “DIV(23, 5)”: 4',
      'Row “MOD(23, 5)”: 3',
      'Row “2 ^ 3 + 1”: 9',
      'Row “NOT (7 > 3 AND 4 <> 4)”: TRUE',
    ], 'Expression   Result\nDIV(23, 5)   4\nMOD(23, 5)   3\n2 ^ 3 + 1   9\nNOT (7 > 3 AND 4 <> 4)   TRUE', {
      table: {head: ['Expression', 'Result'], rows: [['DIV(23, 5)', ''], ['MOD(23, 5)', ''], ['2 ^ 3 + 1', ''], ['NOT (7 > 3 AND 4 <> 4)', '']]}, evaluate: true,
    }),
    q('8.1b', 5, 'A car park has a menu: "C" for car costs 5, "M" for motorcycle costs 2 and "B" for bus costs 12. Any other letter is an error. Write an algorithm in pseudocode that inputs the letter and the number of hours and uses a CASE statement to work out the hourly charge. Output the total to pay, or an error message.', [
      'Inputs the letter and the number of hours',
      'Uses CASE OF and ENDCASE (with the letter as the variable)',
      'Sets the charge to 5 for "C", 2 for "M" and 12 for "B"',
      'OTHERWISE deals with any other letter / outputs an error message',
      'Multiplies the charge by the hours and outputs the total to pay',
    ], 'DECLARE Vehicle : CHAR\nDECLARE Hours, Charge : INTEGER\nOUTPUT "Enter C, M or B"\nINPUT Vehicle\nOUTPUT "Enter the number of hours"\nINPUT Hours\nCharge ← 0\nCASE OF Vehicle\n    "C" : Charge ← 5\n    "M" : Charge ← 2\n    "B" : Charge ← 12\n    OTHERWISE OUTPUT "Error: enter C, M or B"\nENDCASE\nIF Charge > 0\n  THEN\n    OUTPUT "Total to pay: ", Charge * Hours\nENDIF', {
      test: [{inputs: ['B', '3'], out: ['Enter C, M or B', 'Enter the number of hours', 'Total to pay: 36']}, {inputs: ['X', '3'], out: ['Enter C, M or B', 'Enter the number of hours', 'Error: enter C, M or B']}],
    }),
    q('8.1b', 6, 'A charity records donations. Write an algorithm in pseudocode that inputs donations until −1 is entered, and then outputs the number of donations, the total and the largest donation. The −1 must not be counted. If there are no donations, output "No donations".', [
      'Initialises the total, the counter and the largest to 0 before the loop',
      'A condition-controlled loop (WHILE or REPEAT) that ends when −1 is entered',
      'Inputs a donation before the loop and again at the end of the loop, so that −1 is not counted',
      'Adds the donation to the total and adds 1 to the counter',
      'IF the donation is greater than the largest, stores it as the new largest',
      'Outputs the count, total and largest after the loop, or "No donations" when the count is 0',
    ], 'DECLARE Donation, Total, Largest : REAL\nDECLARE Count : INTEGER\nTotal ← 0\nCount ← 0\nLargest ← 0\nOUTPUT "Enter a donation, or -1 to stop"\nINPUT Donation\nWHILE Donation <> -1 DO\n    Total ← Total + Donation\n    Count ← Count + 1\n    IF Donation > Largest\n      THEN\n        Largest ← Donation\n    ENDIF\n    INPUT Donation\nENDWHILE\nIF Count = 0\n  THEN\n    OUTPUT "No donations"\n  ELSE\n    OUTPUT "Donations: ", Count\n    OUTPUT "Total: ", Total\n    OUTPUT "Largest: ", Largest\nENDIF', {
      test: [{inputs: ['20', '55.5', '4.5', '-1'], out: ['Enter a donation, or -1 to stop', 'Donations: 3', 'Total: 80', 'Largest: 55.5']}, {inputs: ['-1'], out: ['Enter a donation, or -1 to stop', 'No donations']}],
    }),
    q('8.1b', 4, 'Rewrite this pseudocode so that it does exactly the same job with a WHILE loop instead of a FOR loop. Then state why a FOR loop is the better choice here.', [
      'Sets the counter to 1 before the loop: Number ← 1',
      'WHILE Number <= 12 DO / WHILE Number < 13 DO',
      'Adds 1 to the counter inside the loop: Number ← Number + 1',
      'A FOR loop is better because the number of repetitions is known in advance / you know how many times it repeats / it is a count-controlled loop / the FOR loop changes the counter itself (so it cannot be forgotten)',
    ], 'Number ← 1\nWHILE Number <= 12 DO\n    OUTPUT Number * 7\n    Number ← Number + 1\nENDWHILE\nA FOR loop is better because the number of repetitions is known in advance.', {
      code: 'FOR Number ← 1 TO 12\n    OUTPUT Number * 7\nNEXT Number',
      test: [{upTo: 'ENDWHILE', inputs: [], out: Array.from({length: 12}, (_, i) => String((i + 1) * 7))}],
    }),
    q('8.1c', 4, 'The variable `Word` contains "Algorithm". Complete the table to show what each expression returns.', [
      'Row “LENGTH(Word)”: 9',
      'Row “SUBSTRING(Word, 5, 4)”: rith',
      'Row “UCASE(SUBSTRING(Word, 1, 4))”: ALGO',
      'Row “SUBSTRING(Word, LENGTH(Word), 1)”: m',
    ], 'Expression   Value returned\nLENGTH(Word)   9\nSUBSTRING(Word, 5, 4)   rith\nUCASE(SUBSTRING(Word, 1, 4))   ALGO\nSUBSTRING(Word, LENGTH(Word), 1)   m', {
      table: {head: ['Expression', 'Value returned'], rows: [['LENGTH(Word)', ''], ['SUBSTRING(Word, 5, 4)', ''], ['UCASE(SUBSTRING(Word, 1, 4))', ''], ['SUBSTRING(Word, LENGTH(Word), 1)', '']]}, evaluate: 'Word ← "Algorithm"',
    }),
    q('8.1c', 5, 'Write an algorithm in pseudocode that inputs a sentence and counts how many times the letter "e" appears in it, as a capital or a small letter. Output the count.', [
      'Initialises a counter to 0',
      'A loop from 1 to LENGTH(Sentence)',
      'Uses SUBSTRING (to take one character at a time)',
      'Compares the character with "e", using LCASE / UCASE or checking for both "e" and "E"',
      'Adds 1 to the counter when it matches, and outputs the count after the loop',
    ], 'DECLARE Sentence : STRING\nDECLARE Index, Count : INTEGER\nOUTPUT "Enter a sentence"\nINPUT Sentence\nCount ← 0\nFOR Index ← 1 TO LENGTH(Sentence)\n    IF LCASE(SUBSTRING(Sentence, Index, 1)) = "e"\n      THEN\n        Count ← Count + 1\n    ENDIF\nNEXT Index\nOUTPUT "Number of e: ", Count', {
      test: [{inputs: ['Every evening we eat'], out: ['Enter a sentence', 'Number of e: 6']}],
    }),
    q('8.1c', 5, 'Write an algorithm in pseudocode that uses the library routine RANDOM to simulate tossing a coin 100 times. Store the result of each toss as 0 (tails) or 1 (heads), and output how many times the coin lands on heads.', [
      'Initialises the count of heads to 0 before the loop',
      'A loop that repeats 100 times',
      'Uses ROUND(RANDOM(), 0) to give 0 or 1 / uses RANDOM() and compares the value with 0.5',
      'IF the result is 1, adds 1 to the count of heads',
      'Outputs the number of heads after the loop',
    ], 'DECLARE Toss, Coin, Heads : INTEGER\nHeads ← 0\nFOR Toss ← 1 TO 100\n    Coin ← ROUND(RANDOM(), 0)\n    IF Coin = 1\n      THEN\n        Heads ← Heads + 1\n    ENDIF\nNEXT Toss\nOUTPUT "Number of heads: ", Heads', {test: [{inputs: [], match: /^Number of heads: (3[5-9]|[45]\d|6[0-5])$/}]}),
    q('8.1d', 5, 'Write a procedure called TimesTable that takes one integer parameter and outputs the first ten lines of that times table, for example 4 x 1 = 4. Then write the pseudocode that calls the procedure to output the 7 times table.', [
      'PROCEDURE TimesTable with one parameter, e.g. (Number : INTEGER)',
      'A loop from 1 to 10 inside the procedure',
      'Outputs the number, the counter and Number * Count on each line',
      'Ends the procedure with ENDPROCEDURE',
      'CALL TimesTable(7)',
    ], 'PROCEDURE TimesTable(Number : INTEGER)\n    DECLARE Count : INTEGER\n    FOR Count ← 1 TO 10\n        OUTPUT Number, " x ", Count, " = ", Number * Count\n    NEXT Count\nENDPROCEDURE\n\nCALL TimesTable(7)', {
      test: [{inputs: [], out: Array.from({length: 10}, (_, i) => `7 x ${i + 1} = ${7 * (i + 1)}`)}],
    }),
    q('8.1d', 4, 'Look at the pseudocode. (a) Name one global variable and one local variable. (b) State the output. (c) Give one reason why programmers prefer local variables.', [
      '(a) Global variable: Price',
      '(a) Local variable: Saving',
      '(b) The output is 90',
      '(c) A local variable cannot be changed by mistake by another part of the program / the subroutine can be reused in another program / the same name can be used in another subroutine',
    ], '(a) The global variable is Price. The local variable is Saving.\n(b) The output is 90.\n(c) A local variable cannot be changed by mistake by another part of the program, so errors are easier to find.', {
      code: 'DECLARE Price : REAL\n\nFUNCTION Discount(Amount : REAL) RETURNS REAL\n    DECLARE Saving : REAL\n    Saving ← Amount * 0.25\n    RETURN Amount - Saving\nENDFUNCTION\n\nPrice ← 120\nOUTPUT Discount(Price)',
      probe: {inputs: [], out: '90'},
    }),
    q('8.2', 4, 'Write an algorithm in pseudocode that inputs ten names into an array, and then outputs the names in the reverse order to the order in which they were entered.', [
      'Declares an array with ten elements of type STRING: ARRAY[1:10] OF STRING',
      'A loop from 1 to 10 that inputs each name into the array',
      'A second loop that counts from 10 down to 1: FOR Index ← 10 TO 1 STEP -1 / a loop that outputs Names[11 − Index]',
      'Outputs the element of the array using the index: OUTPUT Names[Index]',
    ], 'DECLARE Names : ARRAY[1:10] OF STRING\nDECLARE Index : INTEGER\nFOR Index ← 1 TO 10\n    OUTPUT "Enter a name"\n    INPUT Names[Index]\nNEXT Index\nFOR Index ← 10 TO 1 STEP -1\n    OUTPUT Names[Index]\nNEXT Index', {
      test: [{inputs: [...'ABCDEFGHIJ'], out: [...Array(10).fill('Enter a name'), ...'JIHGFEDCBA']}],
    }),
    q('8.2', 7, 'A theatre has 12 rows of 20 seats. The 2D array `Booked[1:12, 1:20]` of type BOOLEAN stores TRUE for a seat that is booked and FALSE for a seat that is free. Write an algorithm in pseudocode that outputs the number of free seats in each row, the number of free seats in the whole theatre, and a message if the theatre is full.', [
      'Initialises the total number of free seats to 0 before the loops',
      'An outer loop from 1 to 12 for the rows',
      'FreeInRow ← 0 / sets the count for the row to 0 inside the outer loop',
      'An inner loop from 1 to 20 for the seats',
      'IF Booked[Row, Seat] = FALSE, adds 1 to the count for the row',
      'Outputs the row number and the number of free seats (after the inner loop), and adds it to the total',
      'Outputs the total after both loops, and a message if the total is 0',
    ], 'DECLARE Row, Seat, FreeInRow, FreeTotal : INTEGER\nFreeTotal ← 0\nFOR Row ← 1 TO 12\n    FreeInRow ← 0\n    FOR Seat ← 1 TO 20\n        IF Booked[Row, Seat] = FALSE\n          THEN\n            FreeInRow ← FreeInRow + 1\n        ENDIF\n    NEXT Seat\n    OUTPUT "Row ", Row, " free seats: ", FreeInRow\n    FreeTotal ← FreeTotal + FreeInRow\nNEXT Row\nOUTPUT "Total free seats: ", FreeTotal\nIF FreeTotal = 0\n  THEN\n    OUTPUT "The theatre is full"\nENDIF', {
      test: [
        {before: 'DECLARE Booked : ARRAY[1:12, 1:20] OF BOOLEAN\nDECLARE R, S : INTEGER\nFOR R ← 1 TO 12\n    FOR S ← 1 TO 20\n        Booked[R, S] ← S > R\n    NEXT S\nNEXT R', inputs: [], out: [...Array.from({length: 12}, (_, i) => `Row ${i + 1} free seats: ${i + 1}`), 'Total free seats: 78']},
        {before: 'DECLARE Booked : ARRAY[1:12, 1:20] OF BOOLEAN\nDECLARE R, S : INTEGER\nFOR R ← 1 TO 12\n    FOR S ← 1 TO 20\n        Booked[R, S] ← TRUE\n    NEXT S\nNEXT R', inputs: [], out: [...Array.from({length: 12}, (_, i) => `Row ${i + 1} free seats: 0`), 'Total free seats: 0', 'The theatre is full']},
      ],
    }),
    q('8.3', 3, 'A game stores the ten highest scores in a file. (a) Explain why a file is used instead of an array. (b) Explain why the file must be closed after the scores have been written.', [
      '(a) The data in an array is lost when the program ends / is lost when the power is turned off / an array is in RAM, so its data is lost',
      '(a) A file is stored permanently, so the scores can be read the next time the game runs',
      '(b) Closing the file makes sure that all the data is saved / lets another program or part of the program open it',
    ], '(a) An array is held in RAM, so its data is lost when the program ends. A file is stored permanently on secondary storage, so the scores can be read the next time the game runs.\n(b) Closing the file makes sure that all the data has been saved and that another program can open the file.'),
    q('8.3', 6, 'The file "Visitors.txt" contains one line: the total number of visitors to a museum so far. Write an algorithm in pseudocode that reads this total, inputs the number of visitors today, adds it to the total and writes the new total back to the file. Output the new total.', [
      'OPENFILE … FOR READ',
      'Uses READFILE (to read the total into a variable)',
      'Uses CLOSEFILE (before the file is opened again)',
      'Inputs the number of visitors today and adds it to the total',
      'OPENFILE … FOR WRITE',
      'Uses WRITEFILE (to store the new total), then outputs it',
    ], 'DECLARE Total, Today : INTEGER\nOPENFILE "Visitors.txt" FOR READ\nREADFILE "Visitors.txt", Total\nCLOSEFILE "Visitors.txt"\nOUTPUT "Visitors today?"\nINPUT Today\nTotal ← Total + Today\nOPENFILE "Visitors.txt" FOR WRITE\nWRITEFILE "Visitors.txt", Total\nCLOSEFILE "Visitors.txt"\nOUTPUT "New total: ", Total', {
      test: [{files: {'Visitors.txt': '1200\n'}, inputs: ['35'], out: ['Visitors today?', 'New total: 1235']}],
    }),
  ],
  9: [
    q('9.1', 4, 'A garden centre uses the table PLANTS. Complete the answer table: give the number of fields and records in PLANTS, and the most suitable data type for the fields Price and Indoor.', [
      'Row “Number of fields”: 6',
      'Row “Number of records”: 7',
      'Row “Data type of Price”: real',
      'Row “Data type of Indoor”: Boolean',
    ], 'About PLANTS   Answer\nNumber of fields   6\nNumber of records   7\nData type of Price   real\nData type of Indoor   Boolean', {data: PLANTS, table: {head: ['About PLANTS', 'Answer'], rows: [['Number of fields', ''], ['Number of records', ''], ['Data type of Price', ''], ['Data type of Indoor', '']]}}),
    q('9.2', 3, 'A school wants to use the field Name as the primary key of its STUDENTS table. (a) Explain why Name is not suitable. (b) Suggest a suitable primary key and explain why it is better.', [
      '(a) Two students may have the same name / the name is not unique',
      '(b) A student ID field / StudentID / a registration number field',
      '(b) Every student has a different ID / it is unique / it identifies one record',
    ], '(a) Two students may have the same name, so the field is not unique.\n(b) A student ID field would be suitable. Every student has a different ID, so it identifies one record only.'),
    q('9.3', 4, 'Using the PLANTS table, write an SQL query to display the Name and Price of every flower, with the cheapest first.', [
      'SELECT Name, Price',
      'FROM PLANTS',
      'WHERE Type = "Flower"',
      'ORDER BY Price ASC (ASC optional)',
    ], "SELECT Name, Price\nFROM PLANTS\nWHERE Type = 'Flower'\nORDER BY Price ASC;", {data: PLANTS, sql: {name: 'PLANTS', rows: [['Tulip', 3.2], ['Rose', 8], ['Orchid', 15]]}}),
    q('9.3', 4, 'This SQL query is run on the PLANTS table. (a) Write down the output of the query. (b) State what would change if DESC were changed to ASC.', [
      '(a) The plants shown are Mint, Tulip and Rose only',
      '(a) They are in the order Tulip, Rose, Mint',
      '(a) Only the Name field is shown (nothing else is listed)',
      '(b) The same names would be shown in alphabetical order / in the opposite order: Mint, Rose, Tulip',
    ], '(a) Tulip, Rose, Mint. Only the Name field is shown, with one name on each line.\n(b) The same names would be shown in alphabetical order, from A to Z: Mint, Rose, Tulip.', {
      data: PLANTS, code: 'SELECT Name\nFROM PLANTS\nWHERE Indoor = FALSE\nORDER BY Name DESC;', sql: {name: 'PLANTS', run: true, rows: [['Tulip'], ['Rose'], ['Mint']]},
    }),
    q('9.4', 5, 'A school lists its trips in the table TRIPS. Write an SQL query to display the Place and Cost of every trip that is not full and either lasts 1 day or costs less than 500. Sort the results by Cost, with the most expensive first.', [
      'SELECT Place, Cost FROM TRIPS',
      'WHERE Full = FALSE',
      'Joins the conditions for Days and Cost with OR: Days = 1 OR Cost < 500',
      'Joins them to the first condition with AND, with brackets around the OR part',
      'ORDER BY Cost DESC',
    ], 'SELECT Place, Cost\nFROM TRIPS\nWHERE Full = FALSE AND (Days = 1 OR Cost < 500)\nORDER BY Cost DESC;\n\nThe two conditions for Days and Cost are joined with OR inside brackets, and joined to the first condition with AND.', {data: TRIPS, sql: {name: 'TRIPS', rows: [['Taman Negara', 450], ['Ipoh', 110], ['Malacca', 95]]}}),
    q('9.4', 4, 'Using the TRIPS table: (a) state the output of `SELECT COUNT(TripID) FROM TRIPS WHERE Days > 1;` (b) state the output of `SELECT SUM(Places) FROM TRIPS WHERE Full = FALSE;` (c) explain the difference between COUNT and SUM.', [
      '(a) 4',
      '(b) 140',
      '(c) COUNT gives the number of records (that meet the condition)',
      '(c) SUM adds up the values in a numeric field',
    ], '(a) 4\n(b) 30 + 20 + 45 + 45 = 140\n(c) COUNT gives the number of records that meet the condition. SUM adds up the values in a numeric field.', {
      data: TRIPS, sql: {name: 'TRIPS', queries: [['SELECT COUNT(TripID) FROM TRIPS WHERE Days > 1;', 4], ['SELECT SUM(Places) FROM TRIPS WHERE Full = FALSE;', 140]]},
    }),
    q('9.4', 4, 'This SQL query should display the Name and Stock of all herbs with more than 30 in stock, in alphabetical order of name. It contains four errors. Write the correct version of each line that has an error.', [
      'SELECT Name, Stock (a comma is needed between the fields)',
      'FROM PLANTS (the name of the table, not a field)',
      'AND instead of OR: WHERE Type = "Herb" AND Stock > 30',
      'ORDER BY Name (not SORT BY)',
    ], "SELECT Name, Stock\nFROM PLANTS\nWHERE Type = 'Herb' AND Stock > 30\nORDER BY Name ASC;", {
      data: PLANTS, code: "SELECT Name Stock\nFROM Type\nWHERE Type = 'Herb' OR Stock > 30\nSORT BY Name;", sql: {name: 'PLANTS', rows: [['Basil', 40], ['Mint', 35]]},
    }),
  ],
  10: [
    q('10.1', 4, 'The logic circuit has two inputs and uses only AND, OR and NOT gates. (a) Write the logic expression for the circuit. (b) Complete the truth table. (c) Name the single gate that has the same truth table.', [
      '(a) X = (NOT A) AND (NOT B)',
      '(b) Rows 00, 01: X = 1, 0',
      '(b) Rows 10, 11: X = 0, 0',
      '(c) NOR gate',
    ], '(a) X = (NOT A) AND (NOT B)\n(b)\nA   B   X\n0   0   1\n0   1   0\n1   0   0\n1   1   0\n(c) A NOR gate', {circuit: 'X = (NOT A) AND (NOT B)', table: truth(['A', 'B'], ['X'])}),
    q('10.1', 3, 'A machine has a safety guard sensor G (1 = guard closed) and a start button S (1 = pressed). Its motor should run only when the guard is closed and the button is pressed. (a) Name the logic gate that should connect G and S to the motor. (b) State how many of the four possible input combinations make the motor run. (c) Explain why an OR gate would be dangerous here.', [
      '(a) AND (gate)',
      '(b) 1 (combination: G = 1 and S = 1) / only one combination',
      '(c) With an OR gate the motor would run when the button is pressed even if the guard is open',
    ], '(a) An AND gate\n(b) Only 1 combination, G = 1 and S = 1, makes the motor run.\n(c) With an OR gate the output is 1 when either input is 1, so the motor would run when the button is pressed even if the guard is open.'),
    q('10.2', 4, 'Each row of the table gives the outputs of one logic gate for the inputs 00, 01, 10 and 11, in that order. Complete the table to name each gate.', [
      'Row “0, 1, 1, 0”: XOR / EOR',
      'Row “1, 1, 1, 0”: NAND',
      'Row “0, 0, 0, 1”: AND',
      'Row “1, 0, 0, 0”: NOR',
    ], 'Outputs   Gate\n0, 1, 1, 0   XOR\n1, 1, 1, 0   NAND\n0, 0, 0, 1   AND\n1, 0, 0, 0   NOR', {table: {head: ['Outputs', 'Gate'], rows: [['0, 1, 1, 0', ''], ['1, 1, 1, 0', ''], ['0, 0, 0, 1', ''], ['1, 0, 0, 0', '']]}}),
    q('10.2', 4, 'Both inputs of a NAND gate are connected to the same input, A. (a) Complete the truth table. (b) State which single gate this circuit replaces. (c) Suggest one reason why a manufacturer might build a circuit from NAND gates only.', [
      '(a) Row “0”: 1',
      '(a) Row “1”: 0',
      '(b) A NOT gate',
      '(c) Only one type of gate is needed, so it is cheaper / simpler to make',
    ], 'A   X\n0   1\n1   0\n(b) It replaces a NOT gate.\n(c) Only one type of gate is needed, so the circuit is cheaper and simpler to make.', {circuit: 'X = A NAND A', table: truth(['A'], ['X'])}),
    q('10.3', 4, 'Write the logic expression for this logic circuit. Do not simplify it.', [
      'A NAND B (for the first gate)',
      'NOT C (for the second gate)',
      'OR (for the last gate, which joins the two)',
      'X = (A NAND B) OR (NOT C), with brackets in the correct places',
    ], 'The first gate is A NAND B. The second gate is NOT C. The two parts are joined by OR.\nX = (A NAND B) OR (NOT C)', {circuit: 'X = (A NAND B) OR (NOT C)'}),
    q('10.3', 4, 'Draw the logic circuit for the expression X = (A NOR B) AND (B XOR C). Do not simplify it. Draw it on paper, then describe it here: name each gate and say what goes into it.', [
      'A and B go into a NOR gate',
      'B and C go into an XOR gate',
      'An AND gate joins the outputs of the two gates',
      'B is connected to both gates, the NOR and the XOR',
    ], 'A NOR gate has inputs A and B. An XOR gate has inputs B and C, so input B is connected to both the NOR gate and the XOR gate. The outputs of these two gates are the inputs of an AND gate. The output of the AND gate is X.', {modelCircuit: 'X = (A NOR B) AND (B XOR C)'}),
    q('10.3', 3, 'The truth table shows the output of a logic circuit that uses one NOT gate and one AND gate. (a) Write down the row of the table in which X = 1. (b) Write a logic expression for X.', [
      '(a) A = 1, B = 0 gives X = 1',
      '(b) NOT B',
      '(b) X = A AND (NOT B)',
    ], '(a) A = 1, B = 0, X = 1\n(b) X = A AND (NOT B)', {table: {head: ['A', 'B', 'X'], rows: [['0', '0', '0'], ['0', '1', '0'], ['1', '0', '1'], ['1', '1', '0']]}}),
    q('10.4', 4, 'Complete the truth table for this logic circuit. P is the output of the gate connected to A and B. Q is the output of the gate connected to C.', [
      'Rows 000, 001: X = 1, 1',
      'Rows 010, 011: X = 0, 1',
      'Rows 100, 101: X = 0, 1',
      'Rows 110, 111: X = 1, 1',
    ], 'A   B   C   P   Q   X\n0   0   0   0   1   1\n0   0   1   0   0   1\n0   1   0   1   1   0\n0   1   1   1   0   1\n1   0   0   1   1   0\n1   0   1   1   0   1\n1   1   0   0   1   1\n1   1   1   0   0   1', {circuit: 'X = (A XOR B) NAND (NOT C)', table: truth(['A', 'B', 'C'], ['P', 'Q', 'X'])}),
    q('10.4', 5, 'Consider the logic expression X = ((NOT A) AND B) OR (B AND C). (a) Complete the truth table. (b) State the value of X whenever B = 0, and explain why.', [
      '(a) Rows 000, 001: X = 0, 0',
      '(a) Rows 010, 011: X = 1, 1',
      '(a) Rows 100, 101: X = 0, 0',
      '(a) Rows 110, 111: X = 0, 1',
      '(b) X is always 0, because B is an input to both AND gates, so both outputs are 0',
    ], 'A   B   C   X\n0   0   0   0\n0   0   1   0\n0   1   0   1\n0   1   1   1\n1   0   0   0\n1   0   1   0\n1   1   0   0\n1   1   1   1\n(b) X is always 0, because B is an input to both AND gates, so both of their outputs are 0.', {circuit: 'X = ((NOT A) AND B) OR (B AND C)', table: truth(['A', 'B', 'C'], ['X'])}),
    q('10.5', 6, 'A greenhouse has three inputs: H = 1 when it is hot, D = 1 when the soil is dry and N = 1 when it is night. The sprinkler W switches on (W = 1) when the soil is dry and it is not night, or when it is hot and the soil is dry. (a) Write a logic expression for W. Do not simplify it. (b) Complete the truth table.', [
      '(a) NOT N joined to D with AND',
      '(a) W = (D AND (NOT N)) OR (H AND D)',
      '(b) Rows 000, 001: W = 0, 0',
      '(b) Rows 010, 011: W = 1, 0',
      '(b) Rows 100, 101: W = 0, 0',
      '(b) Rows 110, 111: W = 1, 1',
    ], '(a) W = (D AND (NOT N)) OR (H AND D)\n(b)\nH   D   N   W\n0   0   0   0\n0   0   1   0\n0   1   0   1\n0   1   1   0\n1   0   0   0\n1   0   1   0\n1   1   0   1\n1   1   1   1', {table: truth(['H', 'D', 'N'], ['W']), expr: 'W = (D AND (NOT N)) OR (H AND D)'}),
    q('10.5', 4, 'A light at the top of the stairs has two switches, A and B, and a power switch, P. The light L is on (L = 1) when the power is on (P = 1) and exactly one of A and B is on. (a) Write a logic expression for L that uses only two gates. (b) State the value of L when A = 1, B = 1 and P = 1, and explain why. (c) Name the two gates.', [
      '(a) A XOR B (because exactly one switch must be on)',
      '(a) L = (A XOR B) AND P',
      '(b) L is 0, because the XOR gate gives 0 when both switches are on / XOR gives 0 when its inputs are the same',
      '(c) One XOR gate and one AND gate',
    ], '(a) L = (A XOR B) AND P. XOR is used because exactly one switch must be on.\n(b) L is 0. Both switches are on, so the XOR gate gives 0 and the AND gate gives 0.\n(c) One XOR gate and one AND gate.', {modelCircuit: 'L = (A XOR B) AND P'}),
  ],
};
