// Cambridge IGCSE Computer Science (0478, 2026-2028) - Paper 2 content
// Topics 7-10: Algorithm design and problem-solving, Programming, Databases, Boolean logic.
// Pseudocode follows Cambridge 0478 conventions. Truth tables and SQL results were generated
// and checked programmatically.
import {MORE_P2} from './written-p2.js?v=1';

export const PAPER2 = [
  {
    "id": "7",
    "paper": 2,
    "emoji": "🧩",
    "title": "Algorithm design and problem-solving",
    "subtitle": "Plan it, design it, trace it, test it",
    "summary": "How programmers turn a problem into a reliable algorithm: the development life cycle, decomposition, flowcharts and pseudocode, the standard searching and sorting methods, validation, testing and trace tables. These skills appear in almost every Paper 2 question.",
    "subtopics": [
      {
        "id": "7.1",
        "title": "Program development life cycle",
        "objectives": [
          "Name the four stages of the program development life cycle: analysis, design, coding and testing",
          "Describe what happens in each stage and what each stage produces",
          "Explain how abstraction is used during analysis to remove unnecessary detail",
          "Explain how decomposition breaks a problem into smaller, more manageable sub-problems",
          "Explain what a requirements specification is and why it is written",
          "Explain why coding and testing are carried out iteratively"
        ],
        "notes": [
          {
            "h": "The four stages",
            "body": "The **program development life cycle** (PDLC) is the series of stages a programmer works through to turn a problem into a working program. For IGCSE you need four stages: **analysis**, **design**, **coding** and **testing**.\n\nThe stages are normally followed in order, but it is not a one-way street. If testing shows that the program does not do what it should, the developer goes back to coding, or even back to design, and then tests again. Going round the stages more than once like this is called **iteration**. Working in stages stops a programmer from jumping straight into code before they properly understand the problem, which is one of the most common reasons programs end up being wrong.",
            "table": {
              "head": [
                "Stage",
                "Key question",
                "Typical output"
              ],
              "rows": [
                [
                  "Analysis",
                  "What exactly must the program do?",
                  "Requirements specification"
                ],
                [
                  "Design",
                  "How will the program do it?",
                  "Structure diagrams, flowcharts, pseudocode"
                ],
                [
                  "Coding",
                  "How do we write it in a real language?",
                  "Program code, tested modules"
                ],
                [
                  "Testing",
                  "Does it work for every kind of data?",
                  "Test plan, test data, test results"
                ]
              ]
            }
          },
          {
            "h": "Analysis: abstraction and decomposition",
            "body": "In the analysis stage the problem is investigated until it is clearly understood. The developer works out what the program must do, what data goes in and what information comes out. The results are written up as a list of **requirements** (a requirements specification), which later becomes the checklist used in testing.\n\nTwo thinking tools are used here. **Abstraction** means keeping only the details that matter for solving the problem and ignoring everything else. A program that works out bus fares needs the stops and the distances between them, not the colour of the buses. **Decomposition** means breaking a big problem into smaller sub-problems. Each smaller part is easier to understand, can be designed, coded and tested on its own, and can be shared out between members of a team."
          },
          {
            "h": "Design",
            "body": "Once the requirements are known, the design stage plans **how** the program will meet them, before any real code is written. The designer decides how the problem splits into tasks and how each task will be carried out step by step.\n\nThe main design tools are **structure diagrams** (showing how the system is decomposed into sub-systems), **flowcharts** (showing the steps and decisions of an algorithm using standard symbols) and **pseudocode** (the algorithm written in structured, English-like statements that are not tied to any one programming language). Designers also plan the data: which variables and constants are needed, their data types, any arrays or files, and which validation rules will be used. A clear design makes coding quicker and mistakes easier to spot."
          },
          {
            "h": "Coding and iterative testing",
            "body": "In the coding stage the design is turned into a program written in a high-level language such as Python, Java or Visual Basic. Programmers rarely write the whole program in one go. Instead they write one module, run it, find and fix the errors, then run it again, repeating until that module works. This cycle of code, test, correct, re-test is called **iterative testing**.\n\nGood coding practice matters here too. Using meaningful identifiers, comments, constants and well-named procedures and functions makes the code easier for the programmer (and anyone else) to read, debug and update later. This is what is meant by a **maintainable** program."
          },
          {
            "h": "Testing the complete program",
            "body": "When all modules have been written they are joined together and the whole program is tested to check that it works correctly and meets every requirement from the analysis stage.\n\nTesting is planned, not random. A **test plan** lists each test, the **test data** to be used and the **expected result**. The tester runs each test, records the actual result and compares the two. If they differ, the cause is found, the code is corrected and the test is repeated. Good test plans use normal, abnormal, extreme and boundary data (see 7.5) so the program is checked with sensible values, silly values and values right at the edge of what is allowed."
          }
        ],
        "keyTerms": [
          [
            "Program development life cycle",
            "The stages followed when developing a program: analysis, design, coding and testing."
          ],
          [
            "Analysis",
            "The stage in which the problem is investigated and the requirements of the program are identified."
          ],
          [
            "Requirements specification",
            "A document listing everything the finished program must be able to do."
          ],
          [
            "Abstraction",
            "Removing unnecessary detail from a problem so that only the information needed to solve it is kept."
          ],
          [
            "Decomposition",
            "Breaking a complex problem down into smaller sub-problems that are easier to solve."
          ],
          [
            "Design",
            "The stage in which the solution is planned using structure diagrams, flowcharts and/or pseudocode."
          ],
          [
            "Coding",
            "The stage in which the design is written as a program in a programming language."
          ],
          [
            "Iterative testing",
            "Repeatedly testing a module, correcting errors and re-testing until it works."
          ],
          [
            "Test plan",
            "A list of the tests to be carried out, including the test data and the expected result of each."
          ]
        ],
        "worked": [
          {
            "q": "A cinema wants a program that lets customers book seats online. (a) Give two examples of how abstraction could be used. (b) Decompose the problem into four sub-problems.",
            "steps": [
              "Abstraction means keeping only what the booking program actually needs. For each detail ask: \"Does the program need this to book a seat?\"",
              "Needed: film title, showing date and time, seat row and number, ticket type and price, customer email address.",
              "Not needed: the storyline of the film, the colour of the seats, the name of the projectionist, the brand of popcorn.",
              "Decomposition: list the main jobs in the order a customer meets them.",
              "Choose a film and showing -> show the seating plan and choose seats -> work out the total cost -> take payment and send a confirmation."
            ],
            "answer": "(a) e.g. Store only the film title, time, seat numbers and ticket prices; ignore details such as the plot of the film or the colour of the seats. (b) e.g. 1 Select a showing; 2 Choose seats from the seating plan; 3 Calculate the total cost; 4 Process payment and email a confirmation."
          },
          {
            "q": "A program has been coded and every module works on its own. When the modules are joined, the total price shown at the end is wrong. Which stage(s) of the life cycle will the developer return to, and why?",
            "steps": [
              "The problem was found during the testing stage.",
              "The developer must find where the error is. If the calculation was coded wrongly, they return to the coding stage to correct it.",
              "If the design itself was wrong (for example the algorithm forgot to add delivery costs), they return to the design stage, correct the algorithm, then recode that part.",
              "After the correction the program is tested again with the same test data to check the actual result now matches the expected result."
            ],
            "answer": "They return to coding (or to design if the algorithm itself was wrong), correct the error, then repeat the testing stage. This shows the life cycle is iterative."
          }
        ],
        "mistakes": [
          "Mixing up abstraction and decomposition: abstraction removes unnecessary detail; decomposition splits a problem into smaller parts.",
          "Saying testing only happens at the very end. Modules are tested iteratively while they are coded, and then the whole program is tested.",
          "Adding stages such as \"implementation\", \"maintenance\" or \"evaluation\" – the 0478 life cycle has exactly four stages: analysis, design, coding and testing."
        ],
        "examTips": [
          "If asked to describe a stage, say what happens and give an example of an activity or output, e.g. \"Design – the algorithm is planned using a flowchart or pseudocode.\"",
          "Always tie abstraction and decomposition answers to the scenario in the question. Generic definitions alone rarely get full marks."
        ]
      },
      {
        "id": "7.2",
        "title": "Computer systems, sub-systems and decomposition",
        "objectives": [
          "Understand that every computer system is made up of sub-systems, which can be made of further sub-systems",
          "Decompose a problem into its component parts: inputs, processes, outputs and storage",
          "Draw and interpret structure diagrams",
          "Identify the standard flowchart symbols and use them correctly",
          "Write and interpret algorithms written in pseudocode",
          "Explain the purpose of a given algorithm"
        ],
        "notes": [
          {
            "h": "Systems and sub-systems",
            "body": "A **computer system** combines software, data, hardware, communications and people. Large systems are far too complicated to design in one piece, so they are built from smaller **sub-systems**, each with one job. Each sub-system can be broken down again into even smaller sub-systems.\n\nFor example, an online shop could be split into: user accounts, product catalogue, shopping basket, payment and delivery. The payment sub-system could be split again into: check card details, contact the bank, and record the transaction. Breaking a system down level by level until every part is simple enough to solve is called **top-down design**, and it is a form of decomposition."
          },
          {
            "h": "Inputs, processes, outputs and storage",
            "body": "Whatever the problem, you can decompose it by asking four questions. What data goes **in**? What must be **done** to it? What information comes **out**? What needs to be **kept** for later? Thinking about these four parts helps you plan variables, calculations and output before you write a single line of pseudocode.\n\nThe table shows this for a program that works out a student's average test score.",
            "table": {
              "head": [
                "Component",
                "Meaning",
                "Example: average test score"
              ],
              "rows": [
                [
                  "Inputs",
                  "Data entered into the system",
                  "Student name and five test marks"
                ],
                [
                  "Processes",
                  "Calculations and decisions carried out on the data",
                  "Add the five marks, divide by 5, compare with the pass mark"
                ],
                [
                  "Outputs",
                  "Information produced by the system",
                  "The average mark and the message \"Pass\" or \"Fail\""
                ],
                [
                  "Storage",
                  "Data kept so it can be used later",
                  "Marks and averages saved to a file"
                ]
              ]
            }
          },
          {
            "h": "Structure diagrams",
            "body": "A **structure diagram** shows the decomposition of a system as a hierarchy. The top box is the whole system. Each box is split into the smaller tasks it is made of, shown as boxes on the next level down, joined by lines. Reading a level from left to right usually follows the order in which the tasks happen.\n\nIn the exam you draw boxes joined by lines. The outline below shows the same idea in text form for a burglar alarm system.",
            "code": "Burglar alarm system\n|-- Set / unset alarm\n|     |-- Input PIN\n|     |-- Check PIN\n|-- Detect intruder\n|     |-- Read door sensor\n|     |-- Read motion sensor\n|-- Raise alarm\n      |-- Sound siren\n      |-- Send text message to owner",
            "lang": "text"
          },
          {
            "h": "Flowchart symbols",
            "body": "A **flowchart** shows an algorithm as a diagram. Each type of step has its own symbol, joined by arrows (flow lines) that show the order of the steps. A flowchart has one Start terminator and at least one Stop terminator. Every decision box has exactly two exits, labelled Yes and No (or True and False). A loop is drawn by a flow line that returns to an earlier step.",
            "table": {
              "head": [
                "Symbol",
                "Shape",
                "Used for"
              ],
              "rows": [
                [
                  "Terminator",
                  "Rounded rectangle (stadium shape)",
                  "START and STOP of the algorithm"
                ],
                [
                  "Process",
                  "Rectangle",
                  "An action or calculation, e.g. Total ← Total + Mark"
                ],
                [
                  "Input / Output",
                  "Parallelogram",
                  "INPUT of data or OUTPUT of results"
                ],
                [
                  "Decision",
                  "Diamond",
                  "A question with two exits labelled Yes / No"
                ],
                [
                  "Subroutine",
                  "Rectangle with an extra vertical line inside each side",
                  "Calling a procedure or function that is defined elsewhere"
                ],
                [
                  "Flow line",
                  "Arrow",
                  "Shows the direction and order of the steps"
                ]
              ]
            }
          },
          {
            "h": "Pseudocode",
            "body": "**Pseudocode** describes an algorithm using structured, English-like statements. It is not a real programming language, but it follows strict conventions so it can be converted into any language easily. In Cambridge pseudocode keywords are written in CAPITALS, the arrow `←` is used for assignment, identifiers are written in PascalCase (e.g. `PassMark`) and indentation shows which statements belong inside an IF or a loop. Comments start with `//`.",
            "code": "// Decide whether a student has passed\nDECLARE Mark : INTEGER\nCONSTANT PassMark ← 50\nOUTPUT \"Enter the mark\"\nINPUT Mark\nIF Mark >= PassMark\n  THEN\n    OUTPUT \"Pass\"\n  ELSE\n    OUTPUT \"Fail\"\nENDIF",
            "lang": "pseudocode"
          },
          {
            "h": "Explaining the purpose of an algorithm",
            "body": "Exam questions often show an algorithm and ask what it does. Work it out by looking for: what is input, what loop structure is used (how many times does it repeat?), what is being totalled, counted or compared, and what is output at the end. Then dry-run it with two or three simple values.\n\nIn the example below 20 temperatures are input. Each one below 0 makes `Count` go up by 1, and `Count` is output after the loop. So the purpose is: **to input 20 temperatures and output how many of them are below zero**. A vague answer such as \"it counts numbers\" would not score well – always say what is counted and under what condition.",
            "code": "Count ← 0\nFOR Index ← 1 TO 20\n    INPUT Temperature\n    IF Temperature < 0\n      THEN\n        Count ← Count + 1\n    ENDIF\nNEXT Index\nOUTPUT Count",
            "lang": "pseudocode"
          }
        ],
        "keyTerms": [
          [
            "Computer system",
            "A combination of software, data, hardware, communications and people working together."
          ],
          [
            "Sub-system",
            "A smaller part of a system that carries out one task; it may be broken down further."
          ],
          [
            "Top-down design",
            "Breaking a system down level by level into smaller and smaller sub-systems."
          ],
          [
            "Structure diagram",
            "A hierarchical diagram showing how a system is decomposed into sub-systems."
          ],
          [
            "Flowchart",
            "A diagram that shows the steps of an algorithm using standard symbols joined by flow lines."
          ],
          [
            "Pseudocode",
            "A structured, language-independent way of writing an algorithm using keywords and English-like statements."
          ],
          [
            "Algorithm",
            "A precise, ordered set of steps for solving a problem."
          ],
          [
            "Terminator",
            "The flowchart symbol (rounded rectangle) used to show the start or end of an algorithm."
          ],
          [
            "Decision symbol",
            "The diamond-shaped flowchart symbol containing a yes/no question."
          ]
        ],
        "worked": [
          {
            "q": "A flowchart is described as follows. START (terminator) → process: Count ← 0 → input: Value → decision: \"Value > 100?\" – the Yes exit goes to a process box Count ← Count + 1, then joins the No exit → decision: \"Value = -1?\" – the No exit flows back to the input Value box; the Yes exit goes to → output: Count → STOP. Write equivalent pseudocode and state the purpose of the algorithm.",
            "code": "Count ← 0\nREPEAT\n    INPUT Value\n    IF Value > 100\n      THEN\n        Count ← Count + 1\n    ENDIF\nUNTIL Value = -1\nOUTPUT Count",
            "steps": [
              "Count is set to 0 once, before anything repeats, so this goes at the top.",
              "The flow line from \"Value = -1?\" goes back up to the INPUT box. The test is at the end of the loop, so the loop body always runs at least once: this is a post-condition loop, written REPEAT … UNTIL.",
              "Inside the loop: INPUT Value, then the decision \"Value > 100?\" becomes an IF with no ELSE (the No exit simply carries on).",
              "The loop stops when Value = -1, so that is the UNTIL condition.",
              "After the loop, OUTPUT Count."
            ],
            "answer": "Purpose: it inputs values until -1 is entered and outputs how many of the values were greater than 100."
          },
          {
            "q": "A school library wants a system for lending books. Identify the inputs, processes, outputs and storage, and give the first level of a structure diagram.",
            "steps": [
              "Inputs: student ID, book ID (e.g. scanned barcode), date of loan.",
              "Processes: check the student is allowed to borrow, calculate the return date, check whether returned books are late and work out any fine.",
              "Outputs: confirmation message, return date, reminder letters for overdue books.",
              "Storage: details of books, students and current loans.",
              "First level of the structure diagram: put \"Library system\" in the top box and split it into the main jobs."
            ],
            "answer": "Library system → Manage students | Manage books | Lend a book | Return a book | Send overdue reminders."
          }
        ],
        "mistakes": [
          "Using a rectangle for input or output – inputs and outputs use a parallelogram; rectangles are for processes.",
          "Leaving the exits of a decision diamond unlabelled. Each exit must be labelled Yes or No.",
          "Describing an algorithm's purpose too vaguely (\"it adds numbers\"). Say what is input, what is calculated and what is output."
        ],
        "examTips": [
          "When converting a flowchart to pseudocode, look at where the loop-back arrow joins: a test before the loop body means WHILE; a test after the body means REPEAT … UNTIL.",
          "In structure diagrams, each box on a lower level must be a part of the box it hangs from – do not mix in steps from other branches."
        ]
      },
      {
        "id": "7.3",
        "title": "Standard methods of solution",
        "objectives": [
          "Write algorithms that use totalling and counting",
          "Write algorithms to find the maximum, minimum and average of a set of values",
          "Describe how a linear search works and write it in pseudocode",
          "Describe how a bubble sort works and write it in pseudocode",
          "Show the contents of a list after each pass of a bubble sort",
          "Explain how a flag can stop a bubble sort as soon as the list is sorted"
        ],
        "notes": [
          {
            "h": "Totalling and counting",
            "body": "**Totalling** keeps a running total: a variable starts at 0 before the loop, and each new value is added to it inside the loop. **Counting** keeps track of how many times something happens: a variable starts at 0 and has 1 added each time the event occurs.\n\nThe most important detail is where you **initialise** the variables. They must be set to 0 once, before the loop starts. If you set them inside the loop they are reset on every pass and the result is wrong.",
            "code": "DECLARE Total : REAL\nDECLARE Price : REAL\nDECLARE Expensive : INTEGER\nDECLARE Item : INTEGER\nTotal ← 0\nExpensive ← 0\nFOR Item ← 1 TO 10\n    OUTPUT \"Enter the price of item \", Item\n    INPUT Price\n    Total ← Total + Price               // totalling\n    IF Price > 20\n      THEN\n        Expensive ← Expensive + 1      // counting\n    ENDIF\nNEXT Item\nOUTPUT \"Total cost: \", Total\nOUTPUT \"Items costing more than 20: \", Expensive",
            "lang": "pseudocode"
          },
          {
            "h": "Maximum, minimum and average",
            "body": "To find the **maximum**, keep a variable holding the largest value seen so far. Compare every value with it; if the new value is bigger, it becomes the new maximum. The **minimum** works the same way with a less-than comparison.\n\nA safe starting point is the first value in the list. (If you start the maximum at 0 and every value is negative, the answer will wrongly be 0.) The **average** (mean) is the total divided by the number of values. It is calculated once, after the loop, and should be stored as a REAL.",
            "code": "DECLARE Marks : ARRAY[1:30] OF INTEGER\nDECLARE Highest : INTEGER\nDECLARE Lowest : INTEGER\nDECLARE Total : INTEGER\nDECLARE Index : INTEGER\nDECLARE Average : REAL\n// assume the 30 marks have already been stored in Marks\nHighest ← Marks[1]\nLowest ← Marks[1]\nTotal ← 0\nFOR Index ← 1 TO 30\n    IF Marks[Index] > Highest\n      THEN\n        Highest ← Marks[Index]\n    ENDIF\n    IF Marks[Index] < Lowest\n      THEN\n        Lowest ← Marks[Index]\n    ENDIF\n    Total ← Total + Marks[Index]\nNEXT Index\nAverage ← Total / 30\nOUTPUT \"Highest \", Highest, \" Lowest \", Lowest, \" Average \", Average",
            "lang": "pseudocode"
          },
          {
            "h": "Linear search",
            "body": "A **linear search** looks for an item by checking each element of a list in turn, starting with the first, until either the item is found or the end of the list is reached. It works on any list, sorted or unsorted, and is simple to write. Its weakness is speed: in a list of 10 000 items, the search might have to check all 10 000.\n\nThe version below uses a Boolean **flag**, `Found`, so the loop stops as soon as the item is found instead of checking the rest of the list.",
            "code": "DECLARE Names : ARRAY[1:10] OF STRING\nDECLARE Target : STRING\nDECLARE Index : INTEGER\nDECLARE Found : BOOLEAN\nOUTPUT \"Enter the name to find\"\nINPUT Target\nFound ← FALSE\nIndex ← 1\nWHILE Found = FALSE AND Index <= 10 DO\n    IF Names[Index] = Target\n      THEN\n        Found ← TRUE\n      ELSE\n        Index ← Index + 1\n    ENDIF\nENDWHILE\nIF Found = TRUE\n  THEN\n    OUTPUT Target, \" found at position \", Index\n  ELSE\n    OUTPUT Target, \" is not in the list\"\nENDIF",
            "lang": "pseudocode"
          },
          {
            "h": "Bubble sort",
            "body": "A **bubble sort** puts a list in order by comparing neighbouring pairs of items and swapping them if they are in the wrong order. One run through the list is called a **pass**. After the first pass the largest value has \"bubbled\" to the end, so each later pass can stop one place earlier.\n\nA Boolean flag (`Swap`) records whether any swap happened during a pass. If a whole pass makes no swaps, the list must already be sorted, so the algorithm stops early. Swapping needs a temporary variable (`Temp`) – without it, one of the two values would be overwritten and lost.",
            "code": "DECLARE Numbers : ARRAY[1:5] OF INTEGER\nDECLARE Top : INTEGER\nDECLARE Index : INTEGER\nDECLARE Temp : INTEGER\nDECLARE Swap : BOOLEAN\nTop ← 5\nREPEAT\n    Swap ← FALSE\n    FOR Index ← 1 TO Top - 1\n        IF Numbers[Index] > Numbers[Index + 1]\n          THEN\n            Temp ← Numbers[Index]\n            Numbers[Index] ← Numbers[Index + 1]\n            Numbers[Index + 1] ← Temp\n            Swap ← TRUE\n        ENDIF\n    NEXT Index\n    Top ← Top - 1\nUNTIL Swap = FALSE OR Top = 1",
            "lang": "pseudocode"
          },
          {
            "h": "Python equivalents",
            "body": "The same standard methods in Python. Remember that Python lists start at index 0, while Cambridge pseudocode arrays usually start at 1. Python can swap two items in one line, but in pseudocode you must use a temporary variable.",
            "code": "# Linear search\nnames = [\"Amir\", \"Bea\", \"Chen\", \"Lena\", \"Omar\"]\ntarget = input(\"Name to find: \")\nfound = False\nindex = 0\nwhile not found and index < len(names):\n    if names[index] == target:\n        found = True\n    else:\n        index = index + 1\nif found:\n    print(target, \"found at position\", index + 1)\nelse:\n    print(target, \"is not in the list\")\n\n# Bubble sort with a flag\nnumbers = [7, 3, 9, 1, 5]\ntop = len(numbers)\nswap = True\nwhile swap and top > 1:\n    swap = False\n    for i in range(top - 1):\n        if numbers[i] > numbers[i + 1]:\n            numbers[i], numbers[i + 1] = numbers[i + 1], numbers[i]\n            swap = True\n    top = top - 1\nprint(numbers)   # [1, 3, 5, 7, 9]",
            "lang": "python"
          }
        ],
        "keyTerms": [
          [
            "Totalling",
            "Keeping a running total by adding each value to a variable that started at 0."
          ],
          [
            "Counting",
            "Adding 1 to a variable each time a particular event happens."
          ],
          [
            "Initialise",
            "Give a variable its starting value before it is used, e.g. Total ← 0."
          ],
          [
            "Average (mean)",
            "The total of a set of values divided by how many values there are."
          ],
          [
            "Linear search",
            "A search that checks each item in a list in turn until the target is found or the list ends."
          ],
          [
            "Bubble sort",
            "A sort that repeatedly compares adjacent items and swaps them if they are in the wrong order."
          ],
          [
            "Pass",
            "One complete run through the list during a bubble sort."
          ],
          [
            "Flag",
            "A Boolean variable used to record whether something has happened, e.g. whether a swap was made."
          ]
        ],
        "worked": [
          {
            "q": "Use a bubble sort to put the list 7, 3, 9, 1, 5 into ascending order. Show every comparison and the list after each pass.",
            "steps": [
              "Pass 1 compares positions 1–2, 2–3, 3–4 and 4–5 (four comparisons). 7 > 3 so swap; 7 < 9 no swap; 9 > 1 swap; 9 > 5 swap. The largest value, 9, is now at the end.",
              "Pass 2 only needs to go up to position 4 (three comparisons). 3 < 7 no swap; 7 > 1 swap; 7 > 5 swap. Now 7 and 9 are in place.",
              "Pass 3 goes up to position 3 (two comparisons). 3 > 1 swap; 3 < 5 no swap.",
              "Pass 4 makes one comparison: 1 < 3, no swap. Swap is still FALSE at the end of the pass, so the algorithm stops.",
              "Total: 10 comparisons and 6 swaps."
            ],
            "answer": "After pass 1: 3, 7, 1, 5, 9. After pass 2: 3, 1, 5, 7, 9. After pass 3: 1, 3, 5, 7, 9. Pass 4 makes no swaps, so the sorted list is 1, 3, 5, 7, 9.",
            "table": {
              "head": [
                "Pass",
                "Comparison",
                "Swap?",
                "List after this comparison"
              ],
              "rows": [
                [
                  "1",
                  "7 and 3",
                  "Yes",
                  "3, 7, 9, 1, 5"
                ],
                [
                  "1",
                  "7 and 9",
                  "No",
                  "3, 7, 9, 1, 5"
                ],
                [
                  "1",
                  "9 and 1",
                  "Yes",
                  "3, 7, 1, 9, 5"
                ],
                [
                  "1",
                  "9 and 5",
                  "Yes",
                  "3, 7, 1, 5, 9"
                ],
                [
                  "2",
                  "3 and 7",
                  "No",
                  "3, 7, 1, 5, 9"
                ],
                [
                  "2",
                  "7 and 1",
                  "Yes",
                  "3, 1, 7, 5, 9"
                ],
                [
                  "2",
                  "7 and 5",
                  "Yes",
                  "3, 1, 5, 7, 9"
                ],
                [
                  "3",
                  "3 and 1",
                  "Yes",
                  "1, 3, 5, 7, 9"
                ],
                [
                  "3",
                  "3 and 5",
                  "No",
                  "1, 3, 5, 7, 9"
                ],
                [
                  "4",
                  "1 and 3",
                  "No",
                  "1, 3, 5, 7, 9"
                ]
              ]
            }
          },
          {
            "q": "The array Names holds: Amir, Bea, Chen, Lena, Omar (positions 1 to 5). Using the linear search algorithm, how many comparisons are needed to search for (a) \"Lena\" (b) \"Zara\"?",
            "steps": [
              "(a) Compare Names[1] \"Amir\" – no. Names[2] \"Bea\" – no. Names[3] \"Chen\" – no. Names[4] \"Lena\" – match, Found becomes TRUE and the loop stops.",
              "That is 4 comparisons, and the output is \"Lena found at position 4\".",
              "(b) \"Zara\" does not match any of the five names, so every element is checked. After Names[5], Index becomes 6 and the WHILE condition Index <= 5 is false.",
              "That is 5 comparisons, and the output says Zara is not in the list."
            ],
            "answer": "(a) 4 comparisons (found at position 4). (b) 5 comparisons – every item must be checked before the algorithm can say the item is not there."
          }
        ],
        "mistakes": [
          "Setting Total or Count to 0 inside the loop, which resets it on every pass.",
          "Starting Highest at 0 when the values could be negative – start with the first value in the list instead.",
          "In a bubble sort, letting the FOR loop run to the last index: Numbers[Index + 1] then goes past the end of the array. The loop must stop at Top - 1."
        ],
        "examTips": [
          "When asked for \"the list after each pass\", write the whole list each time, not just the items that moved.",
          "For \"write an algorithm to find the average\", remember the average is worked out once, after the loop, and divide by the number of values actually entered.",
          "If a question asks you to use a flag, declare it as BOOLEAN, reset it to FALSE at the start of each pass and set it to TRUE whenever a swap happens."
        ]
      },
      {
        "id": "7.4",
        "title": "Validation and verification",
        "objectives": [
          "Explain the difference between validation and verification",
          "Describe range, length, type, presence and format checks and when each is used",
          "Explain how a check digit is calculated and how it detects errors",
          "Write validation routines in pseudocode using a condition-controlled loop",
          "Describe visual checks and double entry checks as methods of verification"
        ],
        "notes": [
          {
            "h": "Validation versus verification",
            "body": "**Validation** is an automatic check, carried out by the program, that data is reasonable and follows set rules before it is accepted. For example, a mark must be between 0 and 100. Validation cannot tell whether data is **correct** – if a student's real mark is 64 and 46 is typed, the range check still accepts it.\n\n**Verification** checks that data has been entered or copied **accurately**, meaning it matches the original source. Verification would help catch the 64/46 mistake because someone (or the computer) compares what was entered with what was intended.\n\nGood systems use both: validation stops impossible data, verification reduces copying mistakes."
          },
          {
            "h": "The six validation checks",
            "body": "Each check tests one kind of rule, and a single field often needs more than one check. A password field, for example, might have a presence check (it cannot be blank) and a length check (at least 8 characters). In an exam answer, name the check **and** say how it applies to the field in the question – for instance, \"a range check would reject a mark of 105 because it is above 100\". Remember that every one of these checks is carried out automatically by the program.",
            "table": {
              "head": [
                "Check",
                "What it tests",
                "Example"
              ],
              "rows": [
                [
                  "Range",
                  "The value lies between a lower and an upper limit",
                  "A mark must be from 0 to 100"
                ],
                [
                  "Length",
                  "The number of characters is exact, at least, or at most a given value",
                  "A password must have at least 8 characters"
                ],
                [
                  "Type",
                  "The data is of the correct data type",
                  "Number of tickets must be a whole number, not \"two\""
                ],
                [
                  "Presence",
                  "Something has been entered – the field is not empty",
                  "A surname cannot be left blank"
                ],
                [
                  "Format",
                  "The data matches a set pattern of characters",
                  "A student ID must be two letters followed by four digits, e.g. AB1234"
                ],
                [
                  "Check digit",
                  "The final digit, calculated from the other digits, is recalculated and compared",
                  "Barcodes and ISBN book numbers"
                ]
              ]
            }
          },
          {
            "h": "Validation in pseudocode",
            "body": "Validation is usually written with a **condition-controlled loop** so that the user is made to re-enter the data until it is acceptable. A REPEAT … UNTIL loop works well because the data must be input at least once. Include an error message so the user knows what went wrong.\n\nA type check for a whole number can compare the value with its rounded version: if `Tickets` is not equal to `ROUND(Tickets, 0)`, it has a fractional part.",
            "code": "// Range check\nREPEAT\n    OUTPUT \"Enter a mark from 0 to 100\"\n    INPUT Mark\n    IF Mark < 0 OR Mark > 100\n      THEN\n        OUTPUT \"Error: the mark must be from 0 to 100\"\n    ENDIF\nUNTIL Mark >= 0 AND Mark <= 100\n\n// Presence check\nREPEAT\n    OUTPUT \"Enter your surname\"\n    INPUT Surname\nUNTIL Surname <> \"\"\n\n// Length check\nREPEAT\n    OUTPUT \"Choose a password of at least 8 characters\"\n    INPUT Password\nUNTIL LENGTH(Password) >= 8\n\n// Type check (whole number)\nREPEAT\n    OUTPUT \"How many tickets?\"\n    INPUT Tickets\nUNTIL Tickets = ROUND(Tickets, 0)",
            "lang": "pseudocode"
          },
          {
            "h": "Check digits",
            "body": "A **check digit** is an extra digit added to the end of a code number such as a barcode or an ISBN. It is calculated from the other digits using a fixed method when the code is first created. Whenever the code is entered or scanned, the computer repeats the calculation and compares its answer with the check digit. If they do not match, the code is rejected.\n\nCheck digits can detect most common input errors: a single digit typed wrongly, two digits swapped round (a transposition error), and digits missed out or added. Because the computer does the checking automatically against a rule, a check digit is a form of **validation**. The worked example below shows one common method using weights of 1 and 3."
          },
          {
            "h": "Verification: visual check and double entry",
            "body": "A **visual check** means the person entering the data reads it back on screen and compares it with the original source (for example the paper form) before confirming it. It is quick, but people can easily miss their own mistakes.\n\nA **double entry check** means the data is entered twice, often by the same person, and the computer compares the two entries. If they are different, the user is asked to enter the data again. You see this when a website asks you to type a new password or email address twice. It catches typing errors, but if the same mistake is made both times it will not be detected."
          }
        ],
        "keyTerms": [
          [
            "Validation",
            "An automatic check that data is reasonable and obeys set rules before it is accepted."
          ],
          [
            "Verification",
            "A check that data has been entered or copied accurately from its source."
          ],
          [
            "Range check",
            "Checks a value lies between given lower and upper limits."
          ],
          [
            "Length check",
            "Checks the number of characters entered."
          ],
          [
            "Type check",
            "Checks the data is of the correct data type, e.g. a whole number."
          ],
          [
            "Presence check",
            "Checks that a field has not been left empty."
          ],
          [
            "Format check",
            "Checks the data follows a required pattern of characters."
          ],
          [
            "Check digit",
            "A digit calculated from the other digits in a code and used to detect input errors."
          ],
          [
            "Visual check",
            "Verification in which the user compares the data on screen with the original source."
          ],
          [
            "Double entry check",
            "Verification in which data is entered twice and the two entries are compared by the computer."
          ]
        ],
        "worked": [
          {
            "q": "A product code has six digits, 4 0 7 2 9 1, followed by a check digit. The check digit is found by multiplying the digits alternately by 1 and 3, adding the results, finding the remainder when divided by 10, and subtracting this remainder from 10 (a result of 10 becomes 0). (a) Calculate the check digit. (b) The code is later typed as 4 7 0 2 9 1 with the same check digit. Show that the error is detected.",
            "steps": [
              "(a) Multiply: 4×1 = 4, 0×3 = 0, 7×1 = 7, 2×3 = 6, 9×1 = 9, 1×3 = 3.",
              "Add: 4 + 0 + 7 + 6 + 9 + 3 = 29.",
              "29 MOD 10 = 9. Then 10 − 9 = 1, so the check digit is 1 and the full code is 4072911.",
              "(b) The 0 and 7 have been swapped. Recalculate: 4×1 = 4, 7×3 = 21, 0×1 = 0, 2×3 = 6, 9×1 = 9, 1×3 = 3.",
              "Add: 4 + 21 + 0 + 6 + 9 + 3 = 43. 43 MOD 10 = 3, and 10 − 3 = 7.",
              "The recalculated check digit (7) does not match the check digit entered (1), so the code is rejected."
            ],
            "answer": "(a) Check digit = 1 (code 4072911). (b) The recalculated check digit is 7, not 1, so the transposition error is detected."
          },
          {
            "q": "An online form asks for: date of birth, number of tickets (1 to 6), email address and postcode. Suggest a suitable validation check for each field.",
            "steps": [
              "Number of tickets has limits, so a range check (1 to 6) fits. A type check (whole number) is also sensible.",
              "Email address must follow a pattern (contains one @ and a full stop after it), so a format check fits. A presence check stops it being left blank.",
              "Postcode has a fixed pattern of letters and digits, so a format check fits; a length check could also be used.",
              "Date of birth must be a real date in the past, so a format check (DD/MM/YYYY) and a range check (e.g. not after today) fit."
            ],
            "answer": "Tickets – range check 1 to 6; Email – format check (contains @); Postcode – format check; Date of birth – format check DD/MM/YYYY and range check (not in the future). Other sensible answers with reasons also score."
          }
        ],
        "mistakes": [
          "Saying validation makes sure data is correct. It only checks that data is sensible or allowed; wrong-but-reasonable data still gets through.",
          "Calling double entry a validation check. It is verification: it checks the data was typed accurately.",
          "Describing a check without linking it to the field, e.g. writing just \"range check\" when the question asks how the age field is validated."
        ],
        "examTips": [
          "For \"describe a validation check\", give the name, what it checks and an example value it would reject, e.g. \"Range check – rejects an age of 150 because it is above 120.\"",
          "In validation pseudocode, put the INPUT inside the loop; otherwise the user never gets the chance to re-enter the data."
        ]
      },
      {
        "id": "7.5",
        "title": "Test data",
        "objectives": [
          "Explain why a program must be tested with a range of test data",
          "Describe normal, abnormal, extreme and boundary test data",
          "Choose suitable test data of each type for a given rule and state the expected outcome",
          "Explain the difference between extreme and boundary data",
          "Lay out tests in a simple test plan"
        ],
        "notes": [
          {
            "h": "Why use different kinds of test data?",
            "body": "A program can work perfectly for ordinary values and still fail when someone types something unexpected, or a value right at the edge of what is allowed. Many real bugs come from **off-by-one** mistakes such as writing `>` where `>=` was needed. Choosing test data from each category gives the best chance of finding these errors before users do.\n\nFor every test you should decide the **expected outcome** before running it. Then, when the program runs, the **actual outcome** is compared with it. A mismatch means there is an error to track down."
          },
          {
            "h": "The four types of test data",
            "body": "Test data is sorted into four types. Each type has a different job: normal data checks the program works at all, abnormal data checks it rejects rubbish, and extreme and boundary data check the edges of the allowed range, where off-by-one errors hide. A good test plan includes at least one value of every type, and states the expected outcome for each. For a rule such as \"a whole number from 1 to 10 inclusive\" the four types are:",
            "table": {
              "head": [
                "Type",
                "Description",
                "Expected outcome"
              ],
              "rows": [
                [
                  "Normal",
                  "Sensible, valid data that the program should accept, e.g. 4, 7",
                  "Accepted and processed correctly"
                ],
                [
                  "Abnormal (erroneous)",
                  "Data that should be rejected – outside the limits or the wrong type, e.g. 25, -3, \"seven\"",
                  "Rejected with a suitable error message"
                ],
                [
                  "Extreme",
                  "The largest and smallest values that are still valid, e.g. 1 and 10",
                  "Accepted"
                ],
                [
                  "Boundary",
                  "The values at each limit together with the values just outside it, e.g. 0 and 1, 10 and 11",
                  "The value on the limit is accepted; the value just outside is rejected"
                ]
              ]
            }
          },
          {
            "h": "Extreme versus boundary",
            "body": "Students often mix these two up. **Extreme** data is always **valid** – it is the very largest or very smallest value that should be accepted. **Boundary** data tests each edge of the range from both sides, so it is a **pair** of values for each limit: one that should be accepted and one, just beyond the limit, that should be rejected.\n\nSo for whole numbers from 1 to 10, the extreme data is 1 and 10, while the boundary data is 0 and 1 (lower boundary) and 10 and 11 (upper boundary). Notice that the extreme values also appear in the boundary pairs – that is fine. For whole numbers, \"just outside\" means one more or one less than the limit."
          },
          {
            "h": "Setting out a test plan",
            "body": "A test plan is usually a table. Each row is one test. Typical columns are: test number, what is being tested, the test data, the type of test data, the expected outcome and – once the test is run – the actual outcome. Keeping a record like this shows that every requirement has been tested and makes it easy to repeat the tests after the code has been changed.",
            "table": {
              "head": [
                "Test",
                "Purpose",
                "Test data",
                "Type",
                "Expected outcome"
              ],
              "rows": [
                [
                  "1",
                  "Accepts a typical score",
                  "6",
                  "Normal",
                  "Accepted"
                ],
                [
                  "2",
                  "Rejects a score that is too high",
                  "15",
                  "Abnormal",
                  "Error message, asked to re-enter"
                ],
                [
                  "3",
                  "Rejects text",
                  "six",
                  "Abnormal",
                  "Error message, asked to re-enter"
                ],
                [
                  "4",
                  "Accepts the highest valid score",
                  "10",
                  "Extreme",
                  "Accepted"
                ],
                [
                  "5",
                  "Rejects the value just above the limit",
                  "11",
                  "Boundary",
                  "Error message, asked to re-enter"
                ]
              ]
            }
          }
        ],
        "keyTerms": [
          [
            "Test data",
            "Data chosen to check whether a program works as expected."
          ],
          [
            "Normal data",
            "Valid, typical data that the program should accept."
          ],
          [
            "Abnormal data",
            "Invalid data (wrong type or out of range) that the program should reject."
          ],
          [
            "Extreme data",
            "The largest and smallest values that are still valid."
          ],
          [
            "Boundary data",
            "Pairs of values at each limit: the value on the limit (accepted) and the value just beyond it (rejected)."
          ],
          [
            "Expected outcome",
            "What the program should do with a piece of test data, decided before the test is run."
          ],
          [
            "Actual outcome",
            "What the program really did when the test was run."
          ]
        ],
        "worked": [
          {
            "q": "A youth club program accepts ages from 13 to 18 inclusive (whole numbers only). Give test data of each type with the expected outcome.",
            "steps": [
              "Identify the limits: the lowest valid age is 13 and the highest is 18. \"Inclusive\" means 13 and 18 themselves are allowed.",
              "Normal: pick values comfortably inside the range, such as 15 and 16. They should be accepted.",
              "Abnormal: pick values clearly outside the range or of the wrong type, such as 25, -3 and \"fifteen\". They should be rejected.",
              "Extreme: the largest and smallest valid values, 13 and 18. Both should be accepted.",
              "Boundary: at the lower limit test 12 (rejected) and 13 (accepted); at the upper limit test 18 (accepted) and 19 (rejected)."
            ],
            "answer": "Normal 15, 16 (accepted); Abnormal 25, -3, \"fifteen\" (rejected); Extreme 13, 18 (accepted); Boundary 12 (rejected) and 13 (accepted), 18 (accepted) and 19 (rejected).",
            "table": {
              "head": [
                "Test data",
                "Type",
                "Expected outcome"
              ],
              "rows": [
                [
                  "15",
                  "Normal",
                  "Accepted"
                ],
                [
                  "16",
                  "Normal",
                  "Accepted"
                ],
                [
                  "25",
                  "Abnormal",
                  "Rejected"
                ],
                [
                  "-3",
                  "Abnormal",
                  "Rejected"
                ],
                [
                  "fifteen",
                  "Abnormal",
                  "Rejected (wrong data type)"
                ],
                [
                  "13",
                  "Extreme",
                  "Accepted"
                ],
                [
                  "18",
                  "Extreme",
                  "Accepted"
                ],
                [
                  "12",
                  "Boundary",
                  "Rejected"
                ],
                [
                  "13",
                  "Boundary",
                  "Accepted"
                ],
                [
                  "18",
                  "Boundary",
                  "Accepted"
                ],
                [
                  "19",
                  "Boundary",
                  "Rejected"
                ]
              ]
            }
          },
          {
            "q": "A password must contain from 8 to 12 characters. Suggest test data for extreme and boundary testing.",
            "steps": [
              "The data being tested is the length of the password, so think in numbers of characters.",
              "Extreme: the shortest and longest valid passwords, which have 8 characters and 12 characters, e.g. \"sunlight\" (8) and \"blueberries1\" (12). Both should be accepted.",
              "Boundary: lower limit – a 7-character password such as \"rainbow\" (rejected) and an 8-character one (accepted); upper limit – a 12-character one (accepted) and a 13-character one such as \"blueberries12\" (rejected)."
            ],
            "answer": "Extreme: 8 and 12 characters (accepted). Boundary: 7 characters (rejected) / 8 characters (accepted) and 12 characters (accepted) / 13 characters (rejected)."
          }
        ],
        "mistakes": [
          "Calling 12 or 19 \"extreme\" data for the 13–18 range. Extreme data must be valid; 12 and 19 are boundary (rejected) values.",
          "Giving \"abnormal\" data that is actually valid, or forgetting text/wrong-type data as abnormal data.",
          "Giving test data without an expected outcome – most mark schemes need both."
        ],
        "examTips": [
          "For boundary data give both values at each limit and say which is accepted and which is rejected.",
          "Read the rule carefully: \"between 1 and 10\" may or may not include 1 and 10. Exam questions normally say \"inclusive\" to make this clear."
        ]
      },
      {
        "id": "7.6",
        "title": "Trace tables",
        "objectives": [
          "Explain what a trace table is and why it is used",
          "Complete a trace table for an algorithm containing loops and selection",
          "Use a trace table to find the output of an algorithm",
          "Use a trace table to work out the purpose of an algorithm",
          "Use a trace table to locate errors in an algorithm"
        ],
        "notes": [
          {
            "h": "What is a trace table?",
            "body": "A **trace table** records the values of variables, conditions and outputs as an algorithm is followed step by step by hand. Working through an algorithm like this, without a computer, is called a **dry run**.\n\nTrace tables are used to check that an algorithm gives the right result, to find out what an unfamiliar algorithm does, and to pinpoint exactly where an error occurs. There is one column for each variable, often a column for any condition being tested, and an OUTPUT column for anything that is displayed."
          },
          {
            "h": "How to fill one in",
            "body": "Go through the algorithm **one line at a time** and never skip ahead. Each time a variable is given a new value, write that value in its column. Move down to a new row when a loop goes round again. Leave a cell blank if the value has not changed; the most recent value above it still applies.\n\nWhen you meet a condition (an IF or a loop test), work it out using the current values and write TRUE or FALSE if there is a column for it. Write outputs exactly as they would appear. Finally, check the loop ends at the right moment: a FOR loop runs a fixed number of times, a WHILE loop tests before each pass, and a REPEAT loop tests after each pass."
          },
          {
            "h": "Tracing an algorithm that uses an array",
            "body": "Arrays are traced in the same way: add a column for the index and, if helpful, a column showing the array element being looked at. Here `Values` holds 12, 45, 7, 45, 30. The algorithm finds the position of the largest value.\n\nNotice the trap at Index 4: `Values[4]` is 45, but 45 > 45 is FALSE, so `Pos` stays at 2. Because the comparison is strictly greater than, the algorithm reports the **first** position of the largest value. The output is 2.",
            "code": "Max ← Values[1]\nPos ← 1\nFOR Index ← 2 TO 5\n    IF Values[Index] > Max\n      THEN\n        Max ← Values[Index]\n        Pos ← Index\n    ENDIF\nNEXT Index\nOUTPUT Pos",
            "lang": "pseudocode",
            "table": {
              "head": [
                "Index",
                "Values[Index]",
                "Max",
                "Pos",
                "OUTPUT"
              ],
              "rows": [
                [
                  "",
                  "",
                  "12",
                  "1",
                  ""
                ],
                [
                  "2",
                  "45",
                  "45",
                  "2",
                  ""
                ],
                [
                  "3",
                  "7",
                  "",
                  "",
                  ""
                ],
                [
                  "4",
                  "45",
                  "",
                  "",
                  ""
                ],
                [
                  "5",
                  "30",
                  "",
                  "",
                  ""
                ],
                [
                  "",
                  "",
                  "",
                  "",
                  "2"
                ]
              ]
            }
          }
        ],
        "keyTerms": [
          [
            "Trace table",
            "A table used to record the values of variables and outputs while an algorithm is followed step by step."
          ],
          [
            "Dry run",
            "Working through an algorithm by hand, line by line, without using a computer."
          ],
          [
            "Iteration",
            "One repetition of the statements inside a loop; also the general name for loops."
          ],
          [
            "Condition",
            "An expression that evaluates to TRUE or FALSE, used in IF statements and loops."
          ],
          [
            "Output",
            "A value displayed by an OUTPUT statement, recorded in its own column of a trace table."
          ]
        ],
        "worked": [
          {
            "q": "Complete a trace table for this algorithm using the input data 4, 7, 10, -1.",
            "code": "Total ← 0\nCount ← 0\nINPUT Number\nWHILE Number <> -1 DO\n    Total ← Total + Number\n    Count ← Count + 1\n    INPUT Number\nENDWHILE\nOUTPUT Total / Count",
            "steps": [
              "Before the loop: Total ← 0 and Count ← 0. Then the first INPUT stores 4 in Number.",
              "Loop test: 4 <> -1 is TRUE, so enter the loop. Total = 0 + 4 = 4, Count = 1, then INPUT gives Number = 7.",
              "7 <> -1 is TRUE: Total = 4 + 7 = 11, Count = 2, Number = 10.",
              "10 <> -1 is TRUE: Total = 11 + 10 = 21, Count = 3, Number = -1.",
              "-1 <> -1 is FALSE, so the loop ends. Total / Count = 21 / 3 = 7, which is output.",
              "Notice that the rogue value -1 is not added to the total – that is why the second INPUT is at the bottom of the loop."
            ],
            "answer": "The output is 7 (the average of 4, 7 and 10).",
            "table": {
              "head": [
                "Number",
                "Total",
                "Count",
                "OUTPUT"
              ],
              "rows": [
                [
                  "",
                  "0",
                  "0",
                  ""
                ],
                [
                  "4",
                  "4",
                  "1",
                  ""
                ],
                [
                  "7",
                  "11",
                  "2",
                  ""
                ],
                [
                  "10",
                  "21",
                  "3",
                  ""
                ],
                [
                  "-1",
                  "",
                  "",
                  "7"
                ]
              ]
            }
          },
          {
            "q": "Complete a trace table for this algorithm and state its output.",
            "code": "X ← 1\nY ← 0\nFOR Count ← 1 TO 5\n    IF Count MOD 2 = 0\n      THEN\n        Y ← Y + Count\n      ELSE\n        X ← X * Count\n    ENDIF\nNEXT Count\nOUTPUT X, \" \", Y",
            "steps": [
              "X starts at 1 and Y at 0.",
              "Count = 1: 1 MOD 2 = 1, so the condition is FALSE and X = 1 × 1 = 1.",
              "Count = 2: 2 MOD 2 = 0, TRUE, so Y = 0 + 2 = 2.",
              "Count = 3: FALSE, X = 1 × 3 = 3.",
              "Count = 4: TRUE, Y = 2 + 4 = 6.",
              "Count = 5: FALSE, X = 3 × 5 = 15. The loop has now run 5 times and ends.",
              "So X holds the product of the odd numbers 1 to 5 and Y holds the sum of the even numbers 1 to 5."
            ],
            "answer": "The output is 15 6.",
            "table": {
              "head": [
                "Count",
                "Count MOD 2 = 0",
                "X",
                "Y",
                "OUTPUT"
              ],
              "rows": [
                [
                  "",
                  "",
                  "1",
                  "0",
                  ""
                ],
                [
                  "1",
                  "FALSE",
                  "1",
                  "",
                  ""
                ],
                [
                  "2",
                  "TRUE",
                  "",
                  "2",
                  ""
                ],
                [
                  "3",
                  "FALSE",
                  "3",
                  "",
                  ""
                ],
                [
                  "4",
                  "TRUE",
                  "",
                  "6",
                  ""
                ],
                [
                  "5",
                  "FALSE",
                  "15",
                  "",
                  ""
                ],
                [
                  "",
                  "",
                  "",
                  "",
                  "15 6"
                ]
              ]
            }
          },
          {
            "q": "Trace this algorithm when 352 is input, and state its purpose.",
            "code": "INPUT Num\nRev ← 0\nREPEAT\n    Digit ← Num MOD 10\n    Rev ← Rev * 10 + Digit\n    Num ← Num DIV 10\nUNTIL Num = 0\nOUTPUT Rev",
            "steps": [
              "Num = 352, Rev = 0. REPEAT loops always run at least once.",
              "Pass 1: Digit = 352 MOD 10 = 2; Rev = 0 × 10 + 2 = 2; Num = 352 DIV 10 = 35. Is Num = 0? No.",
              "Pass 2: Digit = 35 MOD 10 = 5; Rev = 2 × 10 + 5 = 25; Num = 35 DIV 10 = 3. Not 0.",
              "Pass 3: Digit = 3 MOD 10 = 3; Rev = 25 × 10 + 3 = 253; Num = 3 DIV 10 = 0. Num = 0, so the loop stops.",
              "MOD 10 takes off the last digit; DIV 10 removes it from the number."
            ],
            "answer": "The output is 253. The algorithm reverses the digits of a whole number.",
            "table": {
              "head": [
                "Num",
                "Digit",
                "Rev",
                "OUTPUT"
              ],
              "rows": [
                [
                  "352",
                  "",
                  "0",
                  ""
                ],
                [
                  "35",
                  "2",
                  "2",
                  ""
                ],
                [
                  "3",
                  "5",
                  "25",
                  ""
                ],
                [
                  "0",
                  "3",
                  "253",
                  ""
                ],
                [
                  "",
                  "",
                  "",
                  "253"
                ]
              ]
            }
          }
        ],
        "mistakes": [
          "Jumping ahead and filling in a whole column at once – trace line by line, because one variable often depends on another that has just changed.",
          "Running a loop one time too many or too few. Check the exact condition (< or <=, UNTIL or WHILE) before each extra pass.",
          "Forgetting the OUTPUT column, or writing the output in the wrong place in the order of events."
        ],
        "examTips": [
          "If the question gives a table with columns already labelled, use exactly those columns; if a value does not change, you may leave the cell blank.",
          "After finishing, re-read the algorithm and check your final output makes sense – e.g. an average should lie between the smallest and largest inputs."
        ]
      },
      {
        "id": "7.7",
        "title": "Identifying errors, writing and amending algorithms",
        "objectives": [
          "Identify errors in a given algorithm and suggest a correction for each",
          "Recognise common logic errors: wrong starting values, wrong loop limits, wrong operators and misplaced statements",
          "Write an algorithm in pseudocode to solve a given problem",
          "Amend an existing algorithm to meet new requirements",
          "Use a dry run to check that an algorithm is correct"
        ],
        "notes": [
          {
            "h": "Common errors to look for",
            "body": "Most errors in exam algorithms belong to a small set of types. Check for each one in turn:\n\n**Wrong initial value** – e.g. `Total ← 1` instead of `Total ← 0`, or `Highest ← 999` when looking for a maximum. **Wrong loop limits** – e.g. `FOR Count ← 1 TO 9` when 10 values are needed, or `FOR Count ← 0 TO 10`, which runs 11 times. **Wrong operator** – `<` instead of `>`, `<` instead of `<=`, `+` instead of `*`, AND instead of OR. **Wrong variable** – updating or outputting the wrong variable. **Misplaced statement** – an INPUT outside a loop so the same value is used every time, a counter reset inside a loop, or an OUTPUT inside a loop that should come after it. **Never-ending loop** – a WHILE loop where the variable in the condition never changes."
          },
          {
            "h": "A method for \"find and correct the errors\"",
            "body": "First read the description of what the algorithm is **supposed** to do. Then dry-run the algorithm with a small set of data you can check in your head. When a variable gets a value that disagrees with what you expect, you have found an error.\n\nIn your answer, quote the line (or its number), say what is wrong, and write out the **complete corrected statement** – for example `FOR Index ← 1 TO 10`, not just \"change 9 to 10\". Take care that your correction does not introduce a new error elsewhere, and check whether the same mistake appears more than once."
          },
          {
            "h": "Writing an algorithm from scratch",
            "body": "When a question asks you to write an algorithm, plan the parts before writing:\n\n1 **Declare** variables and constants with sensible names. 2 **Initialise** totals, counters, maximum and minimum. 3 Choose the right **loop**: FOR when the number of repeats is known, WHILE or REPEAT when it is not. 4 **Input** inside the loop, adding **validation** if the question mentions any limits. 5 **Process**: totalling, counting, comparisons. 6 **Output** with a helpful message, usually after the loop.\n\nMark schemes award a mark for each correct feature, so a partly working algorithm still earns credit. Use meaningful identifiers and indentation so the examiner can follow your logic."
          },
          {
            "h": "Amending an algorithm",
            "body": "Amending means changing an existing algorithm to do something extra or different, such as also finding the lowest value, rejecting invalid data, or stopping when a rogue value is entered. Work out exactly which new variables are needed, where they must be initialised, and which line of the loop they belong in.\n\nFor example, to make a FOR loop that reads 10 marks also reject marks outside 0–100, replace the single `INPUT Mark` with a REPEAT … UNTIL validation loop **inside** the FOR loop. To also count how many marks are over 80, add `Count ← 0` before the loop and an IF statement inside it. Leave the rest of the algorithm unchanged unless it is wrong."
          }
        ],
        "keyTerms": [
          [
            "Logic error",
            "An error in the design of an algorithm that makes it give the wrong result even though it runs."
          ],
          [
            "Off-by-one error",
            "A mistake where a loop runs one time too many or too few, or a comparison is out by one (e.g. < instead of <=)."
          ],
          [
            "Infinite loop",
            "A loop whose stopping condition is never met, so it never ends."
          ],
          [
            "Rogue value",
            "A special value (such as -1) entered to signal the end of the data, which is not processed as real data."
          ],
          [
            "Amend",
            "Change an existing algorithm so it meets new or corrected requirements."
          ],
          [
            "Dry run",
            "Following an algorithm by hand with test data to check what it does."
          ]
        ],
        "worked": [
          {
            "q": "This algorithm should input 10 numbers, then output their average and how many of them were greater than 50. Find and correct the four errors.",
            "code": "01 Total ← 1\n02 Count ← 0\n03 FOR Index ← 1 TO 9\n04     INPUT Number\n05     Total ← Total + Number\n06     IF Number < 50\n07       THEN\n08         Count ← Count + 1\n09     ENDIF\n10 NEXT Index\n11 Average ← Total / Index\n12 OUTPUT Average, \" \", Count",
            "steps": [
              "Line 1: a total must start at 0, not 1, otherwise every total is 1 too big. Correction: Total ← 0.",
              "Line 3: the loop must run 10 times, not 9. Correction: FOR Index ← 1 TO 10.",
              "Line 6: the count should be of numbers greater than 50, but the condition tests less than. Correction: IF Number > 50.",
              "Line 11: the average must divide by the number of values entered, which is 10. Dividing by Index relies on the loop variable after the loop ends. Correction: Average ← Total / 10.",
              "Dry-run check with ten 60s: Total = 600, Count = 10, Average = 60 – correct."
            ],
            "answer": "Line 1: Total ← 0. Line 3: FOR Index ← 1 TO 10. Line 6: IF Number > 50. Line 11: Average ← Total / 10."
          },
          {
            "q": "This algorithm inputs 10 numbers and outputs their total. Amend it so that it only accepts numbers from 1 to 50 and also outputs the largest number entered.",
            "code": "Total ← 0\nLargest ← 0\nFOR Count ← 1 TO 10\n    REPEAT\n        OUTPUT \"Enter a number from 1 to 50\"\n        INPUT Number\n        IF Number < 1 OR Number > 50\n          THEN\n            OUTPUT \"Invalid – try again\"\n        ENDIF\n    UNTIL Number >= 1 AND Number <= 50\n    Total ← Total + Number\n    IF Number > Largest\n      THEN\n        Largest ← Number\n    ENDIF\nNEXT Count\nOUTPUT \"Total: \", Total\nOUTPUT \"Largest: \", Largest",
            "steps": [
              "Original algorithm: Total ← 0, then FOR Count ← 1 TO 10, INPUT Number, Total ← Total + Number, NEXT Count, OUTPUT Total.",
              "Validation: replace the single INPUT with a REPEAT … UNTIL loop that repeats while the number is outside 1 to 50, with an error message.",
              "Largest: a new variable Largest is needed. Because all valid numbers are at least 1, starting it at 0 is safe here (any valid number will be larger).",
              "Inside the FOR loop, after the validated input, compare Number with Largest.",
              "After the loop, output Largest as well as Total."
            ],
            "answer": "See the amended pseudocode: a validation loop inside the FOR loop, a new variable Largest initialised before the loop, an IF to update it, and an extra OUTPUT."
          }
        ],
        "mistakes": [
          "Describing an error without giving the corrected line of code – the correction is usually where the mark is.",
          "Fixing one line but introducing a new problem, e.g. changing the loop to 0 TO 10, which now runs 11 times.",
          "Forgetting to initialise new variables when amending an algorithm."
        ],
        "examTips": [
          "Write corrections as complete pseudocode statements using ←, e.g. \"Line 3 should be FOR Index ← 1 TO 10\".",
          "When writing an algorithm, comment your main sections (// input, // process, // output) – it helps you and the examiner check every requirement is covered."
        ]
      }
    ],
    "questions": [
      {
        "sub": "7.1",
        "q": "A developer interviews the school office staff. She finds that the bus system must store each pupil’s stop and print a list of pupils for each driver, and writes these points down. Which stage is she in, and what is she producing?",
        "options": [
          "Design – a structure diagram of the bus system",
          "Testing – a test plan with the expected results",
          "Analysis – a requirements specification",
          "Coding – a set of separately tested modules"
        ],
        "correct": 2,
        "hint": "Has anything been planned, written or run yet, or is she still finding out what the program must do?",
        "why": "Finding out what the program must do and writing it down is analysis, and its output is the requirements specification. A structure diagram is tempting, but it shows HOW the system is split up, which is planned later in design."
      },
      {
        "sub": "7.1",
        "q": "A program will work out the fare for a taxi journey from the distance travelled and the time of day. Which of these is an example of **abstraction** during analysis?",
        "options": [
          "Splitting the whole program into input journey, calculate fare and print the receipt",
          "Ignoring the car’s colour and the driver’s name, keeping only distance and time",
          "Writing the fare rules as pseudocode before choosing a language",
          "Checking that the distance entered is from 0.1 to 500 kilometres"
        ],
        "correct": 1,
        "hint": "Abstraction is about which details are kept and which are thrown away.",
        "why": "Abstraction removes details that do not affect the answer, so only distance and time are kept. Splitting the program into input, calculate and print is decomposition, not abstraction, and the distance check is validation."
      },
      {
        "sub": "7.1",
        "q": "During testing, a module that calculates discounts gives the wrong total for orders over $100. According to the program development life cycle, what should happen next?",
        "options": [
          "Go back to coding (or design), fix it, then re-test the module",
          "Record the result as abnormal data and move on to the next test",
          "Restart at analysis and write a new requirements specification",
          "Finish testing the other modules, then release the program"
        ],
        "correct": 0,
        "hint": "The life cycle is iterative – which earlier stage does a failed test send you back to?",
        "why": "The PDLC is iterative: a failed test sends the developer back to coding (or design if the plan was wrong), and the test is repeated after the fix. The requirements have not changed, so restarting at analysis is unnecessary, and the order total is not abnormal data – the program is simply wrong."
      },
      {
        "sub": "7.1",
        "q": "Which of these would be produced in the **design** stage, rather than in analysis, coding or testing?",
        "options": [
          "A list of what the users need the new system to do",
          "A record of actual results compared with expected ones",
          "A Python file containing the fare calculation module",
          "A flowchart showing the steps of the fare calculation"
        ],
        "correct": 3,
        "hint": "Design answers “how will it work?” without writing real code.",
        "why": "Flowcharts, structure diagrams and pseudocode are design tools: they plan how the program works before it is coded. The list of user needs comes from analysis, the Python file from coding, and comparing actual with expected results is testing."
      },
      {
        "sub": "7.2",
        "q": "A flowchart is drawn for a car-park ticket machine. Which step must be drawn in a **parallelogram**?",
        "options": [
          "`Total ← Total + Coin`",
          "`Is Total >= Fee?`",
          "`INPUT CoinValue`",
          "`CALL PrintTicket`"
        ],
        "correct": 2,
        "hint": "Each shape has one job: process, decision, input/output or subroutine.",
        "why": "A parallelogram is used for INPUT and OUTPUT, so `INPUT CoinValue` goes in one. The assignment is a process (rectangle), the question is a decision (diamond) and `CALL PrintTicket` uses the subroutine symbol."
      },
      {
        "sub": "7.2",
        "q": "What is the purpose of this algorithm?",
        "code": "Count ← 0\nTotal ← 0\nINPUT Value\nWHILE Value <> -1 DO\n    IF Value >= 50\n      THEN\n        Total ← Total + Value\n        Count ← Count + 1\n    ENDIF\n    INPUT Value\nENDWHILE\nOUTPUT Total / Count",
        "options": [
          "To output the mean of all values entered before -1",
          "To output how many values of 50 or more were entered",
          "To output the mean of the values of 50 or more entered",
          "To output the total of the values of 50 or more entered"
        ],
        "correct": 2,
        "hint": "Look at what happens to Total and Count, and at the calculation in the final OUTPUT.",
        "why": "Only values of 50 or more are added to Total and counted, and the output is Total / Count, so it outputs the mean of those values; -1 is a rogue value that stops the loop. It is not the mean of all values, because values under 50 are skipped, and it does not output Count or Total on its own."
      },
      {
        "sub": "7.2",
        "q": "In a structure diagram for an online shop, the box “Payment” has three boxes joined below it: “Check card”, “Contact bank” and “Record transaction”. Which statement is correct?",
        "options": [
          "The three lower boxes are sub-tasks that together make up Payment",
          "The three lower boxes are decisions, so only one of them is carried out",
          "Payment is a sub-task of each of the three boxes drawn below it",
          "The three lower boxes show the data types used by the Payment module"
        ],
        "correct": 0,
        "hint": "A structure diagram is a hierarchy: what does going down one level mean?",
        "why": "Each lower level breaks the box above it into smaller sub-tasks, so Payment is made up of those three tasks. Structure diagrams do not show decisions (that is a flowchart’s diamond), and the hierarchy runs the other way: the lower boxes are parts of Payment, not the reverse."
      },
      {
        "sub": "7.2",
        "q": "A program inputs five test marks for a student, works out the average, displays “Pass” or “Fail” and saves the average to a file for next term. When it is decomposed into inputs, processes, outputs and storage, which of these is a **process**?",
        "options": [
          "Comparing the average with 50",
          "The five test marks typed in",
          "The message “Pass” or “Fail”",
          "The average saved in the file"
        ],
        "correct": 0,
        "hint": "A process is something that is done to the data, not the data itself.",
        "why": "Comparing the average with the pass mark is a decision carried out on the data, so it is a process (as is calculating the average). The marks are inputs, the message is an output, and the saved average is storage."
      },
      {
        "sub": "7.3",
        "q": "The list 5, 1, 4, 2, 8, 3 is sorted into ascending order using a bubble sort. What is the list after the **second** pass?",
        "options": [
          "1, 4, 2, 5, 3, 8",
          "1, 2, 4, 5, 3, 8",
          "1, 2, 3, 4, 5, 8",
          "1, 2, 4, 3, 5, 8"
        ],
        "correct": 3,
        "hint": "Do one full pass at a time, comparing every neighbouring pair, and write the list down after each.",
        "why": "Pass 1 gives 1, 4, 2, 5, 3, 8 and pass 2 gives 1, 2, 4, 3, 5, 8 (swaps 4↔2 and 5↔3). The fully sorted list only appears after pass 3, and 1, 2, 4, 5, 3, 8 misses the 5↔3 swap in pass 2."
      },
      {
        "sub": "7.3",
        "q": "The array Values[1:6] holds 12, 31, 8, 31, 19, 7. What is output by this algorithm?",
        "code": "Pos ← 0\nFOR Index ← 1 TO 6\n    IF Values[Index] = 31\n      THEN\n        Pos ← Index\n    ENDIF\nNEXT Index\nOUTPUT Pos",
        "options": [
          "2",
          "4",
          "6",
          "31"
        ],
        "correct": 1,
        "hint": "The loop does not stop when it finds a match – what happens to Pos at the second 31?",
        "why": "There is no flag, so the loop checks every element and Pos is overwritten at each match: first 2, then 4, so 4 (the last position of 31) is output. 2 would be output by the flagged search that stops at the first match, and 31 is the value, not its position."
      },
      {
        "sub": "7.3",
        "q": "The values 15, 9, 22 and 6 are input to this algorithm. What is output?",
        "code": "Total ← 0\nLowest ← 0\nFOR Count ← 1 TO 4\n    INPUT Num\n    Total ← Total + Num\n    IF Num < Lowest\n      THEN\n        Lowest ← Num\n    ENDIF\nNEXT Count\nOUTPUT Lowest, \" \", Total / 4",
        "options": [
          "0 13",
          "6 13",
          "0 52",
          "6 52"
        ],
        "correct": 0,
        "hint": "Check the starting value of Lowest against the values that are input.",
        "why": "Lowest starts at 0 and no input is below 0, so Lowest stays 0; the total 52 is divided by 4, giving 13. 6 would only be output if Lowest started at the first value input, and 52 is the total before dividing."
      },
      {
        "sub": "7.3",
        "q": "This bubble sort is run twice: once with Numbers[1:5] holding P = 9, 1, 3, 4, 5, and once with Q = 3, 4, 5, 6, 1. How many passes does it make for each list?",
        "code": "Top ← 5\nREPEAT\n    Swap ← FALSE\n    FOR Index ← 1 TO Top - 1\n        IF Numbers[Index] > Numbers[Index + 1]\n          THEN\n            Temp ← Numbers[Index]\n            Numbers[Index] ← Numbers[Index + 1]\n            Numbers[Index + 1] ← Temp\n            Swap ← TRUE\n        ENDIF\n    NEXT Index\n    Top ← Top - 1\nUNTIL Swap = FALSE OR Top = 1",
        "options": [
          "P: 1 pass, Q: 4 passes",
          "P: 2 passes, Q: 5 passes",
          "P: 4 passes, Q: 4 passes",
          "P: 2 passes, Q: 4 passes"
        ],
        "correct": 3,
        "hint": "A large value bubbles to the end in one pass, but a small value at the end only moves one place left per pass.",
        "why": "For P, pass 1 moves 9 to the end and pass 2 makes no swaps, so it stops after 2 passes (the pass with no swaps still counts). For Q, the 1 moves one place per pass, so it needs 4 passes, and then Top reaches 1 and the loop stops, so 5 is not possible."
      },
      {
        "sub": "7.4",
        "q": "A product code 5 0 3 8 2 6 gets a check digit: multiply the digits alternately by 1 and 3 (starting with 1), add the results, find the remainder when divided by 10, and subtract it from 10 (a result of 10 becomes 0). What is the check digit?",
        "options": [
          "2",
          "6",
          "4",
          "8"
        ],
        "correct": 3,
        "hint": "Write each weighted product out separately before adding.",
        "why": "5×1 + 0×3 + 3×1 + 8×3 + 2×1 + 6×3 = 52; 52 MOD 10 = 2 and 10 − 2 = 8. 2 forgets the final subtraction from 10, and 6 comes from starting the weights with 3 instead of 1."
      },
      {
        "sub": "7.4",
        "q": "A clerk copies a customer’s date of birth, 12/07/2008, from a paper form but types 21/07/2008. Which check is most likely to detect this error?",
        "options": [
          "A format check for DD/MM/YYYY",
          "A range check: not later than today",
          "A visual check against the form",
          "A presence check on the field"
        ],
        "correct": 2,
        "hint": "The typed date is a real, sensible date. What kind of check compares it with the original?",
        "why": "21/07/2008 is a valid date in the right format and in the past, so every validation check accepts it. Only verification – here a visual check against the paper form – compares the entry with the source and can spot the swapped digits."
      },
      {
        "sub": "7.4",
        "q": "This loop is meant to make the user re-enter a mark until it is from 0 to 100. What does it actually do?",
        "code": "REPEAT\n    OUTPUT \"Enter a mark from 0 to 100\"\n    INPUT Mark\nUNTIL Mark >= 0 OR Mark <= 100",
        "options": [
          "It rejects every value, as no mark meets both conditions",
          "It accepts any number, as every number meets one condition",
          "It rejects 0 and 100, because >= should have been >",
          "It works correctly as a range check from 0 to 100"
        ],
        "correct": 1,
        "hint": "Try a value such as 250 or -40 in the UNTIL condition.",
        "why": "With OR, the condition is TRUE if either part is TRUE, and every number is either at least 0 or at most 100, so the loop ends after any input. The condition should be `Mark >= 0 AND Mark <= 100`; using >= and <= is correct, so 0 and 100 are not the problem."
      },
      {
        "sub": "7.4",
        "q": "A website asks new users to type their email address twice and compares the two entries. A user types sam@gmial.com both times. Which statement is correct?",
        "options": [
          "It is accepted, as double entry only finds entries that differ",
          "It is rejected, as double entry checks the email is correct",
          "It is rejected by the presence check, as the domain is wrong",
          "It is accepted, as double entry is a type of validation check"
        ],
        "correct": 0,
        "hint": "What exactly does the computer compare in a double entry check?",
        "why": "Double entry is verification that compares the two entries with each other; they match, so the mistake is not detected. It cannot know what the correct address is, and it is verification, not validation."
      },
      {
        "sub": "7.5",
        "q": "A program should accept ages from 13 to 18 inclusive, but it uses `IF Age > 13 AND Age <= 18`. Which single test would reveal this error?",
        "options": [
          "Normal data: 15",
          "Extreme data: 13",
          "Abnormal data: 19",
          "Extreme data: 18"
        ],
        "correct": 1,
        "hint": "Which valid value does the faulty condition treat differently from the rule?",
        "why": "13 is the smallest valid age (extreme data) and should be accepted, but `Age > 13` rejects it. The program handles 15, 18 and 19 correctly, so those tests all pass and would not show the error."
      },
      {
        "sub": "7.5",
        "q": "A field accepts a whole number of guests from 1 to 12 inclusive. Which set gives **normal**, **extreme** and **abnormal** data, in that order?",
        "options": [
          "6, 11, 0",
          "6, 13, 12",
          "6, 12, 0",
          "1, 12, 6"
        ],
        "correct": 2,
        "hint": "Extreme data must still be valid.",
        "why": "6 is a typical valid value, 12 is the largest value still accepted (extreme), and 0 is outside the range (abnormal). 11 is valid but not the limit, so it is normal, and 13 should be rejected, so it cannot be extreme."
      },
      {
        "sub": "7.5",
        "q": "A password must be from 8 to 20 characters long, inclusive. Which statement about test data is correct?",
        "options": [
          "A 20-character password is extreme data and part of a boundary pair",
          "A 21-character password is extreme data because it is at the edge",
          "The upper boundary pair is a 19-character and a 20-character password",
          "Extreme data should be rejected by the program, but boundary data accepted"
        ],
        "correct": 0,
        "hint": "Extreme data is always valid; boundary data is one value on the limit and one just beyond it.",
        "why": "20 characters is the longest valid length, so it is extreme, and it is also the “on the limit” half of the upper boundary pair (20 and 21). 21 characters is invalid, so it cannot be extreme, and the boundary pair uses the value just beyond the limit, not 19."
      },
      {
        "sub": "7.6",
        "q": "What is output by this algorithm?",
        "code": "A ← 2\nB ← 30\nWHILE A < B DO\n    A ← A * 2\n    B ← B - A\nENDWHILE\nOUTPUT A, \" \", B",
        "options": [
          "16 2",
          "16 16",
          "8 18",
          "32 -30"
        ],
        "correct": 0,
        "hint": "Write a row in a trace table for each pass and test the condition before every pass.",
        "why": "A and B go 4, 26 → 8, 18 → 16, 2; then 16 < 2 is FALSE, so 16 2 is output. 8 18 stops one pass early, and 16 16 comes from subtracting A before doubling it."
      },
      {
        "sub": "7.6",
        "q": "What is output by this algorithm?",
        "code": "Num ← 4072\nRev ← 0\nREPEAT\n    Rev ← Rev * 10 + Num MOD 10\n    Num ← Num DIV 10\nUNTIL Num = 0\nOUTPUT Rev",
        "options": [
          "4072",
          "2740",
          "274",
          "2704"
        ],
        "correct": 3,
        "hint": "Num MOD 10 gives the last digit and Num DIV 10 removes it.",
        "why": "The digits are taken from the right: Rev becomes 2, 27, 270, 2704, so the number is reversed to 2704. The 0 is kept because it is multiplied by 10 like any other digit, so 274 and 2740 are slips."
      },
      {
        "sub": "7.6",
        "q": "What is output by this algorithm?",
        "code": "Count ← 0\nX ← 100\nWHILE X > 1 DO\n    X ← X DIV 3\n    Count ← Count + 1\nENDWHILE\nOUTPUT Count, \" \", X",
        "options": [
          "3 1",
          "4 1",
          "5 0",
          "4 0"
        ],
        "correct": 1,
        "hint": "DIV discards the remainder; trace X carefully as 100 shrinks.",
        "why": "X goes 100 → 33 → 11 → 3 → 1, with Count going up each time, so Count is 4; then 1 > 1 is FALSE and the loop stops with X = 1. 5 0 would need one more pass, which the condition does not allow."
      },
      {
        "sub": "7.6",
        "q": "The array Data[1:5] holds 3, 8, 2, 9, 12. What is output?",
        "code": "Total ← 0\nFOR Index ← 1 TO 4\n    IF Data[Index] < Data[Index + 1]\n      THEN\n        Total ← Total + Data[Index + 1]\n      ELSE\n        Total ← Total - Data[Index]\n    ENDIF\nNEXT Index\nOUTPUT Total",
        "options": [
          "27",
          "6",
          "21",
          "29"
        ],
        "correct": 2,
        "hint": "Use a trace table with columns for Index, Data[Index], Data[Index + 1] and Total.",
        "why": "Index 1: 3 < 8, add 8 (8). Index 2: 8 < 2 is FALSE, subtract 8 (0). Index 3: add 9 (9). Index 4: add 12 (21). 29 ignores the ELSE branch, and 27 subtracts Data[Index + 1] instead of Data[Index]."
      },
      {
        "sub": "7.7",
        "q": "This algorithm should count how many of 10 marks are a pass (50 or more). Which test mark shows the error, and what is the correction?",
        "code": "01 Passes ← 0\n02 FOR Count ← 1 TO 10\n03     INPUT Mark\n04     IF Mark > 50\n05       THEN\n06         Passes ← Passes + 1\n07     ENDIF\n08 NEXT Count\n09 OUTPUT Passes",
        "options": [
          "Mark 51; change line 04 to `IF Mark >= 50`",
          "Mark 50; change line 01 to `Passes ← 1`",
          "Mark 49; change line 04 to `IF Mark < 50`",
          "Mark 50; change line 04 to `IF Mark >= 50`"
        ],
        "correct": 3,
        "hint": "Which mark sits exactly on the pass limit?",
        "why": "A mark of exactly 50 is a pass but `Mark > 50` does not count it, so 50 reveals the off-by-one error and line 04 must become `IF Mark >= 50`. A mark of 51 is counted correctly, so it would not show the error."
      },
      {
        "sub": "7.7",
        "q": "The values 5, 8 and -1 are typed in, in that order. What happens, and how should the algorithm be corrected?",
        "code": "01 Total ← 0\n02 INPUT Price\n03 WHILE Price <> -1 DO\n04     Total ← Total + Price\n05 ENDWHILE\n06 OUTPUT Total",
        "options": [
          "It outputs 13, so no change is needed",
          "It never ends; add `INPUT Price` after line 04",
          "It outputs 12; move line 02 into the loop",
          "It outputs 5; add `INPUT Price` after line 04"
        ],
        "correct": 1,
        "hint": "Does Price ever change inside the loop?",
        "why": "Price is input only once, so it stays 5, the condition is always TRUE and the loop never ends; inputting the next price at the end of the loop body fixes it. It cannot output 13 or 12, because the loop is never left."
      },
      {
        "sub": "7.7",
        "q": "This algorithm should output the largest of 10 whole numbers, which may all be negative. Which change makes it correct for any input?",
        "code": "01 Largest ← 0\n02 FOR Count ← 1 TO 10\n03     INPUT Number\n04     IF Number > Largest\n05       THEN\n06         Largest ← Number\n07     ENDIF\n08 NEXT Count\n09 OUTPUT Largest",
        "options": [
          "Line 01: `Largest ← -1`, so negatives can be stored",
          "Line 04: `IF Number >= Largest`, to include ties",
          "Line 01: `INPUT Largest`; line 02: `FOR Count ← 2 TO 10`",
          "Line 01: `Largest ← 999`, so every value is compared"
        ],
        "correct": 2,
        "hint": "What is the safest starting value for a maximum?",
        "why": "Starting Largest at the first number input means it is always one of the real values, and the loop then reads the other 9. Starting at -1 still fails if every number is below -1, and 999 would be output whenever all numbers are smaller."
      }
    ],
    "written": [
      {
        "sub": "7.3",
        "q": "Write an algorithm in pseudocode that inputs 50 temperatures. Each temperature must be validated so that only values from -50 to 60 inclusive are accepted. After all the temperatures have been input, output the highest, the lowest and the average temperature.",
        "marks": 7,
        "markScheme": [
          "Declares/initialises a total (to 0) before the loop",
          "Uses a loop that runs exactly 50 times (e.g. FOR Count ← 1 TO 50)",
          "Inputs a temperature inside the loop",
          "Validation loop that re-inputs while the value is below -50 or above 60",
          "Highest and Lowest initialised suitably (e.g. Highest ← -51 and Lowest ← 61, or set to the first value)",
          "Compares each temperature to update Highest and Lowest",
          "Adds each temperature to the total",
          "Calculates the average as Total / 50 after the loop",
          "Outputs highest, lowest and average with suitable messages"
        ],
        "model": "DECLARE Temp : REAL\nDECLARE Total : REAL\nDECLARE Highest : REAL\nDECLARE Lowest : REAL\nDECLARE Average : REAL\nDECLARE Count : INTEGER\nTotal ← 0\nHighest ← -51\nLowest ← 61\nFOR Count ← 1 TO 50\n    REPEAT\n        OUTPUT \"Enter temperature \", Count\n        INPUT Temp\n        IF Temp < -50 OR Temp > 60\n          THEN\n            OUTPUT \"Out of range, re-enter\"\n        ENDIF\n    UNTIL Temp >= -50 AND Temp <= 60\n    Total ← Total + Temp\n    IF Temp > Highest\n      THEN\n        Highest ← Temp\n    ENDIF\n    IF Temp < Lowest\n      THEN\n        Lowest ← Temp\n    ENDIF\nNEXT Count\nAverage ← Total / 50\nOUTPUT \"Highest: \", Highest\nOUTPUT \"Lowest: \", Lowest\nOUTPUT \"Average: \", Average"
      },
      {
        "sub": "7.3",
        "q": "Describe how a bubble sort puts a list of numbers into ascending order.",
        "marks": 4,
        "markScheme": [
          "Adjacent (neighbouring) pairs of items are compared",
          "If the first item of a pair is larger than the second, they are swapped",
          "This is repeated through the whole list – one pass – so the largest item moves to the end",
          "Passes are repeated (each can stop one item earlier) until the list is sorted",
          "A flag records whether any swaps were made; when a pass makes no swaps the sort stops"
        ]
      },
      {
        "sub": "7.5",
        "q": "A program accepts the number of tickets a customer wants to buy. The number must be a whole number from 1 to 8 inclusive. Give one example of normal, abnormal and extreme test data, and a pair of boundary data values for the upper limit. State the expected outcome for each.",
        "marks": 4,
        "markScheme": [
          "Normal: any whole number from 2 to 7, e.g. 4 – accepted",
          "Abnormal: e.g. 20, -2 or \"two\" – rejected with an error message",
          "Extreme: 1 or 8 – accepted",
          "Boundary (upper): 8 accepted and 9 rejected",
          "Expected outcome given correctly for every value chosen"
        ]
      },
      {
        "sub": "7.6",
        "q": "Complete a trace table for the algorithm below using the input data 9, 4, 12, 7, and state the output.",
        "code": "Count ← 0\nTotal ← 0\nFOR Index ← 1 TO 4\n    INPUT Value\n    IF Value MOD 3 = 0\n      THEN\n        Total ← Total + Value\n        Count ← Count + 1\n    ENDIF\nNEXT Index\nOUTPUT Total, \" \", Count",
        "table": {"num": true, "head": ["Index", "Value", "Total", "Count", "OUTPUT"], "rows": [["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""]]},
        "marks": 4,
        "markScheme": [
          "Index column: 1, 2, 3, 4",
          "Value column: 9, 4, 12, 7",
          "Total column: 0, 9, 21 (no change for 4 and 7)",
          "Count column: 0, 1, 2",
          "OUTPUT: 21 2"
        ],
        "model": "Index | Value | Total | Count | OUTPUT\n      |       |   0   |   0   |\n  1   |   9   |   9   |   1   |\n  2   |   4   |       |       |\n  3   |  12   |  21   |   2   |\n  4   |   7   |       |       |\n      |       |       |       | 21 2"
      },
      {
        "sub": "7.7",
        "q": "This algorithm should input 30 prices and output how many of them are more than 100, and the total of all prices. Identify the four errors and write a correction for each.",
        "code": "01 Expensive ← 1\n02 Total ← 0\n03 FOR Count ← 1 TO 30\n04     INPUT Price\n05     IF Price < 100\n06       THEN\n07         Expensive ← Expensive + 1\n08     ENDIF\n09     Total ← Price\n10 NEXT Count\n11 OUTPUT Expensive, \" \", Count",
        "marks": 4,
        "markScheme": [
          "Line 01: Expensive should start at 0 – Expensive ← 0",
          "Line 05: wrong comparison – IF Price > 100",
          "Line 09: price is not added to the total – Total ← Total + Price",
          "Line 11: outputs Count instead of Total – OUTPUT Expensive, \" \", Total"
        ]
      },
      {
        "sub": "7.4",
        "q": "Explain the difference between validation and verification, giving an example of each for a field that stores a customer's email address.",
        "marks": 4,
        "markScheme": [
          "Validation is an automatic check that data is reasonable / follows rules",
          "Validation example: format check that the email contains an @ symbol (or presence check that it is not blank)",
          "Verification checks that data has been entered accurately / matches the original",
          "Verification example: double entry – the email is typed twice and the two entries compared (or a visual check)"
        ]
      },
      {
        "sub": "7.1",
        "q": "A program is needed to record and display the results of a school sports day. Describe what happens in the analysis stage and in the design stage of the program development life cycle for this program.",
        "marks": 4,
        "markScheme": [
          "Analysis: the problem and the requirements are identified, e.g. which events, results and house points are needed",
          "Analysis: abstraction is used to remove details that are not needed, e.g. what the competitors wear",
          "Analysis: decomposition breaks the problem into smaller parts, e.g. enter results, calculate points, display table",
          "Design: the solution is planned using structure diagrams, flowcharts and/or pseudocode",
          "Design: the inputs, processes, outputs and storage needed are decided"
        ]
      },
      {
        "sub": "7.2",
        "q": "An online cinema ticket system lets customers choose a film, choose seats, pay, and receive a confirmation. Draw a structure diagram for this system with three levels.",
        "marks": 4,
        "markScheme": [
          "Top level: one box for the whole system, e.g. “Cinema ticket system”",
          "Second level: at least three suitable sub-systems, e.g. Choose film, Choose seats, Take payment, Send confirmation",
          "Third level: at least one sub-system broken down further, e.g. Take payment → Enter card details, Validate card, Confirm payment",
          "Boxes joined by lines in a hierarchy, with each lower box being part of the box above it"
        ],
        "model": "Cinema ticket system\n├── Choose film\n│   ├── Show film list\n│   └── Select showing time\n├── Choose seats\n│   ├── Show seat plan\n│   └── Reserve seats\n├── Take payment\n│   ├── Enter card details\n│   ├── Validate card\n│   └── Confirm payment\n└── Send confirmation\n    └── Email e-ticket"
      }
    ]
  },
  {
    "id": "8",
    "paper": 2,
    "emoji": "💻",
    "title": "Programming",
    "subtitle": "Variables, loops, strings, subroutines, arrays and files",
    "summary": "The building blocks of every program: data types, operators, selection and iteration, string handling, procedures and functions, arrays and files. Paper 2 expects you to read, trace and write code using all of these, so practise writing them out in pseudocode.",
    "subtopics": [
      {
        "id": "8.1a",
        "title": "Programming concepts: variables, data types and operators",
        "objectives": [
          "Declare and use variables and constants, and explain the difference between them",
          "Choose a suitable data type: INTEGER, REAL, CHAR, STRING or BOOLEAN",
          "Write INPUT and OUTPUT statements with helpful prompts",
          "Use the arithmetic operators +, -, *, /, ^, MOD and DIV",
          "Use the comparison operators =, <>, <, <=, >, >=",
          "Use the logical operators AND, OR and NOT to build conditions"
        ],
        "notes": [
          {
            "h": "Variables and constants",
            "body": "A **variable** is a named memory location that stores a value which can change while the program runs, such as a score or a running total. A **constant** is a named value that is set when the program is written and cannot change while it runs, such as the VAT rate or the number of lives in a game.\n\nUsing a constant instead of typing the same number in many places has three benefits: the code is easier to read (`MaxLives` means more than `3`), the value only has to be changed in one place if it ever needs updating, and it cannot be changed by accident while the program runs. In Cambridge pseudocode variables are declared with `DECLARE` and a data type; constants use `CONSTANT` and `←`.",
            "code": "DECLARE Score : INTEGER\nDECLARE PlayerName : STRING\nCONSTANT MaxLives ← 3\nCONSTANT VatRate ← 0.2\nScore ← 0\nPlayerName ← \"Ada\"",
            "lang": "pseudocode"
          },
          {
            "h": "Data types",
            "body": "Every variable has a **data type**, which tells the computer what kind of value it holds and which operations make sense. Choose the simplest type that fits the data.\n\nWatch out for \"numbers\" that are really text. A phone number such as 07700 900123 should be a STRING: it may start with 0 (which an INTEGER would drop), may contain spaces, and you would never do arithmetic with it. In pseudocode a CHAR value is written in single quotes and a STRING in double quotes.",
            "table": {
              "head": [
                "Data type",
                "Stores",
                "Examples"
              ],
              "rows": [
                [
                  "INTEGER",
                  "Whole numbers, positive or negative",
                  "42, -7, 0"
                ],
                [
                  "REAL",
                  "Numbers with a fractional (decimal) part",
                  "3.75, -0.5, 2.0"
                ],
                [
                  "CHAR",
                  "Exactly one character",
                  "'A', '7', '?'"
                ],
                [
                  "STRING",
                  "Zero or more characters",
                  "\"Hello\", \"AB12\", \"\" (empty string)"
                ],
                [
                  "BOOLEAN",
                  "One of two values",
                  "TRUE, FALSE"
                ]
              ]
            }
          },
          {
            "h": "Input and output",
            "body": "`INPUT` waits for the user to type a value and stores it in the named variable. `OUTPUT` displays values on the screen. Several items can be output together by separating them with commas, mixing text in quotes with variables.\n\nAlways output a **prompt** before an INPUT so the user knows what to type, and label your results so they make sense.",
            "code": "DECLARE Length : REAL\nDECLARE Width : REAL\nOUTPUT \"Enter the length of the room in metres\"\nINPUT Length\nOUTPUT \"Enter the width of the room in metres\"\nINPUT Width\nOUTPUT \"The floor area is \", Length * Width, \" square metres\"",
            "lang": "pseudocode"
          },
          {
            "h": "Arithmetic operators, MOD and DIV",
            "body": "Normal division with `/` can give a fractional answer. **DIV** gives the whole-number part of a division (integer division) and **MOD** gives the remainder. They are perfect for jobs like converting minutes into hours and minutes, or testing whether a number is even (`Number MOD 2 = 0`).\n\nBrackets are worked out first, then powers (`^`), then multiplication and division, then addition and subtraction. If you are not sure of the order, add brackets – they make your intention clear.",
            "table": {
              "head": [
                "Operator",
                "Meaning",
                "Example",
                "Result"
              ],
              "rows": [
                [
                  "+",
                  "Add",
                  "7 + 2",
                  "9"
                ],
                [
                  "-",
                  "Subtract",
                  "7 - 2",
                  "5"
                ],
                [
                  "*",
                  "Multiply",
                  "7 * 2",
                  "14"
                ],
                [
                  "/",
                  "Divide",
                  "7 / 2",
                  "3.5"
                ],
                [
                  "^",
                  "Raise to the power",
                  "2 ^ 3",
                  "8"
                ],
                [
                  "DIV",
                  "Integer division (whole part only)",
                  "17 DIV 5",
                  "3"
                ],
                [
                  "MOD",
                  "Remainder after division",
                  "17 MOD 5",
                  "2"
                ]
              ]
            }
          },
          {
            "h": "Comparison and logical operators",
            "body": "Comparison (relational) operators compare two values and give TRUE or FALSE. In pseudocode `=` means \"is equal to\" inside a condition, and `<>` means \"is not equal to\". Assignment always uses `←`, never `=`.\n\nLogical operators (also called Boolean operators) combine conditions. **AND** is TRUE only if both conditions are TRUE. **OR** is TRUE if at least one is TRUE. **NOT** reverses a condition. Each side of AND/OR must be a full comparison: write `Age >= 13 AND Age <= 18`, not `Age >= 13 AND <= 18`.",
            "table": {
              "head": [
                "Operator",
                "Meaning",
                "Example that is TRUE"
              ],
              "rows": [
                [
                  "=",
                  "Equal to",
                  "5 = 5"
                ],
                [
                  "<>",
                  "Not equal to",
                  "5 <> 4"
                ],
                [
                  "<",
                  "Less than",
                  "3 < 8"
                ],
                [
                  "<=",
                  "Less than or equal to",
                  "8 <= 8"
                ],
                [
                  ">",
                  "Greater than",
                  "9 > 2"
                ],
                [
                  ">=",
                  "Greater than or equal to",
                  "9 >= 9"
                ],
                [
                  "AND",
                  "Both conditions true",
                  "(4 > 1) AND (2 < 3)"
                ],
                [
                  "OR",
                  "At least one condition true",
                  "(4 > 10) OR (2 < 3)"
                ],
                [
                  "NOT",
                  "Reverses the condition",
                  "NOT (4 > 10)"
                ]
              ]
            }
          },
          {
            "h": "Python equivalents",
            "body": "In Python, variables do not need declaring, `input()` always returns a string (so numbers must be converted with `int()` or `float()`), and several operators look different from pseudocode.",
            "code": "MAX_LIVES = 3                        # constant (by convention, capitals)\nname = input(\"Enter your name: \")    # STRING\nage = int(input(\"Enter your age: \")) # convert to INTEGER\nprice = float(\"3.75\")                # REAL\n\nprint(17 / 5)    # 3.4   ( / )\nprint(17 // 5)   # 3     ( DIV )\nprint(17 % 5)    # 2     ( MOD )\nprint(2 ** 3)    # 8     ( ^ )\nprint(age != 15) # not equal ( <> ); == is equal ( = )\nprint(age >= 13 and age <= 18)       # AND, OR, NOT -> and, or, not",
            "lang": "python"
          }
        ],
        "keyTerms": [
          [
            "Variable",
            "A named memory location whose value can change while the program runs."
          ],
          [
            "Constant",
            "A named value that is fixed when the program is written and does not change while it runs."
          ],
          [
            "Identifier",
            "The name given to a variable, constant, array or subroutine."
          ],
          [
            "Data type",
            "The kind of data a variable holds, which decides how it is stored and used."
          ],
          [
            "INTEGER",
            "A whole number data type."
          ],
          [
            "REAL",
            "A data type for numbers with a fractional part."
          ],
          [
            "CHAR",
            "A data type holding exactly one character."
          ],
          [
            "STRING",
            "A data type holding a sequence of characters."
          ],
          [
            "BOOLEAN",
            "A data type with only two values: TRUE and FALSE."
          ],
          [
            "MOD / DIV",
            "MOD gives the remainder of a division; DIV gives the whole-number part."
          ]
        ],
        "worked": [
          {
            "q": "Evaluate: (a) 23 MOD 4 (b) 23 DIV 4 (c) 2 ^ 3 + (10 MOD 4) (d) Use DIV and MOD to convert 200 minutes into hours and minutes.",
            "steps": [
              "(a) 4 goes into 23 five times (20) with 3 left over, so 23 MOD 4 = 3.",
              "(b) The whole number of times 4 goes into 23 is 5, so 23 DIV 4 = 5.",
              "(c) Brackets first: 10 MOD 4 = 2. Power: 2 ^ 3 = 8. Then 8 + 2 = 10.",
              "(d) Hours ← 200 DIV 60 = 3 (because 3 × 60 = 180). Minutes ← 200 MOD 60 = 20 (200 − 180)."
            ],
            "answer": "(a) 3 (b) 5 (c) 10 (d) 3 hours and 20 minutes."
          },
          {
            "q": "Choose the most suitable data type for each item and give a reason: number of pupils in a class; height of a pupil in metres; a grade from A to E; a postcode; whether fees have been paid; a phone number.",
            "steps": [
              "Number of pupils: always a whole number → INTEGER.",
              "Height in metres, e.g. 1.62: has a decimal part → REAL.",
              "A single grade letter → CHAR.",
              "Postcode, e.g. \"CB2 8EA\": letters, digits and a space → STRING.",
              "Paid or not paid: only two possible values → BOOLEAN.",
              "Phone number: may start with 0 and is never used in calculations → STRING."
            ],
            "answer": "INTEGER, REAL, CHAR, STRING, BOOLEAN, STRING."
          }
        ],
        "mistakes": [
          "Storing phone numbers or ID codes as INTEGER – leading zeros are lost and you never calculate with them.",
          "Using = for assignment in pseudocode. Assignment uses ←; = is only used for comparing.",
          "Mixing up / and DIV: 7 / 2 = 3.5 but 7 DIV 2 = 3."
        ],
        "examTips": [
          "When asked to choose a data type, give a reason linked to the data, e.g. \"REAL, because the price has pence/cents\".",
          "To test if a number is even use Number MOD 2 = 0; to get its last digit use Number MOD 10."
        ]
      },
      {
        "id": "8.1b",
        "title": "Programming concepts: sequence, selection and iteration",
        "objectives": [
          "Explain sequence and why the order of statements matters",
          "Use IF … THEN … ELSE … ENDIF, including nested IF statements",
          "Use CASE OF … OTHERWISE … ENDCASE",
          "Use count-controlled (FOR), pre-condition (WHILE) and post-condition (REPEAT) loops",
          "Choose the most suitable type of loop for a problem",
          "Use totalling and counting inside loops, and write nested loops"
        ],
        "notes": [
          {
            "h": "Sequence",
            "body": "**Sequence** means statements are carried out one after another, in the order they are written. The order matters: you cannot calculate an area before the length and width have been input, and you cannot output a total before it has been calculated.\n\nEvery program is built from just three basic constructs: **sequence**, **selection** (choosing which statements to run) and **iteration** (repeating statements). Combining them, including putting one inside another (**nesting**), lets you write any algorithm."
          },
          {
            "h": "Selection with IF",
            "body": "An **IF** statement runs one block of code if a condition is TRUE and, optionally, a different block if it is FALSE. Cambridge pseudocode has no ELSEIF, so when there are more than two outcomes you **nest** one IF inside the ELSE part of another. Each IF needs its own ENDIF.\n\nOrder the tests carefully. In the example, testing `Mark >= 50` first would give \"Pass\" to a mark of 85, because 85 is also at least 50.",
            "code": "IF Mark >= 70\n  THEN\n    Grade ← \"Distinction\"\n  ELSE\n    IF Mark >= 50\n      THEN\n        Grade ← \"Pass\"\n      ELSE\n        Grade ← \"Fail\"\n    ENDIF\nENDIF",
            "lang": "pseudocode"
          },
          {
            "h": "Selection with CASE",
            "body": "A **CASE** statement chooses between several options based on the value of one variable. It is neater than a long chain of nested IFs when you are checking a single variable against a list of specific values, such as a menu choice. **OTHERWISE** catches any value that does not match one of the listed cases, which is useful for rejecting invalid input.",
            "code": "OUTPUT \"1 New game  2 Load game  3 Settings\"\nINPUT Choice\nCASE OF Choice\n    1 : OUTPUT \"Starting a new game\"\n    2 : OUTPUT \"Loading saved game\"\n    3 : OUTPUT \"Opening settings\"\n    OTHERWISE : OUTPUT \"Invalid choice\"\nENDCASE",
            "lang": "pseudocode"
          },
          {
            "h": "The three types of loop",
            "body": "A **count-controlled** loop (FOR) repeats a set number of times. A **pre-condition** loop (WHILE) tests its condition **before** each pass, so it may not run at all; it keeps going while the condition is TRUE. A **post-condition** loop (REPEAT … UNTIL) tests **after** each pass, so it always runs at least once; it stops when the condition becomes TRUE. FOR loops can count in steps with STEP, e.g. `FOR Count ← 10 TO 0 STEP -2`.",
            "code": "FOR Count ← 1 TO 5          // runs exactly 5 times\n    OUTPUT Count\nNEXT Count\n\nWHILE Balance < 1000 DO      // may run zero times\n    Balance ← Balance * 1.05\nENDWHILE\n\nREPEAT                       // runs at least once\n    INPUT Guess\nUNTIL Guess = Secret",
            "lang": "pseudocode",
            "table": {
              "head": [
                "Loop",
                "Type",
                "Condition checked",
                "Use when"
              ],
              "rows": [
                [
                  "FOR … NEXT",
                  "Count-controlled",
                  "No condition – fixed count",
                  "You know how many repeats are needed"
                ],
                [
                  "WHILE … ENDWHILE",
                  "Pre-condition",
                  "Before each pass",
                  "The loop might need to run zero times"
                ],
                [
                  "REPEAT … UNTIL",
                  "Post-condition",
                  "After each pass",
                  "The body must run at least once, e.g. input validation"
                ]
              ]
            }
          },
          {
            "h": "Nested statements",
            "body": "A **nested** statement is one structure placed inside another: an IF inside a loop, a loop inside an IF, or a loop inside a loop. With nested loops, the inner loop runs completely for **every single pass** of the outer loop, so the total number of inner passes is the outer count multiplied by the inner count. Nested FOR loops are the standard way of processing a 2D array.\n\nIndent each level so it is obvious which statements belong where, and close structures in the reverse order you opened them.",
            "code": "// Outputs a 3 × 4 multiplication grid: 12 outputs in total\nFOR Row ← 1 TO 3\n    FOR Column ← 1 TO 4\n        OUTPUT Row, \" x \", Column, \" = \", Row * Column\n    NEXT Column\nNEXT Row",
            "lang": "pseudocode"
          },
          {
            "h": "Python equivalents",
            "body": "Python uses `elif` instead of nesting, `match`/`case` (Python 3.10+) for CASE, and `range(start, stop)` where **stop is not included**. Python has no REPEAT … UNTIL, so a post-condition loop is written with `while True` and `break`.",
            "code": "if mark >= 70:\n    grade = \"Distinction\"\nelif mark >= 50:\n    grade = \"Pass\"\nelse:\n    grade = \"Fail\"\n\nfor count in range(1, 6):     # 1, 2, 3, 4, 5\n    print(count)\n\nwhile balance < 1000:\n    balance = balance * 1.05\n\nwhile True:                   # REPEAT ... UNTIL guess == secret\n    guess = int(input(\"Guess: \"))\n    if guess == secret:\n        break",
            "lang": "python"
          }
        ],
        "keyTerms": [
          [
            "Sequence",
            "Statements carried out one after another in the order they are written."
          ],
          [
            "Selection",
            "Choosing which statements to run depending on a condition (IF or CASE)."
          ],
          [
            "Iteration",
            "Repeating a set of statements (a loop)."
          ],
          [
            "Count-controlled loop",
            "A loop that repeats a fixed number of times (FOR … NEXT)."
          ],
          [
            "Pre-condition loop",
            "A loop whose condition is tested before each pass, so it may not run at all (WHILE … ENDWHILE)."
          ],
          [
            "Post-condition loop",
            "A loop whose condition is tested after each pass, so it always runs at least once (REPEAT … UNTIL)."
          ],
          [
            "Nested statement",
            "A selection or iteration statement placed inside another one."
          ],
          [
            "CASE statement",
            "A selection statement that chooses an action based on the value of a single variable."
          ]
        ],
        "worked": [
          {
            "q": "Write pseudocode for a cash machine that asks for a PIN. The correct PIN is stored as a constant, 1234. The user has at most three attempts. Output \"Access granted\" or \"Card locked\".",
            "code": "CONSTANT CorrectPin ← 1234\nDECLARE Pin : INTEGER\nDECLARE Attempts : INTEGER\nAttempts ← 0\nREPEAT\n    OUTPUT \"Enter your PIN\"\n    INPUT Pin\n    Attempts ← Attempts + 1\nUNTIL Pin = CorrectPin OR Attempts = 3\nIF Pin = CorrectPin\n  THEN\n    OUTPUT \"Access granted\"\n  ELSE\n    OUTPUT \"Card locked\"\nENDIF",
            "steps": [
              "The PIN must be asked for at least once, and the number of attempts is not fixed (it might be right first time), so a post-condition REPEAT loop fits.",
              "A counter, Attempts, starts at 0 and goes up by 1 after every guess.",
              "The loop must stop when the PIN is correct OR when 3 attempts have been used – both conditions go in the UNTIL.",
              "After the loop, an IF works out which of the two reasons ended the loop."
            ],
            "answer": "See pseudocode: REPEAT … UNTIL Pin = CorrectPin OR Attempts = 3, followed by an IF to output the result."
          },
          {
            "q": "What is output by this algorithm? How many times is the statement inside the inner loop executed?",
            "code": "Total ← 0\nFOR Outer ← 1 TO 3\n    FOR Inner ← 1 TO 4\n        Total ← Total + Outer\n    NEXT Inner\nNEXT Outer\nOUTPUT Total",
            "steps": [
              "The outer loop runs 3 times (Outer = 1, 2, 3). For each of these, the inner loop runs 4 times.",
              "So the inner statement runs 3 × 4 = 12 times.",
              "When Outer = 1, Total increases by 1 four times: Total = 4.",
              "When Outer = 2, Total increases by 2 four times: Total = 4 + 8 = 12.",
              "When Outer = 3, Total increases by 3 four times: Total = 12 + 12 = 24."
            ],
            "answer": "Output: 24. The inner statement is executed 12 times."
          },
          {
            "q": "Rewrite this nested IF as a CASE statement: IF Day = 6 THEN OUTPUT \"Saturday\" ELSE IF Day = 7 THEN OUTPUT \"Sunday\" ELSE OUTPUT \"Weekday\".",
            "code": "CASE OF Day\n    6 : OUTPUT \"Saturday\"\n    7 : OUTPUT \"Sunday\"\n    OTHERWISE : OUTPUT \"Weekday\"\nENDCASE",
            "steps": [
              "Every test compares the same single variable, Day, with a specific value, so CASE is suitable.",
              "Each value becomes its own line: 6 and 7.",
              "The final ELSE becomes OTHERWISE."
            ],
            "answer": "CASE OF Day / 6 : OUTPUT \"Saturday\" / 7 : OUTPUT \"Sunday\" / OTHERWISE : OUTPUT \"Weekday\" / ENDCASE"
          }
        ],
        "mistakes": [
          "Using a FOR loop when the number of repeats is not known in advance, e.g. \"keep asking until the password is correct\".",
          "Getting REPEAT and WHILE conditions the wrong way round: WHILE gives the condition to keep going; UNTIL gives the condition to stop.",
          "Forgetting ENDIF, ENDWHILE, ENDCASE or NEXT, or closing nested structures in the wrong order."
        ],
        "examTips": [
          "If a question says \"use a loop that always executes at least once\", it wants REPEAT … UNTIL.",
          "Explain loop choice by linking to the problem: \"FOR, because exactly 30 students are processed.\""
        ]
      },
      {
        "id": "8.1c",
        "title": "Programming concepts: string handling and library routines",
        "objectives": [
          "Use LENGTH to find the number of characters in a string",
          "Use SUBSTRING to extract part of a string, remembering the first character is at position 1",
          "Use UCASE and LCASE to change the case of a string",
          "Use the library routines MOD, DIV, ROUND and RANDOM",
          "Combine string handling with a loop to examine each character of a string"
        ],
        "notes": [
          {
            "h": "String handling functions",
            "body": "Strings are sequences of characters, and pseudocode provides functions for working with them. In Cambridge pseudocode the **first character is at position 1**. `SUBSTRING(String, Start, Length)` returns `Length` characters starting at position `Start` – the third value is how many characters to take, **not** the end position.\n\nA good habit is to write the string out with position numbers underneath: C-o-m-p-u-t-e-r is 1-2-3-4-5-6-7-8, so starting at 4 and taking 3 characters gives \"put\".",
            "table": {
              "head": [
                "Function",
                "Returns",
                "Example",
                "Result"
              ],
              "rows": [
                [
                  "LENGTH(S)",
                  "Number of characters in S",
                  "LENGTH(\"Computer\")",
                  "8"
                ],
                [
                  "SUBSTRING(S, Start, Len)",
                  "Len characters of S starting at position Start",
                  "SUBSTRING(\"Computer\", 4, 3)",
                  "\"put\""
                ],
                [
                  "UCASE(S)",
                  "S in upper case",
                  "UCASE(\"Hello\")",
                  "\"HELLO\""
                ],
                [
                  "LCASE(S)",
                  "S in lower case",
                  "LCASE(\"IGCSE\")",
                  "\"igcse\""
                ]
              ]
            }
          },
          {
            "h": "Looping through a string",
            "body": "To examine every character, use a FOR loop from 1 to `LENGTH(Word)` and take one character at a time with `SUBSTRING(Word, Index, 1)`. This pattern is used to count vowels, check whether a password contains a digit, or reverse a word.\n\nConverting each character with `LCASE` first means you only need to compare with lower-case letters, so \"A\" and \"a\" are both counted.",
            "code": "DECLARE Word : STRING\nDECLARE Letter : STRING\nDECLARE Index : INTEGER\nDECLARE Vowels : INTEGER\nOUTPUT \"Enter a word\"\nINPUT Word\nVowels ← 0\nFOR Index ← 1 TO LENGTH(Word)\n    Letter ← LCASE(SUBSTRING(Word, Index, 1))\n    IF Letter = \"a\" OR Letter = \"e\" OR Letter = \"i\" OR Letter = \"o\" OR Letter = \"u\"\n      THEN\n        Vowels ← Vowels + 1\n    ENDIF\nNEXT Index\nOUTPUT Word, \" contains \", Vowels, \" vowels\"",
            "lang": "pseudocode"
          },
          {
            "h": "Library routines: MOD, DIV, ROUND and RANDOM",
            "body": "A **library routine** is a ready-made, pre-tested subroutine supplied with the language, so you do not have to write it yourself. You need to know four:\n\n`MOD` and `DIV` give the remainder and the whole-number part of a division (they may appear as `17 MOD 5` or `MOD(17, 5)`). `ROUND(Value, Places)` rounds a value to the given number of decimal places: `ROUND(3.14159, 2)` gives 3.14 and `ROUND(7.5, 0)` gives 8. `RANDOM()` returns a random number between 0 and 1.\n\nTo get a random whole number, scale and round the random number: `ROUND(RANDOM() * 5, 0) + 1` gives a whole number from 1 to 6. (RANDOM() * 5 lies between 0 and 5; rounding gives 0 to 5; adding 1 gives 1 to 6.)\n\nThis is not a fair dice: 1 and 6 come up only half as often as the other numbers, because only 0 to 0.5 rounds to 0 and only 4.5 to 5 rounds to 5. For a fair dice, cut the number down to its whole part instead: `INT(RANDOM() * 6) + 1`. `INT` works in the runner on this site, but it is not one of the four routines in the 0478 syllabus, so if you use it in the exam add a comment to say what it does.",
            "code": "DECLARE Dice : INTEGER\nDECLARE Price : REAL\nDice ← INT(RANDOM() * 6) + 1          // 1 to 6, all equally likely\nPrice ← ROUND(19.987, 2)              // 19.99\nOUTPUT \"You rolled \", Dice\nOUTPUT \"Price rounded to 2 places: \", Price",
            "lang": "pseudocode"
          },
          {
            "h": "Python equivalents",
            "body": "Python strings start at index **0**, so `SUBSTRING(S, Start, Len)` becomes the slice `s[Start-1 : Start-1+Len]`. Note that Python's `round()` rounds exact halves to the nearest even number (`round(2.5)` is 2), which can differ from the usual school rule.",
            "code": "import random\ns = \"Computer\"\nprint(len(s))           # 8          LENGTH\nprint(s[3:6])           # put        SUBSTRING(s, 4, 3)\nprint(s.upper())        # COMPUTER   UCASE\nprint(s.lower())        # computer   LCASE\nprint(17 % 5, 17 // 5)  # 2 3        MOD, DIV\nprint(round(3.14159, 2))# 3.14       ROUND\nprint(random.random())  # 0.0 to 1.0 RANDOM\nprint(random.randint(1, 6))  # whole number 1 to 6",
            "lang": "python"
          }
        ],
        "keyTerms": [
          [
            "String",
            "A sequence of characters, such as a word or sentence."
          ],
          [
            "LENGTH",
            "A function that returns the number of characters in a string."
          ],
          [
            "SUBSTRING",
            "A function that returns part of a string, given a start position and a number of characters."
          ],
          [
            "UCASE / LCASE",
            "Functions that return a string converted to upper case / lower case."
          ],
          [
            "Library routine",
            "A pre-written, pre-tested subroutine supplied with a programming language."
          ],
          [
            "ROUND",
            "A library routine that rounds a value to a given number of decimal places."
          ],
          [
            "RANDOM",
            "A library routine that returns a random number between 0 and 1."
          ]
        ],
        "worked": [
          {
            "q": "Word ← \"Revision\". Evaluate: (a) LENGTH(Word) (b) SUBSTRING(Word, 3, 4) (c) UCASE(SUBSTRING(Word, 1, 3)) (d) SUBSTRING(Word, LENGTH(Word), 1)",
            "steps": [
              "Write positions: R=1, e=2, v=3, i=4, s=5, i=6, o=7, n=8.",
              "(a) There are 8 characters, so LENGTH(Word) = 8.",
              "(b) Start at position 3 and take 4 characters: v, i, s, i → \"visi\".",
              "(c) SUBSTRING(Word, 1, 3) = \"Rev\", then UCASE gives \"REV\".",
              "(d) LENGTH(Word) = 8, so this is SUBSTRING(Word, 8, 1) = \"n\" – the last character."
            ],
            "answer": "(a) 8 (b) \"visi\" (c) \"REV\" (d) \"n\""
          },
          {
            "q": "Write pseudocode that inputs a three-digit whole number and outputs the sum of its digits. Use 472 to check.",
            "code": "DECLARE Number : INTEGER\nDECLARE Hundreds : INTEGER\nDECLARE Tens : INTEGER\nDECLARE Units : INTEGER\nOUTPUT \"Enter a three-digit number\"\nINPUT Number\nHundreds ← Number DIV 100\nTens ← (Number DIV 10) MOD 10\nUnits ← Number MOD 10\nOUTPUT \"Sum of digits: \", Hundreds + Tens + Units",
            "steps": [
              "Hundreds digit: Number DIV 100. For 472 this is 4.",
              "Tens digit: first remove the units with Number DIV 10 (= 47), then take the remainder MOD 10 (= 7).",
              "Units digit: Number MOD 10 = 2.",
              "Add the three digits: 4 + 7 + 2 = 13."
            ],
            "answer": "For 472 the output is 13."
          }
        ],
        "mistakes": [
          "Counting string positions from 0 in pseudocode. Cambridge pseudocode strings start at position 1 (Python starts at 0).",
          "Treating the third value of SUBSTRING as an end position. SUBSTRING(\"Computer\", 2, 4) is \"ompu\" (4 characters from position 2), not \"omp\".",
          "Thinking ROUND(7.46, 1) gives 7.4 – rounding is not cutting off; the answer is 7.5."
        ],
        "examTips": [
          "Write the string out with numbered positions before answering any SUBSTRING question.",
          "To loop over every character, use FOR Index ← 1 TO LENGTH(Word) so the loop works for any length of word."
        ]
      },
      {
        "id": "8.1d",
        "title": "Programming concepts: procedures, functions and maintainable programs",
        "objectives": [
          "Explain what a procedure and a function are, and the difference between them",
          "Define and call procedures, with and without parameters",
          "Define and use functions that return a value",
          "Explain the difference between local and global variables",
          "Explain how meaningful identifiers, comments, constants and subroutines make a program maintainable"
        ],
        "notes": [
          {
            "h": "Why use subroutines?",
            "body": "A **subroutine** is a named block of code that carries out one specific task and can be called (run) from anywhere in the program. There are two kinds: a **procedure** carries out a task, and a **function** carries out a task and **returns a single value** to the place it was called from.\n\nSubroutines are a direct way of using decomposition. Code that is needed many times is written once and called whenever it is needed, making programs shorter. Each subroutine can be tested on its own, different programmers can work on different subroutines, and if a change is needed it only has to be made in one place."
          },
          {
            "h": "Procedures",
            "body": "A procedure is defined between `PROCEDURE` and `ENDPROCEDURE`, and run with `CALL`. It can be written with no parameters, or with **parameters** – values passed in when it is called so it can do a slightly different job each time. In the definition each parameter has a name and a data type. The values given in the CALL are called **arguments** and must be in the same order.",
            "code": "PROCEDURE ShowMenu\n    OUTPUT \"1  Play\"\n    OUTPUT \"2  Quit\"\nENDPROCEDURE\n\nPROCEDURE DrawLine(Size : INTEGER, Symbol : CHAR)\n    DECLARE Count : INTEGER\n    FOR Count ← 1 TO Size\n        OUTPUT Symbol\n    NEXT Count\nENDPROCEDURE\n\nCALL ShowMenu\nCALL DrawLine(5, '*')     // outputs * five times",
            "lang": "pseudocode"
          },
          {
            "h": "Functions",
            "body": "A function is defined between `FUNCTION` and `ENDFUNCTION`. The header states the data type of the value it returns using `RETURNS`, and the body must contain a `RETURN` statement. A function is **not** run with CALL: because it produces a value, it is used inside an expression – on the right of an assignment, in an OUTPUT, or in a condition.",
            "code": "FUNCTION Area(Length : REAL, Width : REAL) RETURNS REAL\n    RETURN Length * Width\nENDFUNCTION\n\nFUNCTION IsEven(Number : INTEGER) RETURNS BOOLEAN\n    IF Number MOD 2 = 0\n      THEN\n        RETURN TRUE\n      ELSE\n        RETURN FALSE\n    ENDIF\nENDFUNCTION\n\nRoomArea ← Area(4.5, 3)\nOUTPUT \"Area of a 2 by 6 rectangle: \", Area(2, 6)\nIF IsEven(Score)\n  THEN\n    OUTPUT \"Even score\"\nENDIF",
            "lang": "pseudocode"
          },
          {
            "h": "Local and global variables",
            "body": "The **scope** of a variable is the part of the program where it can be used. A **global** variable is declared in the main program and can be used anywhere, including inside subroutines. A **local** variable is declared inside a subroutine; it exists only while that subroutine runs and cannot be used outside it.\n\nLocal variables are preferred. A subroutine that only uses its parameters and local variables is self-contained: it cannot accidentally change data used elsewhere, it can be reused in other programs, and two subroutines can safely use the same local name (such as `Count`) without interfering. The memory is also freed when the subroutine ends. Global variables make bugs harder to track down because any part of the program could have changed them."
          },
          {
            "h": "Writing maintainable programs",
            "body": "A **maintainable** program is one that is easy for another programmer (or you, months later) to understand, correct and update. You make a program maintainable by using:\n\n**Meaningful identifiers** – `TotalCost` rather than `t` or `x2`. **Comments** – `//` notes explaining what each section does and why. **Procedures and functions** – each task in its own named, testable block. **Constants** – named values such as `VatRate` that are changed in one place. **Indentation and white space** – so the structure of loops and IFs is clear at a glance.",
            "table": {
              "head": [
                "Hard to maintain",
                "Maintainable"
              ],
              "rows": [
                [
                  "x ← y * 0.2",
                  "Tax ← Price * VatRate"
                ],
                [
                  "No comments",
                  "// Calculate the tax due on one item"
                ],
                [
                  "The same 10 lines copied in three places",
                  "One procedure called three times"
                ],
                [
                  "Everything in one long block",
                  "Separate subroutines for input, processing and output"
                ]
              ]
            }
          },
          {
            "h": "Python equivalents",
            "body": "Python uses `def` for both procedures and functions; a function is simply one that uses `return`. Variables created inside a `def` are local. To change a global variable inside a function Python needs the `global` keyword, which is another hint that globals are best avoided.",
            "code": "def draw_line(size, symbol):        # procedure\n    for count in range(size):       # count is local\n        print(symbol, end=\"\")\n    print()\n\ndef area(length, width):            # function\n    return length * width\n\ndraw_line(5, \"*\")                   # like CALL DrawLine(5, '*')\nroom_area = area(4.5, 3)            # used in an expression\nprint(\"Area:\", room_area)",
            "lang": "python"
          }
        ],
        "keyTerms": [
          [
            "Subroutine",
            "A named block of code that performs a specific task and can be called when needed."
          ],
          [
            "Procedure",
            "A subroutine that performs a task but does not return a value; it is run with CALL."
          ],
          [
            "Function",
            "A subroutine that returns a single value and is used within an expression."
          ],
          [
            "Parameter",
            "A variable named in a subroutine header that receives a value when the subroutine is called."
          ],
          [
            "Argument",
            "The actual value passed to a parameter when a subroutine is called."
          ],
          [
            "RETURN",
            "The statement that sends a value back from a function to where it was called."
          ],
          [
            "Local variable",
            "A variable declared inside a subroutine that can only be used within it."
          ],
          [
            "Global variable",
            "A variable declared in the main program that can be used anywhere in the program."
          ],
          [
            "Scope",
            "The part of a program in which a variable can be accessed."
          ],
          [
            "Maintainable program",
            "A program that is easy to understand, correct and update."
          ]
        ],
        "worked": [
          {
            "q": "What is output by this pseudocode?",
            "code": "FUNCTION Calc(A : INTEGER, B : INTEGER) RETURNS INTEGER\n    DECLARE Result : INTEGER\n    Result ← A * 2 + B\n    RETURN Result\nENDFUNCTION\n\nOUTPUT Calc(3, 4) + Calc(1, 1)",
            "steps": [
              "Calc(3, 4): A = 3, B = 4. Result = 3 × 2 + 4 = 10. The function returns 10.",
              "Calc(1, 1): A = 1, B = 1. Result = 1 × 2 + 1 = 3. The function returns 3.",
              "The OUTPUT statement adds the two returned values: 10 + 3 = 13.",
              "Result is local to the function – it cannot be output from the main program."
            ],
            "answer": "13"
          },
          {
            "q": "Write a function CountChar that takes a string and a single character as parameters and returns how many times the character appears in the string. Then show how it would be used to output the number of \"s\" characters in \"Mississippi\".",
            "code": "FUNCTION CountChar(Text : STRING, Target : CHAR) RETURNS INTEGER\n    DECLARE Index : INTEGER\n    DECLARE Total : INTEGER\n    Total ← 0\n    FOR Index ← 1 TO LENGTH(Text)\n        IF SUBSTRING(Text, Index, 1) = Target\n          THEN\n            Total ← Total + 1\n        ENDIF\n    NEXT Index\n    RETURN Total\nENDFUNCTION\n\nOUTPUT CountChar(\"Mississippi\", 's')",
            "steps": [
              "The function needs two parameters (Text : STRING, Target : CHAR) and RETURNS INTEGER.",
              "Inside, a local counter starts at 0.",
              "Loop from 1 to LENGTH(Text), take each character with SUBSTRING and compare it with Target.",
              "After the loop, RETURN the counter.",
              "Because it is a function, it is used inside OUTPUT, not with CALL. \"Mississippi\" contains 4 letter s characters."
            ],
            "answer": "OUTPUT CountChar(\"Mississippi\", 's') outputs 4."
          }
        ],
        "mistakes": [
          "Using CALL with a function, or using a procedure inside an expression. Functions return a value and are used in expressions; procedures are CALLed.",
          "Forgetting the RETURN statement in a function, or the RETURNS data type in its header.",
          "Trying to use a local variable in the main program after the subroutine has finished."
        ],
        "examTips": [
          "When asked why local variables are better, mention: they cannot be changed accidentally by other parts of the program, and the subroutine can be reused.",
          "For \"how is this program made maintainable?\" quote specific evidence from the code, e.g. \"the identifier TotalCost describes its contents\"."
        ]
      },
      {
        "id": "8.2",
        "title": "Arrays",
        "objectives": [
          "Explain why arrays are used instead of many separate variables",
          "Declare and use one-dimensional (1D) arrays",
          "Declare and use two-dimensional (2D) arrays, identifying rows and columns",
          "Use a FOR loop to input, process and output the contents of a 1D array",
          "Use nested FOR loops to process every element of a 2D array",
          "Understand that the lower bound of an array can be 0 or 1"
        ],
        "notes": [
          {
            "h": "What is an array?",
            "body": "An **array** is a data structure that stores a fixed number of values of the **same data type** under one identifier. Each value is an **element**, and each element is found using its **index** (position). Instead of 30 separate variables `Name1`, `Name2` … `Name30`, you have one array `Names` and refer to `Names[1]` to `Names[30]`.\n\nThe big advantage is that a loop can process every element using the index as the loop variable, so the same few lines of code work whether there are 5 elements or 5000. In the declaration, the numbers in square brackets are the **lower** and **upper bounds**; Cambridge pseudocode usually uses 1 as the lower bound, but 0 is also allowed.",
            "code": "DECLARE Names : ARRAY[1:30] OF STRING\nDECLARE Scores : ARRAY[0:9] OF INTEGER     // lower bound 0\nNames[3] ← \"Priya\"\nScores[0] ← 17\nOUTPUT Names[3]",
            "lang": "pseudocode"
          },
          {
            "h": "Using loops with 1D arrays",
            "body": "A FOR loop whose counter runs from the lower bound to the upper bound visits every element exactly once, because the loop counter is used as the index. The same pattern is used to fill an array with input, output all the elements, total them, find the largest or search them. Notice that `INPUT Temps[Day]` stores the value straight into the element at position `Day`. Once the data is in the array it can be processed as many times as needed without asking the user again, which is why the example below loops through the array a second time to calculate the total.",
            "code": "DECLARE Temps : ARRAY[1:7] OF REAL\nDECLARE Day : INTEGER\nDECLARE Total : REAL\n// Input one temperature for each day\nFOR Day ← 1 TO 7\n    OUTPUT \"Temperature for day \", Day\n    INPUT Temps[Day]\nNEXT Day\n// Total and average\nTotal ← 0\nFOR Day ← 1 TO 7\n    Total ← Total + Temps[Day]\nNEXT Day\nOUTPUT \"Mean temperature: \", Total / 7",
            "lang": "pseudocode"
          },
          {
            "h": "Two-dimensional arrays",
            "body": "A **2D array** stores data in a table of rows and columns, for example the marks of several students in several tests. It is declared with two sets of bounds: rows first, then columns. `ARRAY[1:3, 1:4]` has 3 rows and 4 columns, so 3 × 4 = 12 elements. An element is accessed with two indexes, `[Row, Column]`.\n\nIn the table below, each row is a student and each column a test, so `Marks[2, 3]` is student 2's mark in test 3, which is 14.",
            "code": "DECLARE Marks : ARRAY[1:3, 1:4] OF INTEGER\nMarks[2, 3] ← 14",
            "lang": "pseudocode",
            "table": {
              "head": [
                "",
                "Column 1 (Test 1)",
                "Column 2 (Test 2)",
                "Column 3 (Test 3)",
                "Column 4 (Test 4)"
              ],
              "rows": [
                [
                  "Row 1 (Student 1)",
                  "12",
                  "15",
                  "9",
                  "18"
                ],
                [
                  "Row 2 (Student 2)",
                  "20",
                  "17",
                  "14",
                  "19"
                ],
                [
                  "Row 3 (Student 3)",
                  "8",
                  "11",
                  "16",
                  "13"
                ]
              ]
            }
          },
          {
            "h": "Nested loops with 2D arrays",
            "body": "To visit every element of a 2D array use **nested FOR loops**: the outer loop moves through the rows and the inner loop moves through the columns of the current row. Swapping the loops round (columns outside, rows inside) is used when you want to work down each column instead, for example to find the average mark for each test.",
            "code": "DECLARE Row : INTEGER\nDECLARE Column : INTEGER\nFOR Row ← 1 TO 3\n    FOR Column ← 1 TO 4\n        OUTPUT \"Enter mark for student \", Row, \" test \", Column\n        INPUT Marks[Row, Column]\n    NEXT Column\nNEXT Row",
            "lang": "pseudocode"
          },
          {
            "h": "Python equivalents",
            "body": "Python uses **lists** instead of arrays. Lists start at index 0, so the first element is `names[0]` and a list of 30 items has indexes 0 to 29. A 2D array is written as a list of lists, where each inner list is one row, and an element is accessed as `marks[row][column]`. Using `range(3)` gives 0, 1, 2, so `row + 1` is printed to show student numbers starting at 1.",
            "code": "names = [\"\"] * 30              # 30 empty strings, indexes 0-29\nnames[2] = \"Priya\"             # the 3rd element\n\nmarks = [[12, 15, 9, 18],\n         [20, 17, 14, 19],\n         [8, 11, 16, 13]]\nprint(marks[1][2])             # 14  (student 2, test 3)\n\nfor row in range(3):\n    total = 0\n    for column in range(4):\n        total = total + marks[row][column]\n    print(\"Student\", row + 1, \"total\", total, \"average\", total / 4)",
            "lang": "python"
          }
        ],
        "keyTerms": [
          [
            "Array",
            "A data structure holding a fixed number of elements of the same data type under one identifier."
          ],
          [
            "Element",
            "One individual item stored in an array."
          ],
          [
            "Index",
            "The number that identifies the position of an element in an array."
          ],
          [
            "1D array",
            "An array with a single index – like a list."
          ],
          [
            "2D array",
            "An array with two indexes (row and column) – like a table."
          ],
          [
            "Lower bound",
            "The index of the first element of an array (usually 0 or 1)."
          ],
          [
            "Upper bound",
            "The index of the last element of an array."
          ]
        ],
        "worked": [
          {
            "q": "The 2D array Marks[1:3, 1:4] stores the results of 3 students in 4 tests (12, 15, 9, 18 / 20, 17, 14, 19 / 8, 11, 16, 13). Write pseudocode to output each student's total and average, and then the number of the student with the highest total.",
            "code": "DECLARE Row : INTEGER\nDECLARE Column : INTEGER\nDECLARE StudentTotal : INTEGER\nDECLARE BestTotal : INTEGER\nDECLARE BestStudent : INTEGER\nBestTotal ← -1\nBestStudent ← 0\nFOR Row ← 1 TO 3\n    StudentTotal ← 0\n    FOR Column ← 1 TO 4\n        StudentTotal ← StudentTotal + Marks[Row, Column]\n    NEXT Column\n    OUTPUT \"Student \", Row, \" total \", StudentTotal, \" average \", StudentTotal / 4\n    IF StudentTotal > BestTotal\n      THEN\n        BestTotal ← StudentTotal\n        BestStudent ← Row\n    ENDIF\nNEXT Row\nOUTPUT \"Best student: \", BestStudent",
            "steps": [
              "The outer loop goes through the 3 students (rows). For each student the total must restart at 0, so StudentTotal ← 0 goes inside the outer loop but before the inner loop.",
              "The inner loop adds the 4 marks in that row.",
              "After the inner loop, output the total and the average (total / 4).",
              "Compare the total with the best total so far; if it is bigger, remember the total and the row number.",
              "Student 1: 12 + 15 + 9 + 18 = 54, average 13.5. Student 2: 20 + 17 + 14 + 19 = 70, average 17.5. Student 3: 8 + 11 + 16 + 13 = 48, average 12."
            ],
            "answer": "Output: Student 1 total 54 average 13.5; Student 2 total 70 average 17.5; Student 3 total 48 average 12; Best student: 2.",
            "table": {
              "head": [
                "Row",
                "Marks in row",
                "StudentTotal",
                "Average",
                "BestStudent"
              ],
              "rows": [
                [
                  "1",
                  "12, 15, 9, 18",
                  "54",
                  "13.5",
                  "1"
                ],
                [
                  "2",
                  "20, 17, 14, 19",
                  "70",
                  "17.5",
                  "2"
                ],
                [
                  "3",
                  "8, 11, 16, 13",
                  "48",
                  "12",
                  "2"
                ]
              ]
            }
          },
          {
            "q": "The array Temps[1:5] holds 18, 22, 19, 25, 16. Write pseudocode that outputs only the temperatures that are above the average, and state the output.",
            "code": "Total ← 0\nFOR Index ← 1 TO 5\n    Total ← Total + Temps[Index]\nNEXT Index\nAverage ← Total / 5\nFOR Index ← 1 TO 5\n    IF Temps[Index] > Average\n      THEN\n        OUTPUT Temps[Index]\n    ENDIF\nNEXT Index",
            "steps": [
              "Two passes through the array are needed: the average cannot be known until every value has been added.",
              "Pass 1: total = 18 + 22 + 19 + 25 + 16 = 100, so the average = 100 / 5 = 20.",
              "Pass 2: compare each element with 20. 18 no; 22 yes; 19 no; 25 yes; 16 no."
            ],
            "answer": "Output: 22 and 25."
          }
        ],
        "mistakes": [
          "Mixing up the order of indexes in a 2D array. In ARRAY[1:3, 1:4] the first index is the row (1 to 3) and the second the column (1 to 4).",
          "Loop limits that do not match the array bounds – running to 31 for ARRAY[1:30] goes past the end of the array.",
          "Confusing the index with the value stored there: in Names[3] ← \"Priya\", 3 is the position and \"Priya\" is the value."
        ],
        "examTips": [
          "In 2D array questions, reset row totals inside the outer loop but before the inner loop.",
          "Count elements in a 2D array by multiplying: ARRAY[1:5, 1:8] has 5 × 8 = 40 elements."
        ]
      },
      {
        "id": "8.3",
        "title": "File handling",
        "objectives": [
          "Explain why files are used to store data",
          "Open a file for reading or writing using OPENFILE",
          "Read a line of data from a file using READFILE",
          "Write a line of data to a file using WRITEFILE",
          "Close a file using CLOSEFILE and explain why this is important",
          "Write pseudocode that stores data in a file and reads it back"
        ],
        "notes": [
          {
            "h": "Why use files?",
            "body": "Variables and arrays are held in RAM, which is volatile – when the program ends (or the computer is switched off) the data is lost. Storing data in a **file** on secondary storage keeps it **permanently**, so it is still there the next time the program runs.\n\nFiles let a program save things like high scores, settings, or a list of customers between sessions. Files can also be sent to other users, backed up, and read by other programs. A program can read data from a file instead of a user typing it all in again, which is faster and avoids typing errors."
          },
          {
            "h": "The four file operations",
            "body": "File handling always follows the same pattern: **open → read or write → close**.\n\n`OPENFILE` opens a file in a stated mode: `FOR READ` to read data from it, or `FOR WRITE` to put data into it. Opening a file for WRITE creates a new file, or **replaces** the contents of an existing one. `READFILE` reads the next line from the file into a variable. `WRITEFILE` writes a value to the file as a new line. `CLOSEFILE` closes the file, making sure all data is saved and freeing the file for other programs to use.",
            "table": {
              "head": [
                "Statement",
                "Purpose"
              ],
              "rows": [
                [
                  "OPENFILE \"Scores.txt\" FOR WRITE",
                  "Create/overwrite the file so data can be written to it"
                ],
                [
                  "WRITEFILE \"Scores.txt\", PlayerName",
                  "Write the value of PlayerName as a line in the file"
                ],
                [
                  "OPENFILE \"Scores.txt\" FOR READ",
                  "Open an existing file so data can be read from it"
                ],
                [
                  "READFILE \"Scores.txt\", PlayerName",
                  "Read the next line of the file into PlayerName"
                ],
                [
                  "CLOSEFILE \"Scores.txt\"",
                  "Close the file when finished with it"
                ]
              ]
            }
          },
          {
            "h": "Example: saving and reloading a high score",
            "body": "This program writes a player's name and high score to a file as two lines, closes it, then opens the same file again for reading and loads the two lines back into variables in the same order they were written. Note that the file name can be stored in a variable, which saves retyping it and avoids spelling mistakes.",
            "code": "DECLARE PlayerName : STRING\nDECLARE HighScore : INTEGER\nDECLARE FileName : STRING\nFileName ← \"HighScore.txt\"\n\n// Store the data\nOUTPUT \"Enter your name\"\nINPUT PlayerName\nOUTPUT \"Enter your score\"\nINPUT HighScore\nOPENFILE FileName FOR WRITE\nWRITEFILE FileName, PlayerName\nWRITEFILE FileName, HighScore\nCLOSEFILE FileName\n\n// Read the data back and display it\nOPENFILE FileName FOR READ\nREADFILE FileName, PlayerName\nREADFILE FileName, HighScore\nCLOSEFILE FileName\nOUTPUT \"High score: \", PlayerName, \" with \", HighScore",
            "lang": "pseudocode"
          },
          {
            "h": "Python equivalents",
            "body": "In Python a file is opened with `open(name, mode)`: `\"w\"` for write, `\"r\"` for read. Using `with` closes the file automatically at the end of the block. Each line written needs a newline character, and `strip()` removes it again when reading.",
            "code": "player_name = input(\"Enter your name: \")\nhigh_score = int(input(\"Enter your score: \"))\n\nwith open(\"HighScore.txt\", \"w\") as f:     # OPENFILE ... FOR WRITE\n    f.write(player_name + \"\\n\")           # WRITEFILE\n    f.write(str(high_score) + \"\\n\")\n                                           # file closed automatically\nwith open(\"HighScore.txt\", \"r\") as f:     # OPENFILE ... FOR READ\n    player_name = f.readline().strip()     # READFILE\n    high_score = int(f.readline().strip())\n\nprint(\"High score:\", player_name, \"with\", high_score)",
            "lang": "python"
          }
        ],
        "keyTerms": [
          [
            "File",
            "A named collection of data stored on secondary storage."
          ],
          [
            "Permanent (non-volatile) storage",
            "Storage that keeps data when the power is off or the program ends."
          ],
          [
            "OPENFILE",
            "Opens a file in READ or WRITE mode before it is used."
          ],
          [
            "READFILE",
            "Reads the next line of a file into a variable."
          ],
          [
            "WRITEFILE",
            "Writes a value to a file as a new line."
          ],
          [
            "CLOSEFILE",
            "Closes a file so its data is saved and it is released for other uses."
          ],
          [
            "Write mode",
            "Opening a file to put data in; an existing file's contents are replaced."
          ]
        ],
        "worked": [
          {
            "q": "The array Names[1:10] holds ten names. Write pseudocode to save all ten names to the file \"Class.txt\", and then read them back and output them.",
            "code": "DECLARE Names : ARRAY[1:10] OF STRING\nDECLARE Index : INTEGER\nDECLARE NextName : STRING\nOPENFILE \"Class.txt\" FOR WRITE\nFOR Index ← 1 TO 10\n    WRITEFILE \"Class.txt\", Names[Index]\nNEXT Index\nCLOSEFILE \"Class.txt\"\n\nOPENFILE \"Class.txt\" FOR READ\nFOR Index ← 1 TO 10\n    READFILE \"Class.txt\", NextName\n    OUTPUT NextName\nNEXT Index\nCLOSEFILE \"Class.txt\"",
            "steps": [
              "Open the file FOR WRITE once, before the loop – not inside it.",
              "Use a FOR loop from 1 to 10 to WRITEFILE each element as its own line.",
              "Close the file after the loop.",
              "Open it again FOR READ, then use a second loop to READFILE each line into a variable and output it.",
              "Close the file at the end."
            ],
            "answer": "See pseudocode: open-write loop-close, then open-read loop-close."
          },
          {
            "q": "A program opens \"Note.txt\" FOR WRITE, writes \"Hello\" and closes it. It then opens \"Note.txt\" FOR WRITE again, writes \"Goodbye\" and closes it. Finally it opens the file FOR READ, reads one line into Message and outputs Message. What is output?",
            "steps": [
              "The first WRITE creates the file containing one line: Hello.",
              "Opening the same file FOR WRITE again replaces its contents – it does not add to the end.",
              "So after the second write the file contains just: Goodbye.",
              "Reading the first line gives \"Goodbye\"."
            ],
            "answer": "Goodbye – opening a file for WRITE overwrites what was there before."
          }
        ],
        "mistakes": [
          "Forgetting to close a file – data may not be saved and the file may stay locked.",
          "Putting OPENFILE inside a loop, so the file is reopened (and, for WRITE, wiped) on every pass.",
          "Assuming WRITE mode adds data to the end of an existing file; it replaces the contents."
        ],
        "examTips": [
          "Always show all three steps – open (with the correct mode), read/write, close – and use exactly the same file name in each.",
          "Data must be read back in the same order it was written."
        ]
      }
    ],
    "questions": [
      {
        "sub": "8.1a",
        "q": "What is the value of X after this statement is executed?",
        "code": "X ← (47 MOD 6) + (47 DIV 6) * 2",
        "options": [
          "24",
          "17",
          "19",
          "20.67"
        ],
        "correct": 2,
        "hint": "Work out each bracket first, then remember multiplication comes before addition.",
        "why": "47 MOD 6 = 5 and 47 DIV 6 = 7, so X = 5 + 7 × 2 = 19. 24 adds before multiplying, 17 mixes up MOD and DIV, and 20.67 uses / instead of DIV."
      },
      {
        "sub": "8.1a",
        "q": "A program stores a postcode such as KL 50490, the number of items in a basket, a single grade letter such as A, and whether an order has been paid. Which data types are most suitable, in that order?",
        "options": [
          "STRING, INTEGER, CHAR, BOOLEAN",
          "INTEGER, INTEGER, CHAR, STRING",
          "STRING, REAL, STRING, BOOLEAN",
          "STRING, INTEGER, STRING, CHAR"
        ],
        "correct": 0,
        "hint": "Choose the simplest type that fits each item exactly.",
        "why": "A postcode mixes letters, digits and a space (STRING), a count of items is a whole number (INTEGER), one letter is a CHAR and paid/not paid is BOOLEAN. Items in a basket are never fractional, so REAL is not the best choice, and a postcode cannot be an INTEGER."
      },
      {
        "sub": "8.1a",
        "q": "A shop program uses `CONSTANT VatRate ← 0.2` in several calculations. Which statement about VatRate is correct?",
        "options": [
          "If the rate changes, only one line of code needs editing",
          "It is declared with DECLARE and given its value by INPUT",
          "It can be given a new value later with `VatRate ← 0.25`",
          "It makes the program run faster than using a variable"
        ],
        "correct": 0,
        "hint": "Think about what happens when the government changes the rate.",
        "why": "A constant is set once where it is defined, so a new rate means editing that one line. Its value cannot be changed by assignment or input while the program runs, and the benefit is easier maintenance, not speed."
      },
      {
        "sub": "8.1a",
        "q": "Which condition is TRUE exactly when Age is from 13 to 18 inclusive?",
        "options": [
          "`Age >= 13 OR Age <= 18`",
          "`Age > 13 AND Age < 18`",
          "`NOT (Age < 13 OR Age > 18)`",
          "`Age >= 13 AND <= 18`"
        ],
        "correct": 2,
        "hint": "Test each condition with 13, 18, 10 and 25.",
        "why": "Age < 13 OR Age > 18 is TRUE when Age is outside the range, so NOT of it is TRUE exactly when Age is 13 to 18. The OR version is TRUE for every age, > and < leave out 13 and 18, and `AND <= 18` is not a complete comparison."
      },
      {
        "sub": "8.1b",
        "q": "A program must keep asking for a PIN until the correct one is entered, and must always ask at least once. Which loop is most suitable, and why?",
        "options": [
          "REPEAT … UNTIL, as its condition is tested after each pass",
          "WHILE … ENDWHILE, as its condition is tested after each pass",
          "FOR … NEXT, as the number of attempts is fixed at the start",
          "WHILE … ENDWHILE, as it always runs at least once"
        ],
        "correct": 0,
        "hint": "Which loop checks its condition at the end?",
        "why": "REPEAT … UNTIL is a post-condition loop, so the body always runs at least once and it stops when the PIN is correct. WHILE tests before each pass, so it may run zero times, and FOR is unsuitable because the number of attempts is not known."
      },
      {
        "sub": "8.1b",
        "q": "Which marks are given the grade “Distinction” by this code?",
        "code": "IF Mark >= 50\n  THEN\n    Grade ← \"Pass\"\n  ELSE\n    IF Mark >= 70\n      THEN\n        Grade ← \"Distinction\"\n      ELSE\n        Grade ← \"Fail\"\n    ENDIF\nENDIF",
        "options": [
          "Every mark of 70 or more",
          "Every mark from 50 to 69",
          "No mark, whatever is input",
          "Only a mark of exactly 70"
        ],
        "correct": 2,
        "hint": "Follow a mark of 85 through the code. Which branch does it take first?",
        "why": "Any mark of 70 or more is also at least 50, so it takes the first THEN branch and gets “Pass”; the inner IF is only reached by marks below 50, which can never be 70 or more. So no mark ever gets “Distinction” – the tests are in the wrong order."
      },
      {
        "sub": "8.1b",
        "q": "How many times does this loop output a value, and what is the last value output?",
        "code": "FOR Count ← 20 TO 1 STEP -3\n    OUTPUT Count\nNEXT Count",
        "options": [
          "6 times, last value 5",
          "7 times, last value 1",
          "8 times, last value -1",
          "7 times, last value 2"
        ],
        "correct": 3,
        "hint": "List the values of Count: 20, 17, … and stop before going below 1.",
        "why": "Count takes 20, 17, 14, 11, 8, 5, 2 – seven values – and the next value, -1, is below the end value of 1, so the loop stops. The end value 1 is never reached because the steps of 3 jump past it."
      },
      {
        "sub": "8.1b",
        "q": "What is output by this pseudocode?",
        "code": "Score ← 0\nFOR Index ← 1 TO 5\n    Remainder ← Index MOD 3\n    CASE OF Remainder\n        0 : Score ← Score + 10\n        1 : Score ← Score + 1\n        OTHERWISE : Score ← Score - 2\n    ENDCASE\nNEXT Index\nOUTPUT Score",
        "options": [
          "8",
          "12",
          "23",
          "18"
        ],
        "correct": 0,
        "hint": "Work out Remainder for each value of Index from 1 to 5.",
        "why": "Remainders are 1, 2, 0, 1, 2, so Score changes by +1, −2, +10, +1, −2, giving 8. 12 ignores the OTHERWISE subtractions, and 23 uses DIV instead of MOD."
      },
      {
        "sub": "8.1b",
        "q": "What is output by this pseudocode?",
        "code": "Total ← 0\nFOR Outer ← 1 TO 4\n    FOR Inner ← Outer TO 4\n        Total ← Total + Inner\n    NEXT Inner\nNEXT Outer\nOUTPUT Total",
        "options": [
          "30",
          "10",
          "20",
          "40"
        ],
        "correct": 0,
        "hint": "The inner loop starts at Outer, so it gets shorter each time. Add up the values of Inner, not the number of passes.",
        "why": "Outer 1 adds 1+2+3+4 = 10, Outer 2 adds 9, Outer 3 adds 7 and Outer 4 adds 4, giving 30. 10 is the number of inner passes, 20 adds Outer instead of Inner, and 40 assumes the inner loop always runs from 1 to 4."
      },
      {
        "sub": "8.1c",
        "q": "What is returned by `SUBSTRING(\"Programming\", 4, 5)`?",
        "options": [
          "\"rammi\"",
          "\"gramm\"",
          "\"ogram\"",
          "\"gr\""
        ],
        "correct": 1,
        "hint": "Number the letters from 1. The third value is a length, not an end position.",
        "why": "Position 4 is “g”, and taking 5 characters gives “gramm”. “gr” treats 5 as the end position, and “rammi” counts positions from 0."
      },
      {
        "sub": "8.1c",
        "q": "Which expression gives a random whole number from 10 to 20 inclusive?",
        "options": [
          "`ROUND(RANDOM() * 20, 0) + 10`",
          "`ROUND(RANDOM() * 10, 0) + 11`",
          "`ROUND(RANDOM() * 11, 0) + 10`",
          "`ROUND(RANDOM() * 10, 0) + 10`"
        ],
        "correct": 3,
        "hint": "Work out the smallest and largest result of each expression, using RANDOM() = 0 and RANDOM() = 1.",
        "why": "RANDOM() * 10 lies from 0 to 10, rounding gives 0 to 10, and adding 10 gives 10 to 20. Multiplying by 20 gives up to 30, adding 11 gives 11 to 21, and multiplying by 11 gives up to 21."
      },
      {
        "sub": "8.1c",
        "q": "What is output by `OUTPUT ROUND(17 / 6, 1), \" \", 17 DIV 6`?",
        "options": [
          "2.8 2",
          "2.83 2",
          "2.8 5",
          "3 2"
        ],
        "correct": 0,
        "hint": "17 / 6 = 2.8333…; the second value in ROUND is the number of decimal places.",
        "why": "ROUND(2.8333…, 1) gives 2.8 and 17 DIV 6 is the whole part, 2. 2.83 rounds to two places, and 5 is 17 MOD 6, the remainder."
      },
      {
        "sub": "8.1c",
        "q": "What is output by this pseudocode?",
        "code": "Word ← \"Committee\"\nCount ← 0\nFOR Index ← 1 TO LENGTH(Word) - 1\n    IF SUBSTRING(Word, Index, 1) = SUBSTRING(Word, Index + 1, 1)\n      THEN\n        Count ← Count + 1\n    ENDIF\nNEXT Index\nOUTPUT Count",
        "options": [
          "6",
          "2",
          "3",
          "4"
        ],
        "correct": 2,
        "hint": "Compare each letter with the one after it: C-o, o-m, m-m, …",
        "why": "“Committee” has three pairs of identical neighbouring letters (mm, tt, ee), so Count is 3. 6 counts both letters of each pair, and the loop runs to LENGTH(Word) − 1 = 8, which still includes the last pair, so 2 is an off-by-one slip."
      },
      {
        "sub": "8.1c",
        "q": "What is output by this pseudocode?",
        "code": "Word ← \"Algorithm\"\nResult ← \"\"\nFOR Index ← 1 TO LENGTH(Word) STEP 2\n    Result ← Result & UCASE(SUBSTRING(Word, Index, 1))\nNEXT Index\nOUTPUT Result",
        "options": [
          "LOIH",
          "AGRTM",
          "AGRT",
          "ALGORITHM"
        ],
        "correct": 1,
        "hint": "STEP 2 from 1 gives odd positions. Does the loop reach position 9?",
        "why": "“Algorithm” has 9 letters, so Index takes 1, 3, 5, 7, 9, giving A, g, r, t, m, each converted to upper case: AGRTM. LOIH uses the even positions, AGRT stops one letter early, and ALGORITHM ignores STEP 2."
      },
      {
        "sub": "8.1d",
        "q": "A function is defined as `FUNCTION Area(L : REAL, W : REAL) RETURNS REAL`. Which statement uses it correctly?",
        "options": [
          "`Total ← CALL Area(4.5, 3)`",
          "`Total ← Area(\"4.5\", \"3\")`",
          "`Area(4.5, 3) ← Total`",
          "`OUTPUT Area(4.5, 3) * 2`"
        ],
        "correct": 3,
        "hint": "A function returns a value, so where can it appear in a statement?",
        "why": "A function is used inside an expression, so `OUTPUT Area(4.5, 3) * 2` is correct. Functions are not run with CALL, the arguments must be REAL values rather than strings, and a function call cannot be assigned to."
      },
      {
        "sub": "8.1d",
        "q": "What is output by this pseudocode?",
        "code": "DECLARE Total : INTEGER\n\nPROCEDURE AddOn(Amount : INTEGER)\n    DECLARE Total : INTEGER\n    Total ← Amount + 10\n    OUTPUT Total\nENDPROCEDURE\n\nFUNCTION Double(N : INTEGER) RETURNS INTEGER\n    RETURN N * 2\nENDFUNCTION\n\nTotal ← 3\nCALL AddOn(Total)\nTotal ← Double(Total) + 1\nOUTPUT Total",
        "options": [
          "13, then 7",
          "3, then 7",
          "13, then 27",
          "13, then 26"
        ],
        "correct": 0,
        "hint": "Which Total does the procedure change – the local one or the global one?",
        "why": "The procedure outputs its local Total, 3 + 10 = 13, but the global Total is still 3, so Double(3) + 1 = 7 is output. 27 assumes the procedure changed the global Total to 13, and 26 also forgets the + 1."
      },
      {
        "sub": "8.1d",
        "q": "A procedure has the header `PROCEDURE DrawLine(Size : INTEGER, Symbol : CHAR)` and is run with `CALL DrawLine(5, '*')`. Which statement is correct?",
        "options": [
          "5 and '*' are parameters; Size and Symbol are arguments",
          "5 and '*' are arguments; Size and Symbol are parameters",
          "Size and Symbol are global variables set by the CALL",
          "DrawLine returns the value 5 to the main program"
        ],
        "correct": 1,
        "hint": "Which names appear in the header, and which values appear in the call?",
        "why": "Parameters are the names in the subroutine header; arguments are the actual values passed in the CALL, in the same order. The two words are often swapped, and a procedure returns no value, while parameters are local to the procedure, not global."
      },
      {
        "sub": "8.1d",
        "q": "Which version of the statement `x ← y * 0.2` is the most maintainable while still giving the same result?",
        "options": [
          "`Tax ← Price * 0.2`, retyped wherever it is needed",
          "`x ← y / 5`, as it is shorter and gives the same value",
          "`Tax ← Price * VatRate`, with `CONSTANT VatRate ← 0.2`",
          "`INPUT VatRate`, then `Tax ← Price * VatRate`"
        ],
        "correct": 2,
        "hint": "Look for meaningful names AND a value that only has to be changed in one place.",
        "why": "Meaningful identifiers plus a named constant make the line readable and mean the rate is changed in one place only. Retyping 0.2 everywhere keeps the “magic number”, and inputting the rate changes how the program behaves."
      },
      {
        "sub": "8.2",
        "q": "How many elements are in the array `DECLARE Seats : ARRAY[0:9, 1:20] OF BOOLEAN`?",
        "options": [
          "180",
          "190",
          "210",
          "200"
        ],
        "correct": 3,
        "hint": "Count the indexes in each dimension – is 0 one of them?",
        "why": "The rows run 0 to 9, which is 10 rows, and the columns 1 to 20, which is 20 columns, so 10 × 20 = 200. 180 forgets that index 0 counts, and 210 adds an extra column."
      },
      {
        "sub": "8.2",
        "q": "The array Nums[1:5] holds 4, 1, 5, 2, 3. What is output by `OUTPUT Nums[Nums[Nums[2]]]`?",
        "options": [
          "1",
          "2",
          "4",
          "3"
        ],
        "correct": 1,
        "hint": "Work from the innermost brackets outwards.",
        "why": "Nums[2] = 1, then Nums[1] = 4, then Nums[4] = 2, so 2 is output. 4 stops one step too early, and 1 is only the innermost value."
      },
      {
        "sub": "8.2",
        "q": "Marks[1:3, 1:4] stores 3 students (rows) and 4 tests (columns). Row 1 holds 12, 15, 9, 18; row 2 holds 20, 17, 14, 19; row 3 holds 8, 11, 16, 13. What is output?",
        "code": "Best ← 0\nFOR Column ← 1 TO 4\n    Total ← 0\n    FOR Row ← 1 TO 3\n        Total ← Total + Marks[Row, Column]\n    NEXT Row\n    IF Total > Best\n      THEN\n        Best ← Total\n        BestCol ← Column\n    ENDIF\nNEXT Column\nOUTPUT BestCol, \" \", Best",
        "options": [
          "2 70",
          "4 50",
          "4 70",
          "2 50"
        ],
        "correct": 1,
        "hint": "The OUTER loop here is the column. What is being totalled each time Total is reset?",
        "why": "Total is reset for each column and adds the 3 marks down it, so the column totals are 40, 43, 39 and 50; the best is test 4 with 50. 2 70 would come from totalling rows (student 2 has 70), which this loop order does not do."
      },
      {
        "sub": "8.2",
        "q": "The array Nums[1:5] holds 3, 8, 1, 6, 4. A programmer wants to move every item one place to the right, with the last item wrapping round to the front. What does the array hold after this code has run?",
        "code": "Temp ← Nums[5]\nFOR Index ← 2 TO 5\n    Nums[Index] ← Nums[Index - 1]\nNEXT Index\nNums[1] ← Temp",
        "options": [
          "4, 3, 8, 1, 6",
          "3, 3, 3, 3, 3",
          "4, 3, 3, 3, 3",
          "8, 1, 6, 4, 3"
        ],
        "correct": 2,
        "hint": "Trace it one element at a time: what is Nums[2] when it is copied into Nums[3]?",
        "why": "Because the loop counts upwards, Nums[2] becomes 3 and that 3 is then copied into Nums[3], Nums[4] and Nums[5]; finally Nums[1] becomes Temp (4). The intended 4, 3, 8, 1, 6 needs the loop to run from 5 down to 2."
      },
      {
        "sub": "8.3",
        "q": "A quiz program keeps each player’s scores in an array while it runs. Why should it also write them to a file?",
        "options": [
          "Files in storage are faster to access than arrays in RAM",
          "An array can only hold one data type, so it cannot hold scores",
          "An array cannot be processed by a loop, but a file can",
          "An array is held in RAM, so its contents are lost when it ends"
        ],
        "correct": 3,
        "hint": "What happens to RAM when a program closes?",
        "why": "Arrays are stored in volatile RAM, so the scores disappear when the program ends; a file on secondary storage keeps them for next time. Secondary storage is slower than RAM, not faster, and an array of INTEGER holds scores perfectly well."
      },
      {
        "sub": "8.3",
        "q": "After each game, a program runs `OPENFILE \"Scores.txt\" FOR WRITE`, writes the new score with WRITEFILE, then closes the file. Three games are played, scoring 40, 75 and 60. What does the file contain?",
        "options": [
          "40, 75, 60",
          "60 only",
          "75 only",
          "60, 75, 40"
        ],
        "correct": 1,
        "hint": "What does opening an existing file FOR WRITE do to its contents?",
        "why": "Opening a file FOR WRITE replaces its contents, so each game wipes the earlier score and only 60 is left. Keeping all three would need the scores to be written while the file is still open, and nothing in the code picks the highest score."
      },
      {
        "sub": "8.3",
        "q": "The file Data.txt contains four lines: Ali, 17, Bea, 21. What is output?",
        "code": "OPENFILE \"Data.txt\" FOR READ\nREADFILE \"Data.txt\", Name\nREADFILE \"Data.txt\", Age\nREADFILE \"Data.txt\", Name\nCLOSEFILE \"Data.txt\"\nOUTPUT Name, \" \", Age",
        "options": [
          "Ali 17",
          "Bea 17",
          "Bea 21",
          "Ali 21"
        ],
        "correct": 1,
        "hint": "Each READFILE reads the NEXT line, and a variable keeps only its latest value.",
        "why": "Name gets Ali, Age gets 17, then Name is overwritten by the third line, Bea. Age is never read again, so it is still 17 and “Bea 17” is output."
      },
      {
        "sub": "8.3",
        "q": "What is output by this pseudocode?",
        "code": "OPENFILE \"Nums.txt\" FOR WRITE\nFOR Count ← 1 TO 4\n    WRITEFILE \"Nums.txt\", Count * Count\nNEXT Count\nCLOSEFILE \"Nums.txt\"\nOPENFILE \"Nums.txt\" FOR READ\nTotal ← 0\nFOR Count ← 1 TO 3\n    READFILE \"Nums.txt\", Value\n    Total ← Total + Value\nNEXT Count\nCLOSEFILE \"Nums.txt\"\nOUTPUT Total",
        "options": [
          "30",
          "29",
          "6",
          "14"
        ],
        "correct": 3,
        "hint": "First work out the four lines written to the file, then how many are read back.",
        "why": "The file holds 1, 4, 9 and 16. Reopening it FOR READ starts at the first line, and only three lines are read, so Total = 1 + 4 + 9 = 14. 30 reads all four lines, and 29 skips the first line."
      }
    ],
    "written": [
      {
        "sub": "8.1b",
        "q": "Write a program in pseudocode that inputs the ages of 20 people. Each age must be validated as a whole number from 0 to 120. The program must output how many of the people are adults (aged 18 or over) and the average age of all 20 people.",
        "marks": 7,
        "markScheme": [
          "Initialises a counter and a total to 0 before the loop",
          "Loop that runs 20 times",
          "Inputs the age inside the loop with a prompt",
          "Validation loop rejecting ages below 0 or above 120 (with error message)",
          "Type check that the age is a whole number (e.g. Age = ROUND(Age, 0))",
          "IF Age >= 18 then add 1 to the adult counter",
          "Adds each age to the total",
          "Average calculated as Total / 20 after the loop",
          "Outputs the number of adults and the average with messages"
        ],
        "model": "DECLARE Age : INTEGER\nDECLARE Adults : INTEGER\nDECLARE Total : INTEGER\nDECLARE Person : INTEGER\nAdults ← 0\nTotal ← 0\nFOR Person ← 1 TO 20\n    REPEAT\n        OUTPUT \"Enter age of person \", Person\n        INPUT Age\n        IF Age < 0 OR Age > 120 OR Age <> ROUND(Age, 0)\n          THEN\n            OUTPUT \"Age must be a whole number from 0 to 120\"\n        ENDIF\n    UNTIL Age >= 0 AND Age <= 120 AND Age = ROUND(Age, 0)\n    IF Age >= 18\n      THEN\n        Adults ← Adults + 1\n    ENDIF\n    Total ← Total + Age\nNEXT Person\nOUTPUT \"Number of adults: \", Adults\nOUTPUT \"Average age: \", Total / 20"
      },
      {
        "sub": "8.1c",
        "q": "Write pseudocode that inputs a password and checks that it is at least 8 characters long and contains at least one upper-case letter. Output \"Strong\" if both rules are met, otherwise output \"Weak\".",
        "marks": 6,
        "markScheme": [
          "Inputs the password",
          "Uses LENGTH(Password) >= 8 for the length rule",
          "Loop from 1 to LENGTH(Password)",
          "Extracts each character using SUBSTRING(Password, Index, 1)",
          "Tests for an upper-case letter, e.g. character <> LCASE(character) or between \"A\" and \"Z\"",
          "Uses a flag or counter that is set when an upper-case letter is found (initialised before the loop)",
          "Combines both conditions with AND and outputs \"Strong\" or \"Weak\""
        ],
        "model": "DECLARE Password : STRING\nDECLARE Letter : STRING\nDECLARE Index : INTEGER\nDECLARE HasUpper : BOOLEAN\nOUTPUT \"Enter a password\"\nINPUT Password\nHasUpper ← FALSE\nFOR Index ← 1 TO LENGTH(Password)\n    Letter ← SUBSTRING(Password, Index, 1)\n    IF Letter <> LCASE(Letter)\n      THEN\n        HasUpper ← TRUE\n    ENDIF\nNEXT Index\nIF LENGTH(Password) >= 8 AND HasUpper = TRUE\n  THEN\n    OUTPUT \"Strong\"\n  ELSE\n    OUTPUT \"Weak\"\nENDIF"
      },
      {
        "sub": "8.1d",
        "q": "Explain two ways in which a programmer can make a program easier to maintain. For each, give an example.",
        "marks": 4,
        "markScheme": [
          "Meaningful identifiers – names that describe the data they hold",
          "Example: TotalCost instead of X",
          "Comments – explain what sections of code do",
          "Example: // calculate the discount for members",
          "Procedures/functions – break code into named, reusable, separately testable blocks",
          "Example: a function CalculateTax called wherever tax is needed",
          "Constants – value changed in one place, e.g. CONSTANT VatRate ← 0.2"
        ]
      },
      {
        "sub": "8.2",
        "q": "A shop chain has 4 shops. The sales for each shop for each of 12 months are stored in the 2D array Sales[1:4, 1:12] (row = shop, column = month). Write pseudocode to output the total yearly sales for each shop, and then output the number of the shop with the highest yearly total.",
        "marks": 6,
        "markScheme": [
          "Outer loop for the 4 shops (rows)",
          "Shop total reset to 0 inside the outer loop, before the inner loop",
          "Inner loop for the 12 months (columns)",
          "Adds Sales[Shop, Month] to the shop total",
          "Outputs each shop's total after its inner loop",
          "Keeps track of the highest total and the shop number (initialised before the loop)",
          "Outputs the shop with the highest total after the outer loop"
        ],
        "model": "DECLARE Shop : INTEGER\nDECLARE Month : INTEGER\nDECLARE ShopTotal : REAL\nDECLARE BestTotal : REAL\nDECLARE BestShop : INTEGER\nBestTotal ← -1\nBestShop ← 0\nFOR Shop ← 1 TO 4\n    ShopTotal ← 0\n    FOR Month ← 1 TO 12\n        ShopTotal ← ShopTotal + Sales[Shop, Month]\n    NEXT Month\n    OUTPUT \"Shop \", Shop, \" yearly sales: \", ShopTotal\n    IF ShopTotal > BestTotal\n      THEN\n        BestTotal ← ShopTotal\n        BestShop ← Shop\n    ENDIF\nNEXT Shop\nOUTPUT \"Highest sales: shop \", BestShop"
      },
      {
        "sub": "8.3",
        "q": "Write pseudocode that inputs a student's name, class and test score, stores them as three lines in the file \"Results.txt\", and then reads the three lines back from the file and outputs them.",
        "marks": 5,
        "markScheme": [
          "Inputs name, class and score",
          "OPENFILE \"Results.txt\" FOR WRITE",
          "Three WRITEFILE statements, one for each value",
          "CLOSEFILE after writing",
          "OPENFILE \"Results.txt\" FOR READ",
          "Three READFILE statements in the same order, then OUTPUT the values",
          "CLOSEFILE after reading"
        ],
        "model": "DECLARE StudentName : STRING\nDECLARE ClassName : STRING\nDECLARE Score : INTEGER\nOUTPUT \"Enter name, class and score\"\nINPUT StudentName\nINPUT ClassName\nINPUT Score\nOPENFILE \"Results.txt\" FOR WRITE\nWRITEFILE \"Results.txt\", StudentName\nWRITEFILE \"Results.txt\", ClassName\nWRITEFILE \"Results.txt\", Score\nCLOSEFILE \"Results.txt\"\nOPENFILE \"Results.txt\" FOR READ\nREADFILE \"Results.txt\", StudentName\nREADFILE \"Results.txt\", ClassName\nREADFILE \"Results.txt\", Score\nCLOSEFILE \"Results.txt\"\nOUTPUT StudentName, \" \", ClassName, \" \", Score"
      },
      {
        "sub": "8.1d",
        "q": "Write a function called Largest that takes two integers as parameters and returns the larger of the two. Show how the function would be used to output the larger of the values stored in the variables X and Y.",
        "marks": 4,
        "markScheme": [
          "Function header with two INTEGER parameters, e.g. FUNCTION Largest(A : INTEGER, B : INTEGER)",
          "RETURNS INTEGER in the header",
          "IF to compare the parameters, RETURN the larger value",
          "ENDFUNCTION",
          "Function used in an expression, e.g. OUTPUT Largest(X, Y) (not with CALL)"
        ],
        "model": "FUNCTION Largest(A : INTEGER, B : INTEGER) RETURNS INTEGER\n    IF A > B\n      THEN\n        RETURN A\n      ELSE\n        RETURN B\n    ENDIF\nENDFUNCTION\n\nOUTPUT Largest(X, Y)"
      },
      {
        "sub": "8.1a",
        "q": "A sports club program stores the following data. Give the most appropriate data type for each: (a) the number of members, (b) the average age of the members, (c) a member’s grade letter, e.g. B, (d) whether a member has paid the annual fee, (e) the club’s postcode, e.g. KL 50480.",
        "marks": 5,
        "markScheme": [
          "(a) Integer",
          "(b) Real",
          "(c) Char",
          "(d) Boolean",
          "(e) String – it contains letters and a space, and no calculations are done with it"
        ]
      },
      {
        "sub": "8.2",
        "q": "The arrays Names[1:30] and Scores[1:30] hold the names and test scores of 30 students; Names[n] and Scores[n] belong to the same student. Write pseudocode that outputs the name of every student who achieved the highest score (there may be more than one), and then outputs how many students scored above the mean score.",
        "marks": 6,
        "markScheme": [
          "Loops through all 30 elements (e.g. FOR Index ← 1 TO 30)",
          "Highest initialised suitably (e.g. to Scores[1] or -1) and updated using >",
          "Running total of the scores, and mean calculated as Total / 30 after the loop",
          "A second loop, after the highest is known, outputs Names[Index] for EVERY score equal to the highest",
          "Counts the scores that are greater than the mean",
          "Outputs the count after the loop",
          "Uses the same index for Names and Scores"
        ],
        "model": "DECLARE Index : INTEGER\nDECLARE Highest : INTEGER\nDECLARE Total : INTEGER\nDECLARE AboveCount : INTEGER\nDECLARE Mean : REAL\nHighest ← Scores[1]\nTotal ← 0\nFOR Index ← 1 TO 30\n    Total ← Total + Scores[Index]\n    IF Scores[Index] > Highest\n      THEN\n        Highest ← Scores[Index]\n    ENDIF\nNEXT Index\nMean ← Total / 30\nAboveCount ← 0\nFOR Index ← 1 TO 30\n    IF Scores[Index] = Highest\n      THEN\n        OUTPUT Names[Index]\n    ENDIF\n    IF Scores[Index] > Mean\n      THEN\n        AboveCount ← AboveCount + 1\n    ENDIF\nNEXT Index\nOUTPUT \"Number above the mean: \", AboveCount"
      }
    ]
  },
  {
    "id": "9",
    "paper": 2,
    "emoji": "🗄️",
    "title": "Databases",
    "subtitle": "Tables, primary keys and SQL queries",
    "summary": "How data is organised in a single-table database using fields, records, data types and a primary key, and how to pull out exactly the data you need with SQL. Expect to identify keys and data types and to read and write SQL queries in Paper 2.",
    "subtopics": [
      {
        "id": "9.1",
        "title": "Single-table databases, fields, records and data types",
        "objectives": [
          "Define the terms database, table, record and field",
          "Identify the fields and records in a given single-table database",
          "Choose a suitable data type for each field: text/alphanumeric, character, Boolean, integer, real, date/time",
          "Explain why validation is used when data is entered into a database",
          "Suggest suitable validation checks for given fields"
        ],
        "notes": [
          {
            "h": "What is a database?",
            "body": "A **database** is a structured, persistent store of data, organised so that it can be searched, sorted and updated easily. For IGCSE you work with **single-table databases**, where all the data is held in one **table**.\n\nA table is made of **records** (rows) and **fields** (columns). Each record holds all the data about one item – here, one game. Each field holds one category of data, such as the price, for every record. The GAMES table below, which is used throughout this topic, has 7 fields and 8 records (the header row is not a record).",
            "table": {
              "head": [
                "GameID",
                "Title",
                "Genre",
                "Price",
                "Stock",
                "ReleaseDate",
                "Multiplayer"
              ],
              "rows": [
                [
                  "G001",
                  "Star Racer",
                  "Racing",
                  "29.99",
                  "12",
                  "15/03/2024",
                  "TRUE"
                ],
                [
                  "G002",
                  "Castle Quest",
                  "Adventure",
                  "19.99",
                  "0",
                  "02/11/2022",
                  "FALSE"
                ],
                [
                  "G003",
                  "Pixel Football",
                  "Sports",
                  "39.99",
                  "7",
                  "20/08/2025",
                  "TRUE"
                ],
                [
                  "G004",
                  "Ocean Explorer",
                  "Adventure",
                  "24.50",
                  "15",
                  "30/06/2023",
                  "FALSE"
                ],
                [
                  "G005",
                  "Turbo Kart",
                  "Racing",
                  "34.99",
                  "4",
                  "10/01/2025",
                  "TRUE"
                ],
                [
                  "G006",
                  "Puzzle Planet",
                  "Puzzle",
                  "9.99",
                  "25",
                  "05/09/2021",
                  "FALSE"
                ],
                [
                  "G007",
                  "Dragon Isle",
                  "Adventure",
                  "44.99",
                  "3",
                  "01/10/2025",
                  "TRUE"
                ],
                [
                  "G008",
                  "Court Kings",
                  "Sports",
                  "27.50",
                  "9",
                  "12/12/2024",
                  "TRUE"
                ]
              ]
            }
          },
          {
            "h": "Fields and records",
            "body": "A **field** is a single category of data and has a name (e.g. `Title`) and a data type. A **record** is a complete set of fields for one item, so every record in a table has the same fields. In the GAMES table, the record for G005 contains: Turbo Kart, Racing, 34.99, 4, 10/01/2025, TRUE.\n\nExam questions often ask you to \"state the number of fields\" or \"the number of records\". Count columns for fields and data rows for records – never count the row of field names. Field names should be meaningful and should not contain spaces, which also makes them easier to use in SQL."
          },
          {
            "h": "Data types for fields",
            "body": "Each field is given a data type when the table is designed. The data type decides what can be stored and what can be done with it – for example, you can add up an integer field but not a text field. Choose the most suitable type, and remember that \"numbers\" such as phone numbers or codes with leading zeros belong in a text field.",
            "table": {
              "head": [
                "Data type",
                "Used for",
                "Example in GAMES"
              ],
              "rows": [
                [
                  "Text / alphanumeric",
                  "Any mix of letters, digits and symbols",
                  "GameID, Title, Genre"
                ],
                [
                  "Character",
                  "Exactly one character",
                  "Not used in GAMES – e.g. an age rating such as 'E' or 'T'"
                ],
                [
                  "Boolean",
                  "One of two values: TRUE/FALSE (yes/no)",
                  "Multiplayer"
                ],
                [
                  "Integer",
                  "Whole numbers",
                  "Stock"
                ],
                [
                  "Real",
                  "Numbers with a decimal part",
                  "Price"
                ],
                [
                  "Date/time",
                  "A date and/or a time",
                  "ReleaseDate"
                ]
              ]
            }
          },
          {
            "h": "Validation in databases",
            "body": "When a database table is set up, **validation rules** can be attached to fields so that unreasonable data is rejected the moment someone tries to enter it. This keeps the data in the database sensible and makes searches more reliable.\n\nFor the GAMES table: `Stock` could have a **range check** (must be 0 or more) and a **type check** (integer). `GameID` could have a **format check** (the letter G followed by three digits) and a **length check** (exactly 4 characters). `Title` could have a **presence check** so a game cannot be saved without a name. `Price` could have a range check (greater than 0). The data type itself also acts as a type check: a date/time field will not accept \"next Tuesday\"."
          }
        ],
        "keyTerms": [
          [
            "Database",
            "A structured, persistent collection of data that can be searched, sorted and updated."
          ],
          [
            "Table",
            "The structure in a database that stores data in rows (records) and columns (fields)."
          ],
          [
            "Record",
            "A row in a table: all the data about one item."
          ],
          [
            "Field",
            "A column in a table: one category of data stored for every record."
          ],
          [
            "Single-table database",
            "A database in which all data is held in one table."
          ],
          [
            "Text / alphanumeric",
            "A field data type for any combination of letters, digits and symbols."
          ],
          [
            "Boolean field",
            "A field that can hold only one of two values, such as TRUE/FALSE or Yes/No."
          ],
          [
            "Date/time",
            "A field data type that stores dates and/or times."
          ],
          [
            "Validation rule",
            "A rule attached to a field that rejects data that is not reasonable or allowed."
          ]
        ],
        "worked": [
          {
            "q": "Using the GAMES table: (a) How many fields and how many records are there? (b) Give the most suitable data type for Price, Stock, ReleaseDate and Multiplayer, with a reason.",
            "steps": [
              "(a) Count the column headings: GameID, Title, Genre, Price, Stock, ReleaseDate, Multiplayer = 7 fields.",
              "Count the data rows (G001 to G008) = 8 records. The heading row is not a record.",
              "(b) Price has pence/cents, e.g. 29.99 → real.",
              "Stock is a whole number of copies → integer.",
              "ReleaseDate is a date → date/time.",
              "Multiplayer is either true or false → Boolean."
            ],
            "answer": "(a) 7 fields, 8 records. (b) Price – real; Stock – integer; ReleaseDate – date/time; Multiplayer – Boolean."
          },
          {
            "q": "Suggest a different validation check for each of these GAMES fields: GameID, Title, Stock.",
            "steps": [
              "GameID always has the pattern G + three digits, so a format check suits it (a length check of exactly 4 is also acceptable).",
              "Every game must have a title, so a presence check stops it being left empty.",
              "Stock cannot be negative, so a range check (Stock >= 0) suits it."
            ],
            "answer": "GameID – format check (G followed by 3 digits); Title – presence check; Stock – range check, 0 or more."
          }
        ],
        "mistakes": [
          "Calling a row a field or a column a record. Records are rows; fields are columns.",
          "Counting the header row as a record.",
          "Choosing integer for codes or phone numbers – use text/alphanumeric so leading zeros and letters are kept."
        ],
        "examTips": [
          "Use the data type names the question uses (e.g. \"text/alphanumeric\", \"real\") rather than programming names such as \"float\".",
          "When suggesting validation, name the check and say what it would reject for that field."
        ]
      },
      {
        "id": "9.2",
        "title": "Primary keys",
        "objectives": [
          "Define the term primary key",
          "Explain why a primary key must contain a unique value for every record",
          "Identify a suitable primary key in a given table",
          "Explain why fields such as names, prices or dates are unsuitable as primary keys"
        ],
        "notes": [
          {
            "h": "What is a primary key?",
            "body": "A **primary key** is a field whose value **uniquely identifies** each record in a table. No two records may have the same value in the primary key field, and the field cannot be left empty.\n\nIn the GAMES table the primary key is `GameID`. Even if two games had the same title, or a game was re-released with the same name, each would still have its own GameID, so the database can always tell them apart."
          },
          {
            "h": "Why must it be unique?",
            "body": "The database uses the primary key to find exactly one record. If two records shared the same key value, the database could not tell which one you meant when you wanted to look up, update or delete a record – you might change the price of the wrong game or delete the wrong customer.\n\nThink of a school with two students both called Sam Lee in the same year. Using the name to find a record is ambiguous, but each student has a unique student ID number, so that is what the school database uses as the primary key. Database software enforces this: it will refuse to save a new record whose primary key duplicates an existing one."
          },
          {
            "h": "Choosing a primary key",
            "body": "To pick a primary key, look for a field that will **always** be different for every record, both now and in the future. ID numbers or codes (`StudentID`, `GameID`, `OrderNumber`) are designed for exactly this.\n\nBe careful with fields that just happen to be unique in a small sample. In the GAMES table every title is currently different, but `Title` is still a poor choice because a different game could share a name in future. Fields such as `Genre` and `Multiplayer` already contain repeated values, a `Price`, `Stock` or `ReleaseDate` could easily repeat as more games are added, and names and dates of birth are very likely to repeat. If a table has no suitable field, a new ID field is added."
          }
        ],
        "keyTerms": [
          [
            "Primary key",
            "A field that contains a unique value for each record, used to identify that record."
          ],
          [
            "Unique",
            "Different for every record – no duplicates."
          ],
          [
            "Duplicate",
            "A value that appears in more than one record."
          ],
          [
            "ID field",
            "A field such as a code or number created specifically to identify each record."
          ]
        ],
        "worked": [
          {
            "q": "A sports club stores members in the table MEMBERS. Identify the most suitable primary key and explain why each of the other fields is not suitable.",
            "code": "Table: MEMBERS\nMemberID  FirstName  Surname  DateJoined  Fee\nM101      Sara       Khan     04/09/2024  15.00\nM102      Tom        Okafor   04/09/2024  15.00\nM103      Sara       Lopez    11/10/2024  10.00\nM104      Jin        Park     02/01/2025  10.00",
            "steps": [
              "Look for a field where every value is different and always will be: MemberID (M101 to M104) is a code issued to each member.",
              "FirstName: \"Sara\" appears twice – already duplicated.",
              "Surname: all different at the moment, but two members could easily share a surname in future.",
              "DateJoined: 04/09/2024 appears twice.",
              "Fee: 15.00 and 10.00 each appear twice."
            ],
            "answer": "MemberID is the primary key: it is unique for every member, so each record can be identified. FirstName, DateJoined and Fee already contain duplicates, and Surname could be duplicated when new members join."
          }
        ],
        "mistakes": [
          "Choosing a field only because its values are unique in the sample shown, such as a surname or a title.",
          "Saying the primary key is simply \"the first field\" – it is the field with unique values, wherever it appears."
        ],
        "examTips": [
          "For \"explain why X is the primary key\", say that its values are unique so each record can be identified – and, if asked, show why another field would fail by pointing to a duplicate in the table."
        ]
      },
      {
        "id": "9.3",
        "title": "SQL: SELECT, FROM, WHERE and ORDER BY",
        "objectives": [
          "Understand that SQL is used to write scripts that query a database",
          "Use SELECT and FROM to choose which fields to display from a table",
          "Use WHERE with comparison operators to choose which records are included",
          "Use ORDER BY with ASC or DESC to sort the results",
          "Predict the output of a given SQL script",
          "Write or complete an SQL script to meet a given requirement"
        ],
        "notes": [
          {
            "h": "SQL and the basic query",
            "body": "**SQL** (Structured Query Language) is the standard language for working with databases. A set of SQL statements is called an **SQL script**. For IGCSE you need to read and write **queries**, which pick out data from a table.\n\n`SELECT` lists the fields to display, separated by commas (`*` means all fields). `FROM` names the table. `WHERE` gives the condition a record must meet to be included. `ORDER BY` sorts the results. The clauses always appear in that order, and a query ends with a semicolon.",
            "code": "SELECT Field1, Field2\nFROM TableName\nWHERE condition\nORDER BY Field1 ASC;",
            "lang": "sql"
          },
          {
            "h": "Filtering records with WHERE",
            "body": "The WHERE clause uses the same comparison operators as pseudocode: `=`, `<>`, `<`, `<=`, `>`, `>=`. Text values go inside quotation marks, e.g. `Genre = 'Racing'`. Numbers do not, e.g. `Stock < 5`. Boolean fields are compared with TRUE or FALSE, e.g. `Multiplayer = TRUE`.\n\nThe query below displays every field (`*`) for each game that is out of stock. Only one record, Castle Quest, has a Stock of 0.",
            "code": "SELECT *\nFROM GAMES\nWHERE Stock = 0;",
            "lang": "sql",
            "table": {
              "head": [
                "GameID",
                "Title",
                "Genre",
                "Price",
                "Stock",
                "ReleaseDate",
                "Multiplayer"
              ],
              "rows": [
                [
                  "G002",
                  "Castle Quest",
                  "Adventure",
                  "19.99",
                  "0",
                  "02/11/2022",
                  "FALSE"
                ]
              ]
            }
          },
          {
            "h": "Sorting with ORDER BY",
            "body": "`ORDER BY` sorts the records in the results. `ASC` sorts in ascending order: A to Z for text, smallest to largest for numbers, earliest to latest for dates. `DESC` sorts in descending order: Z to A, largest to smallest. If neither is written, ascending is used. ORDER BY is always the last clause of the query.\n\nWithout ORDER BY, the results come out in the order the records are stored in the table."
          },
          {
            "h": "Reading a query step by step",
            "body": "To predict the output of a query, work through it in this order: (1) **FROM** – which table? (2) **WHERE** – go down the table and tick each record that meets the condition. (3) **ORDER BY** – put the ticked records in the right order. (4) **SELECT** – write out only the fields listed, in the order they are listed, with the field names as column headings.\n\nCheck each record carefully against the condition, paying special attention to `<` versus `<=` and to text that must match exactly."
          }
        ],
        "keyTerms": [
          [
            "SQL",
            "Structured Query Language – the standard language used to query and manage databases."
          ],
          [
            "SQL script",
            "A set of SQL statements to be carried out."
          ],
          [
            "Query",
            "A request to a database to retrieve the data that meets given criteria."
          ],
          [
            "SELECT",
            "The SQL clause that lists the fields to display."
          ],
          [
            "FROM",
            "The SQL clause that names the table to use."
          ],
          [
            "WHERE",
            "The SQL clause that gives the condition records must meet to be included."
          ],
          [
            "ORDER BY",
            "The SQL clause that sorts the results by a field, ascending (ASC) or descending (DESC)."
          ],
          [
            "Wildcard *",
            "Used after SELECT to mean \"all fields\"."
          ]
        ],
        "worked": [
          {
            "q": "Using the GAMES table, show the output of this query.",
            "code": "SELECT Title, Price\nFROM GAMES\nWHERE Genre = 'Adventure';",
            "steps": [
              "FROM GAMES: use the whole table.",
              "WHERE Genre = 'Adventure': tick G002 Castle Quest, G004 Ocean Explorer and G007 Dragon Isle.",
              "No ORDER BY, so keep the order they appear in the table.",
              "SELECT Title, Price: show only these two fields."
            ],
            "answer": "Three records: Castle Quest 19.99, Ocean Explorer 24.50, Dragon Isle 44.99.",
            "table": {
              "head": [
                "Title",
                "Price"
              ],
              "rows": [
                [
                  "Castle Quest",
                  "19.99"
                ],
                [
                  "Ocean Explorer",
                  "24.50"
                ],
                [
                  "Dragon Isle",
                  "44.99"
                ]
              ]
            }
          },
          {
            "q": "Using the GAMES table, show the output of this query.",
            "code": "SELECT Title, Stock\nFROM GAMES\nWHERE Stock < 5\nORDER BY Stock ASC;",
            "steps": [
              "WHERE Stock < 5: Castle Quest (0), Turbo Kart (4) and Dragon Isle (3) qualify. Star Racer has 12, Pixel Football 7, so they do not.",
              "ORDER BY Stock ASC: smallest first → 0, 3, 4.",
              "SELECT Title, Stock."
            ],
            "answer": "Castle Quest 0, Dragon Isle 3, Turbo Kart 4.",
            "table": {
              "head": [
                "Title",
                "Stock"
              ],
              "rows": [
                [
                  "Castle Quest",
                  "0"
                ],
                [
                  "Dragon Isle",
                  "3"
                ],
                [
                  "Turbo Kart",
                  "4"
                ]
              ]
            }
          },
          {
            "q": "Using the GAMES table, show the output of this query.",
            "code": "SELECT Title, Price\nFROM GAMES\nWHERE Price > 25\nORDER BY Price DESC;",
            "steps": [
              "WHERE Price > 25: Star Racer 29.99, Pixel Football 39.99, Turbo Kart 34.99, Dragon Isle 44.99 and Court Kings 27.50. (Castle Quest, Ocean Explorer and Puzzle Planet are cheaper than 25.)",
              "ORDER BY Price DESC: most expensive first → 44.99, 39.99, 34.99, 29.99, 27.50.",
              "SELECT Title, Price."
            ],
            "answer": "Dragon Isle 44.99, Pixel Football 39.99, Turbo Kart 34.99, Star Racer 29.99, Court Kings 27.50.",
            "table": {
              "head": [
                "Title",
                "Price"
              ],
              "rows": [
                [
                  "Dragon Isle",
                  "44.99"
                ],
                [
                  "Pixel Football",
                  "39.99"
                ],
                [
                  "Turbo Kart",
                  "34.99"
                ],
                [
                  "Star Racer",
                  "29.99"
                ],
                [
                  "Court Kings",
                  "27.50"
                ]
              ]
            }
          }
        ],
        "mistakes": [
          "Forgetting quotation marks round text values (Genre = Racing) or putting them round numbers.",
          "Writing the clauses in the wrong order – it is always SELECT, FROM, WHERE, ORDER BY.",
          "Including fields in the output that were not listed after SELECT, or listing them in a different order."
        ],
        "examTips": [
          "Spell field and table names exactly as they appear in the table, and separate field names with commas.",
          "When showing the output of a query, include the field names as column headings."
        ]
      },
      {
        "id": "9.4",
        "title": "SQL: AND, OR, SUM and COUNT",
        "objectives": [
          "Combine conditions in a WHERE clause using AND and OR",
          "Use brackets to control how AND and OR are combined",
          "Use SUM to total the values of a numeric field",
          "Use COUNT to count the number of records that meet a condition",
          "Predict the results of queries using AND, OR, SUM and COUNT",
          "Write SQL scripts to answer questions about the data in a table"
        ],
        "notes": [
          {
            "h": "AND and OR",
            "body": "**AND** includes a record only if **both** conditions are true. **OR** includes a record if **at least one** condition is true. AND usually returns fewer records; OR usually returns more.\n\nEach side of AND or OR must be a complete condition. `WHERE Genre = 'Racing' OR 'Sports'` is wrong; it must be `WHERE Genre = 'Racing' OR Genre = 'Sports'`. AND is also used to select a range of values: `WHERE Price >= 20 AND Price <= 30`.",
            "code": "SELECT GameID, Title\nFROM GAMES\nWHERE Genre = 'Racing' OR Genre = 'Sports'\nORDER BY Title ASC;",
            "lang": "sql",
            "table": {
              "head": [
                "GameID",
                "Title"
              ],
              "rows": [
                [
                  "G008",
                  "Court Kings"
                ],
                [
                  "G003",
                  "Pixel Football"
                ],
                [
                  "G001",
                  "Star Racer"
                ],
                [
                  "G005",
                  "Turbo Kart"
                ]
              ]
            }
          },
          {
            "h": "Mixing AND with OR: use brackets",
            "body": "In SQL, AND is worked out before OR, just as multiplication comes before addition in maths. This can change the results completely. Compare these two queries, which differ only by brackets.\n\nWith brackets: \"(Racing or Sports) and under 30\" gives Star Racer and Court Kings. Without brackets, SQL reads it as \"Racing, or (Sports and under 30)\", so Turbo Kart (Racing, 34.99) is included too. The table shows the result **without** brackets – always add brackets when you mix AND and OR.",
            "code": "SELECT Title, Genre, Price\nFROM GAMES\nWHERE (Genre = 'Racing' OR Genre = 'Sports') AND Price < 30;\n\n-- without brackets:\nSELECT Title, Genre, Price\nFROM GAMES\nWHERE Genre = 'Racing' OR Genre = 'Sports' AND Price < 30;",
            "lang": "sql",
            "table": {
              "head": [
                "Title",
                "Genre",
                "Price"
              ],
              "rows": [
                [
                  "Star Racer",
                  "Racing",
                  "29.99"
                ],
                [
                  "Turbo Kart",
                  "Racing",
                  "34.99"
                ],
                [
                  "Court Kings",
                  "Sports",
                  "27.50"
                ]
              ]
            }
          },
          {
            "h": "SUM",
            "body": "`SUM(Field)` adds up the values in a numeric field for all the records that meet the WHERE condition, and returns a **single value**. It is used after SELECT in place of a list of fields.\n\n`SELECT SUM(Stock) FROM GAMES;` adds the stock of every game: 12 + 0 + 7 + 15 + 4 + 25 + 3 + 9 = 75. Adding a WHERE clause limits which records are added: `SELECT SUM(Stock) FROM GAMES WHERE Genre = 'Adventure';` adds 0 + 15 + 3 = 18. SUM only makes sense for integer or real fields.",
            "code": "SELECT SUM(Stock)\nFROM GAMES\nWHERE Genre = 'Adventure';",
            "lang": "sql",
            "table": {
              "head": [
                "SUM(Stock)"
              ],
              "rows": [
                [
                  "18"
                ]
              ]
            }
          },
          {
            "h": "COUNT",
            "body": "`COUNT(*)` counts how many records meet the WHERE condition and returns a **single number**. It does not add anything up – it simply counts rows. (`COUNT(FieldName)` can also be used; it counts the records that have a value in that field.)\n\n`SELECT COUNT(*) FROM GAMES WHERE Genre = 'Adventure';` returns 3, because three records are Adventure games. Compare this with SUM: COUNT tells you **how many games**, while SUM(Stock) tells you **how many copies** in total.",
            "code": "SELECT COUNT(*)\nFROM GAMES\nWHERE Genre = 'Adventure';",
            "lang": "sql",
            "table": {
              "head": [
                "COUNT(*)"
              ],
              "rows": [
                [
                  "3"
                ]
              ]
            }
          }
        ],
        "keyTerms": [
          [
            "AND",
            "Includes a record only if both conditions are true."
          ],
          [
            "OR",
            "Includes a record if at least one of the conditions is true."
          ],
          [
            "SUM",
            "An SQL function that adds the values of a numeric field for the selected records."
          ],
          [
            "COUNT",
            "An SQL function that returns the number of records that meet the condition."
          ],
          [
            "Criteria",
            "The conditions in a WHERE clause that records must meet."
          ]
        ],
        "worked": [
          {
            "q": "Using the GAMES table, show the output of this query.",
            "code": "SELECT Title\nFROM GAMES\nWHERE Multiplayer = TRUE AND Price < 30;",
            "steps": [
              "Both conditions must be true. First list the multiplayer games: Star Racer (29.99), Pixel Football (39.99), Turbo Kart (34.99), Dragon Isle (44.99), Court Kings (27.50).",
              "Of these, only Star Racer (29.99) and Court Kings (27.50) cost less than 30.",
              "No ORDER BY, so they appear in table order: G001 then G008."
            ],
            "answer": "Star Racer, Court Kings.",
            "table": {
              "head": [
                "Title"
              ],
              "rows": [
                [
                  "Star Racer"
                ],
                [
                  "Court Kings"
                ]
              ]
            }
          },
          {
            "q": "Write SQL scripts to find (a) the total number of copies in stock of all games, and (b) how many games are in the Adventure genre.",
            "code": "SELECT SUM(Stock)\nFROM GAMES;\n\nSELECT COUNT(*)\nFROM GAMES\nWHERE Genre = 'Adventure';",
            "steps": [
              "(a) \"Total number of copies\" means adding up the Stock field → SUM(Stock), no WHERE needed.",
              "Result: 12 + 0 + 7 + 15 + 4 + 25 + 3 + 9 = 75.",
              "(b) \"How many games\" means counting records → COUNT(*), with WHERE Genre = 'Adventure'.",
              "Result: G002, G004 and G007 → 3."
            ],
            "answer": "(a) SELECT SUM(Stock) FROM GAMES; → 75. (b) SELECT COUNT(*) FROM GAMES WHERE Genre = 'Adventure'; → 3.",
            "table": {
              "head": [
                "Query",
                "Result"
              ],
              "rows": [
                [
                  "(a) SUM(Stock)",
                  "75"
                ],
                [
                  "(b) COUNT(*)",
                  "3"
                ]
              ]
            }
          }
        ],
        "mistakes": [
          "Writing WHERE Genre = 'Racing' OR 'Sports' – each condition needs the field name.",
          "Using SUM when the question asks \"how many records\" (that needs COUNT), or COUNT when it asks for a total of a field.",
          "Mixing AND and OR without brackets and getting extra records."
        ],
        "examTips": [
          "Look for key words: \"total\" or \"add up\" suggests SUM; \"how many\" suggests COUNT.",
          "To select values between two limits, use two complete conditions joined by AND, e.g. Price >= 20 AND Price <= 30."
        ]
      }
    ],
    "questions": [
      {
        "sub": "9.1",
        "q": "A sports club stores each member’s mobile number, such as 07700 900123. Which data type should the MobileNumber field have?",
        "options": [
          "Integer, because the value is made only of digits",
          "Text, so the leading zero and the space are kept",
          "Real, because the value is too large for an integer",
          "Character, because each digit is one character"
        ],
        "correct": 1,
        "hint": "Will a phone number ever be used in a calculation?",
        "why": "A phone number is never used in arithmetic, and a number field would drop the leading 0 and cannot hold the space, so Text is used. Being written with digits does not make it a number, and Character holds exactly one character, not a whole string."
      },
      {
        "sub": "9.1",
        "q": "A table has 6 fields and 40 records. A new field, Supplier, is added and then 5 records are deleted. How many data items (single field values) does the table now hold?",
        "options": [
          "210",
          "280",
          "252",
          "245"
        ],
        "correct": 3,
        "hint": "Data items = fields × records. Is the row of field names a record?",
        "why": "There are now 7 fields and 35 records, so 7 × 35 = 245. 210 forgets the new field, 280 ignores the deleted records, and 252 wrongly counts the heading row as a record."
      },
      {
        "sub": "9.1",
        "q": "GameID must be the letter G followed by exactly three digits, e.g. G007. A clerk types **G12A**. Which validation check would reject this entry?",
        "options": [
          "Format check",
          "Length check",
          "Presence check",
          "Type check"
        ],
        "correct": 0,
        "hint": "G12A has the right number of characters. What else is wrong with it?",
        "why": "Only a format check tests the pattern (G then three digits), and the final A breaks it. A length check accepts G12A because it has exactly 4 characters, and GameID is a text field, so a type check accepts it too."
      },
      {
        "sub": "9.1",
        "q": "A garden centre designs a PLANTS table. Which field has been given an unsuitable data type?",
        "code": "Field      Data type   Example value\nPlantID    Text        P017\nName       Text        Peace Lily\nHeightCm   Integer     42.5\nPotSize    Character   M\nIndoor     Boolean     TRUE",
        "options": [
          "PotSize – Character",
          "PlantID – Text",
          "HeightCm – Integer",
          "Indoor – Boolean"
        ],
        "correct": 2,
        "hint": "Check each example value against what its data type can hold.",
        "why": "Heights such as 42.5 have a decimal part, so HeightCm needs Real; Integer would lose the .5. PotSize is always a single letter, so Character suits it, and PlantID contains a letter, so it must be Text."
      },
      {
        "sub": "9.1",
        "q": "Stock has a validation rule: it must be an integer from 0 to 500. A worker means to type 15 but types 51. What happens?",
        "options": [
          "It is rejected, because 51 is not the real stock level",
          "It is accepted, because 51 obeys the validation rule",
          "It is rejected by a type check, as the digits are swapped",
          "It is accepted, but only because there is no presence check"
        ],
        "correct": 1,
        "hint": "Validation checks that data is reasonable, not that it is true.",
        "why": "51 is an integer from 0 to 500, so it passes the validation rule. Validation cannot know the real stock level or spot swapped digits; catching this slip needs verification, such as a visual check or double entry."
      },
      {
        "sub": "9.1",
        "q": "Which statement about the GAMES table is correct?",
        "code": "Table: GAMES\nGameID  Title           Genre      Price  Stock  ReleaseDate  Multiplayer\nG001    Star Racer      Racing     29.99  12     15/03/2024   TRUE\nG002    Castle Quest    Adventure  19.99  0      02/11/2022   FALSE\nG003    Pixel Football  Sports     39.99  7      20/08/2025   TRUE\nG004    Ocean Explorer  Adventure  24.50  15     30/06/2023   FALSE\nG005    Turbo Kart      Racing     34.99  4      10/01/2025   TRUE\nG006    Puzzle Planet   Puzzle     9.99   25     05/09/2021   FALSE\nG007    Dragon Isle     Adventure  44.99  3      01/10/2025   TRUE\nG008    Court Kings     Sports     27.50  9      12/12/2024   TRUE",
        "options": [
          "The Price field holds all of the data about a single game",
          "There are 9 records, as the row of field names is included",
          "Each game is a field, so the table has 8 fields altogether",
          "The record for G005 holds one value in each of the 7 fields"
        ],
        "correct": 3,
        "hint": "Records are rows; fields are columns.",
        "why": "A record is one row, holding a value for every field: G005 has 7 values, one per column. A field such as Price is one column for every game, and the row of field names is not a record, so there are 8 records and 7 fields."
      },
      {
        "sub": "9.2",
        "q": "Every value in each field below is currently different. Which field is the most suitable primary key, and why?",
        "code": "Table: MEMBERS\nMemberID  Surname  Email             Phone\nM101      Okafor   ada.o@mail.com    0161 496 0201\nM102      Tan      jtan@mail.com     0161 496 0778\nM103      Silva    rsilva@mail.com   0161 496 0310",
        "options": [
          "MemberID, as it is issued so that no two members share it",
          "Surname, as every surname in the table is currently unique",
          "Phone, as a primary key must be a number rather than text",
          "Email, as a primary key must contain letters and digits"
        ],
        "correct": 0,
        "hint": "The key must stay unique for every member who joins in future, not just these three.",
        "why": "MemberID is created specially so every member gets a different value, now and in future. Surnames only happen to be unique in this sample and will repeat as members join; a key does not have to be numeric (Phone is really text anyway) or contain letters."
      },
      {
        "sub": "9.2",
        "q": "The database refuses to save the new record shown under the table. What is the reason?",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title           Genre      Price  Stock  Multiplayer\nG001    Star Racer      Racing     29.99  12     TRUE\nG002    Castle Quest    Adventure  19.99  0      FALSE\nG003    Pixel Football  Sports     39.99  7      TRUE\nG004    Ocean Explorer  Adventure  24.50  15     FALSE\nG005    Turbo Kart      Racing     34.99  4      TRUE\nG006    Puzzle Planet   Puzzle     9.99   25     FALSE\nG007    Dragon Isle     Adventure  44.99  3      TRUE\nG008    Court Kings     Sports     27.50  9      TRUE\n\nNew record:\nG004    Star Racer      Racing     29.99  0      TRUE",
        "options": [
          "Its Title Star Racer is already used by game G001",
          "Its Stock value 0 is already held by Castle Quest",
          "Its GameID G004 is already used by Ocean Explorer",
          "Its Genre Racing is already used by two records"
        ],
        "correct": 2,
        "hint": "Only one field in the table is required to be unique.",
        "why": "GameID is the primary key, so a value that already exists (G004, Ocean Explorer) is rejected. Titles, stock levels and genres are allowed to repeat – a re-released Star Racer would save with a new GameID."
      },
      {
        "sub": "9.2",
        "q": "A car-hire firm records every hire in this table. Which field is the most suitable primary key?",
        "code": "Table: HIRES\nHireNumber  RegNumber  CustomerName  StartDate\nH0001       KX21 ABC   J Patel       03/06/2026\nH0002       LM70 XYZ   S Wong        03/06/2026\nH0003       KX21 ABC   A Mensah      10/06/2026",
        "options": [
          "RegNumber",
          "CustomerName",
          "StartDate",
          "HireNumber"
        ],
        "correct": 3,
        "hint": "Each record is one hire, not one car.",
        "why": "Each hire gets its own HireNumber, so it is unique for every record. RegNumber identifies a car, but the same car is hired many times (KX21 ABC appears twice), and customers and start dates can also repeat."
      },
      {
        "sub": "9.2",
        "q": "Which statement about primary keys is correct?",
        "options": [
          "A key must be numeric so that the records can be sorted",
          "A key may be text, such as G001, if every value is unique",
          "A field that is unique in today’s data is always a good key",
          "A key may be left blank until the record is fully complete"
        ],
        "correct": 1,
        "hint": "Think about GameID in the GAMES table.",
        "why": "A primary key can be text, like GameID, as long as every value is unique and present. A key can never be blank, and a field that is only unique by chance today (such as Title) may repeat in future."
      },
      {
        "sub": "9.3",
        "q": "Which query lists the Title and Price of every Racing game, most expensive first?",
        "options": [
          "SELECT Title, Price FROM GAMES ORDER BY Price DESC WHERE Genre = 'Racing';",
          "SELECT Title, Price FROM GAMES WHERE Genre = 'Racing' ORDER BY Price ASC;",
          "SELECT Title, Price FROM GAMES WHERE Genre = 'Racing' ORDER BY Price DESC;",
          "SELECT Title, Price FROM GAMES WHERE Genre = Racing ORDER BY Price DESC;"
        ],
        "correct": 2,
        "hint": "Check the clause order, the sort direction and how text values are written.",
        "why": "The clauses must be SELECT, FROM, WHERE, ORDER BY; text values go in quotes; and most expensive first is DESC. One option puts ORDER BY before WHERE, one sorts cheapest first, and one leaves out the quotes round Racing."
      },
      {
        "sub": "9.3",
        "q": "What is in the THIRD row of the result of this query?",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title           Genre      Price  Stock  Multiplayer\nG001    Star Racer      Racing     29.99  12     TRUE\nG002    Castle Quest    Adventure  19.99  0      FALSE\nG003    Pixel Football  Sports     39.99  7      TRUE\nG004    Ocean Explorer  Adventure  24.50  15     FALSE\nG005    Turbo Kart      Racing     34.99  4      TRUE\nG006    Puzzle Planet   Puzzle     9.99   25     FALSE\nG007    Dragon Isle     Adventure  44.99  3      TRUE\nG008    Court Kings     Sports     27.50  9      TRUE\n\nSELECT Title\nFROM GAMES\nWHERE Stock <= 7\nORDER BY Stock DESC;",
        "options": [
          "Dragon Isle",
          "Castle Quest",
          "Turbo Kart",
          "Pixel Football"
        ],
        "correct": 0,
        "hint": "Does <= 7 include the game with exactly 7 in stock?",
        "why": "Stock <= 7 picks Pixel Football (7), Turbo Kart (4), Dragon Isle (3) and Castle Quest (0); sorted largest first, Dragon Isle is third. Using < 7 would make Castle Quest third, and sorting ASC would make Turbo Kart third."
      },
      {
        "sub": "9.3",
        "q": "How many rows and columns does the result of this query have?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE\n\nSELECT FlightID, Destination, Price\nFROM FLIGHTS\nWHERE Seats < 150;",
        "options": [
          "4 rows and 3 columns",
          "3 rows and 3 columns",
          "3 rows and 6 columns",
          "4 rows and 6 columns"
        ],
        "correct": 1,
        "hint": "Rows come from WHERE; columns come from SELECT.",
        "why": "Only F04 (120), F06 (90) and F08 (140) have fewer than 150 seats, and SELECT lists 3 fields, so 3 rows and 3 columns. F02 has exactly 150 seats, so it would only be included with <=; the table’s other fields are not shown."
      },
      {
        "sub": "9.3",
        "q": "Which query produces exactly this output?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE\n\nOutput:\nDestination  Price\nOslo         145.00\nRome         120.00\nParis        110.00",
        "options": [
          "SELECT Destination, Price FROM FLIGHTS WHERE Price > 100 ORDER BY Destination DESC;",
          "SELECT Destination, Price FROM FLIGHTS WHERE Price > 100 ORDER BY Price;",
          "SELECT Destination, Price FROM FLIGHTS WHERE Price >= 99.99 ORDER BY Price DESC;",
          "SELECT Destination, Price FROM FLIGHTS WHERE Price > 100 ORDER BY Price DESC;"
        ],
        "correct": 3,
        "hint": "Check which records each query picks AND the order it puts them in.",
        "why": "Price > 100 picks Oslo, Rome and Paris, and Price DESC puts them in the order 145, 120, 110. Sorting by Destination DESC gives Rome, Paris, Oslo; plain ORDER BY Price sorts ascending; and >= 99.99 also includes Berlin."
      },
      {
        "sub": "9.3",
        "q": "This query should list games under 30, cheapest first, but it will not run. What is wrong?",
        "code": "SELECT Title\nFROM GAMES\nORDER BY Price ASC\nWHERE Price < 30;",
        "options": [
          "ORDER BY must be the last clause, after WHERE",
          "Price must be in the SELECT list to use it in WHERE",
          "ASC must be written in full as ASCENDING",
          "The number 30 must be written in quotes as '30'"
        ],
        "correct": 0,
        "hint": "Think about the order the clauses must appear in.",
        "why": "The clauses must appear as SELECT, FROM, WHERE, ORDER BY, so ORDER BY has to come last. A field can be used in WHERE or ORDER BY without being displayed, ASC is the correct keyword, and numbers are written without quotes."
      },
      {
        "sub": "9.3",
        "q": "What are the first and last rows of the result of this query?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE\n\nSELECT Destination\nFROM FLIGHTS\nWHERE Direct = TRUE\nORDER BY Destination DESC;",
        "options": [
          "First Berlin, last Rome",
          "First Paris, last Rome",
          "First Rome, last Berlin",
          "First Rome, last Lisbon"
        ],
        "correct": 2,
        "hint": "Keep only the direct flights, then sort Z to A.",
        "why": "The direct flights go to Paris, Madrid, Berlin, Oslo and Rome; sorted Z to A that is Rome, Paris, Oslo, Madrid, Berlin. Berlin first is ascending order, Paris first is the unsorted table order, and Lisbon is not a direct flight."
      },
      {
        "sub": "9.3",
        "q": "Which game is in the SECOND row of the result of this query?",
        "code": "Table: GAMES\nGameID  Title           Genre      Price  Stock  ReleaseDate  Multiplayer\nG001    Star Racer      Racing     29.99  12     15/03/2024   TRUE\nG002    Castle Quest    Adventure  19.99  0      02/11/2022   FALSE\nG003    Pixel Football  Sports     39.99  7      20/08/2025   TRUE\nG004    Ocean Explorer  Adventure  24.50  15     30/06/2023   FALSE\nG005    Turbo Kart      Racing     34.99  4      10/01/2025   TRUE\nG006    Puzzle Planet   Puzzle     9.99   25     05/09/2021   FALSE\nG007    Dragon Isle     Adventure  44.99  3      01/10/2025   TRUE\nG008    Court Kings     Sports     27.50  9      12/12/2024   TRUE\n\nSELECT Title\nFROM GAMES\nWHERE Multiplayer = TRUE\nORDER BY ReleaseDate DESC;",
        "options": [
          "Court Kings",
          "Pixel Football",
          "Dragon Isle",
          "Star Racer"
        ],
        "correct": 1,
        "hint": "Dates are dd/mm/yyyy. DESC on a date means latest first.",
        "why": "The multiplayer games from latest to earliest are Dragon Isle (01/10/2025), Pixel Football (20/08/2025), Turbo Kart, Court Kings and Star Racer, so Pixel Football is second. Court Kings would be second with ASC, and Dragon Isle is the first row."
      },
      {
        "sub": "9.4",
        "q": "What does this query return?",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title           Genre      Price  Stock  Multiplayer\nG001    Star Racer      Racing     29.99  12     TRUE\nG002    Castle Quest    Adventure  19.99  0      FALSE\nG003    Pixel Football  Sports     39.99  7      TRUE\nG004    Ocean Explorer  Adventure  24.50  15     FALSE\nG005    Turbo Kart      Racing     34.99  4      TRUE\nG006    Puzzle Planet   Puzzle     9.99   25     FALSE\nG007    Dragon Isle     Adventure  44.99  3      TRUE\nG008    Court Kings     Sports     27.50  9      TRUE\n\nSELECT COUNT(*)\nFROM GAMES\nWHERE Genre = 'Adventure' OR Genre = 'Sports' AND Stock > 8;",
        "options": [
          "4",
          "2",
          "5",
          "3"
        ],
        "correct": 0,
        "hint": "With no brackets, which is worked out first: AND or OR?",
        "why": "AND is done before OR, so this means \"Adventure, or (Sports and Stock > 8)\": the 3 Adventure games plus Court Kings = 4. 2 is the answer with brackets round the OR, and 5 ignores the stock condition."
      },
      {
        "sub": "9.4",
        "q": "What does this query return?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE\n\nSELECT SUM(Price)\nFROM FLIGHTS\nWHERE Price >= 89.50 AND Price < 120;",
        "options": [
          "514.49",
          "304.99",
          "394.49",
          "4"
        ],
        "correct": 2,
        "hint": "Check the boundary values 89.50 and 120.00 carefully.",
        "why": "The prices included are 89.50, 99.99, 110.00 and 95.00, which total 394.49. 514.49 wrongly includes 120.00 (that needs <=), 304.99 leaves out 89.50 (that would be >), and 4 is what COUNT(*) would return."
      },
      {
        "sub": "9.4",
        "q": "A manager wants the total number of seats on all SkyJet flights. Which query gives this?",
        "options": [
          "SELECT COUNT(Seats) FROM FLIGHTS WHERE Airline = 'SkyJet';",
          "SELECT SUM(Seats) FROM FLIGHTS WHERE Airline = SkyJet;",
          "SELECT SUM(Seats) FROM FLIGHTS WHERE Seats = 'SkyJet';",
          "SELECT SUM(Seats) FROM FLIGHTS WHERE Airline = 'SkyJet';"
        ],
        "correct": 3,
        "hint": "Do you want to add up values or count records?",
        "why": "SUM(Seats) adds the seats of the matching records: 180 + 200 + 180 = 560. COUNT(Seats) returns 3, the number of SkyJet flights; SkyJet needs quotes because it is text; and the condition must test the Airline field, not Seats."
      },
      {
        "sub": "9.4",
        "q": "Which WHERE clause selects only the Adventure games priced from 20 to 45 inclusive?",
        "options": [
          "WHERE Genre = 'Adventure' AND (Price >= 20 OR Price <= 45)",
          "WHERE Genre = 'Adventure' AND Price >= 20 AND Price <= 45",
          "WHERE Genre = 'Adventure' OR Price >= 20 AND Price <= 45",
          "WHERE Genre = 'Adventure' AND Price >= 20 AND <= 45"
        ],
        "correct": 1,
        "hint": "All three conditions must be true, and each one must be complete.",
        "why": "All three conditions must hold, so they are joined with AND, and each needs its own field name. Price >= 20 OR Price <= 45 is true for every price, so Castle Quest (19.99) would slip in; the OR version also adds non-Adventure games; and \"AND <= 45\" is not a complete condition."
      },
      {
        "sub": "9.4",
        "q": "What does this query return?",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title           Genre      Price  Stock  Multiplayer\nG001    Star Racer      Racing     29.99  12     TRUE\nG002    Castle Quest    Adventure  19.99  0      FALSE\nG003    Pixel Football  Sports     39.99  7      TRUE\nG004    Ocean Explorer  Adventure  24.50  15     FALSE\nG005    Turbo Kart      Racing     34.99  4      TRUE\nG006    Puzzle Planet   Puzzle     9.99   25     FALSE\nG007    Dragon Isle     Adventure  44.99  3      TRUE\nG008    Court Kings     Sports     27.50  9      TRUE\n\nSELECT COUNT(*)\nFROM GAMES\nWHERE Multiplayer = FALSE OR Stock < 5;",
        "options": [
          "6",
          "1",
          "3",
          "5"
        ],
        "correct": 3,
        "hint": "A record that meets both conditions is still only one record.",
        "why": "Multiplayer = FALSE gives G002, G004 and G006; Stock < 5 gives G002, G005 and G007. Counting G002 once gives 5. 6 counts G002 twice, and 1 is the answer with AND."
      },
      {
        "sub": "9.4",
        "q": "What does this query return?",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title           Genre      Price  Stock  Multiplayer\nG001    Star Racer      Racing     29.99  12     TRUE\nG002    Castle Quest    Adventure  19.99  0      FALSE\nG003    Pixel Football  Sports     39.99  7      TRUE\nG004    Ocean Explorer  Adventure  24.50  15     FALSE\nG005    Turbo Kart      Racing     34.99  4      TRUE\nG006    Puzzle Planet   Puzzle     9.99   25     FALSE\nG007    Dragon Isle     Adventure  44.99  3      TRUE\nG008    Court Kings     Sports     27.50  9      TRUE\n\nSELECT SUM(Stock)\nFROM GAMES\nWHERE Genre <> 'Adventure' AND Price < 35;",
        "options": [
          "57",
          "15",
          "50",
          "4"
        ],
        "correct": 2,
        "hint": "<> means \"not equal to\". Then check each price.",
        "why": "The non-Adventure games under 35 are Star Racer (12), Turbo Kart (4), Puzzle Planet (25) and Court Kings (9): 12 + 4 + 25 + 9 = 50. 57 forgets the price condition (adding Pixel Football’s 7), 15 reads <> as =, and 4 is the COUNT."
      }
    ],
    "written": [
      {
        "sub": "9.3",
        "q": "Using the GAMES table, write an SQL query to display the GameID and Title of every game that has fewer than 10 copies in stock, in alphabetical order of title.",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title            Genre       Price   Stock   Multiplayer\nG001    Star Racer       Racing      29.99   12      TRUE\nG002    Castle Quest     Adventure   19.99   0       FALSE\nG003    Pixel Football   Sports      39.99   7       TRUE\nG004    Ocean Explorer   Adventure   24.50   15      FALSE\nG005    Turbo Kart       Racing      34.99   4       TRUE\nG006    Puzzle Planet    Puzzle      9.99    25      FALSE\nG007    Dragon Isle      Adventure   44.99   3       TRUE\nG008    Court Kings      Sports      27.50   9       TRUE",
        "marks": 4,
        "markScheme": [
          "SELECT GameID, Title",
          "FROM GAMES",
          "WHERE Stock < 10",
          "ORDER BY Title ASC (ASC optional)"
        ],
        "model": "SELECT GameID, Title\nFROM GAMES\nWHERE Stock < 10\nORDER BY Title ASC;\n\n-- Result:\nG002  Castle Quest\nG008  Court Kings\nG007  Dragon Isle\nG003  Pixel Football\nG005  Turbo Kart"
      },
      {
        "sub": "9.4",
        "q": "Using the GAMES table, write an SQL query to find the total number of copies in stock of Racing games, and state the value it returns.",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title            Genre       Price   Stock   Multiplayer\nG001    Star Racer       Racing      29.99   12      TRUE\nG002    Castle Quest     Adventure   19.99   0       FALSE\nG003    Pixel Football   Sports      39.99   7       TRUE\nG004    Ocean Explorer   Adventure   24.50   15      FALSE\nG005    Turbo Kart       Racing      34.99   4       TRUE\nG006    Puzzle Planet    Puzzle      9.99    25      FALSE\nG007    Dragon Isle      Adventure   44.99   3       TRUE\nG008    Court Kings      Sports      27.50   9       TRUE",
        "marks": 4,
        "markScheme": [
          "SELECT SUM(Stock)",
          "FROM GAMES",
          "WHERE Genre = 'Racing'",
          "Value returned is 16 (12 + 4)"
        ],
        "model": "SELECT SUM(Stock)\nFROM GAMES\nWHERE Genre = 'Racing';\n\n-- returns 16"
      },
      {
        "sub": "9.2",
        "q": "State which field in the GAMES table is the primary key and explain why the Title field would not be a suitable primary key.",
        "marks": 3,
        "markScheme": [
          "GameID is the primary key",
          "GameID has a unique value for every record / identifies each record",
          "Title is not suitable because two different games could have the same title (values might be duplicated in future)"
        ]
      },
      {
        "sub": "9.1",
        "q": "A library database has the fields BookID, Title, Author, Pages, Price, DateAdded and OnLoan. Give the most suitable data type for Pages, Price, DateAdded and OnLoan.",
        "marks": 4,
        "markScheme": [
          "Pages – integer",
          "Price – real",
          "DateAdded – date/time",
          "OnLoan – Boolean"
        ]
      },
      {
        "sub": "9.4",
        "q": "Show the output of this SQL query when it is run on the GAMES table.",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title            Genre       Price   Stock   Multiplayer\nG001    Star Racer       Racing      29.99   12      TRUE\nG002    Castle Quest     Adventure   19.99   0       FALSE\nG003    Pixel Football   Sports      39.99   7       TRUE\nG004    Ocean Explorer   Adventure   24.50   15      FALSE\nG005    Turbo Kart       Racing      34.99   4       TRUE\nG006    Puzzle Planet    Puzzle      9.99    25      FALSE\nG007    Dragon Isle      Adventure   44.99   3       TRUE\nG008    Court Kings      Sports      27.50   9       TRUE\n\nSELECT Title, Stock\nFROM GAMES\nWHERE Genre = 'Adventure' OR Genre = 'Puzzle'\nORDER BY Stock DESC;",
        "marks": 3,
        "markScheme": [
          "Four correct titles only: Puzzle Planet, Ocean Explorer, Dragon Isle, Castle Quest",
          "Correct Stock values shown with titles: 25, 15, 3, 0",
          "Records in descending order of Stock",
          "Field headings Title and Stock, with no other fields shown"
        ],
        "model": "Title           Stock\nPuzzle Planet   25\nOcean Explorer  15\nDragon Isle     3\nCastle Quest    0"
      },
      {
        "sub": "9.1",
        "q": "Describe two validation checks that could be used when data is entered into the GAMES table. Name the field each check would be used on.",
        "marks": 4,
        "markScheme": [
          "Range check …",
          "… on Stock / Price, e.g. Stock must be 0 or more",
          "Format check …",
          "… on GameID, e.g. letter G followed by three digits",
          "Presence check on Title – the field cannot be left blank",
          "Length check on GameID – exactly 4 characters",
          "Type check on Stock – must be an integer"
        ]
      },
      {
        "sub": "9.2",
        "q": "A sports centre stores court bookings in a table with the fields MemberName, CourtNumber, BookingDate and StartTime. Explain why none of these fields would be suitable as the primary key, and suggest a suitable primary key.",
        "marks": 3,
        "markScheme": [
          "A member can make many bookings, so MemberName values repeat",
          "Each court is booked many times, and many bookings share a date or start time, so these fields repeat too",
          "A primary key must have a unique value for every record",
          "Add a new field, e.g. BookingID, with a unique value for each booking"
        ]
      },
      {
        "sub": "9.3",
        "q": "Using the FLIGHTS table, write an SQL query to display the Destination and Price of every direct flight, with the most expensive first. State the first row of the output.",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE",
        "marks": 5,
        "markScheme": [
          "SELECT Destination, Price",
          "FROM FLIGHTS",
          "WHERE Direct = TRUE",
          "ORDER BY Price DESC",
          "First row: Oslo 145.00"
        ],
        "model": "SELECT Destination, Price\nFROM FLIGHTS\nWHERE Direct = TRUE\nORDER BY Price DESC;\n\nFirst row: Oslo  145.00"
      }
    ]
  },
  {
    "id": "10",
    "paper": 2,
    "emoji": "💡",
    "title": "Boolean logic",
    "subtitle": "Logic gates, expressions, circuits and truth tables",
    "summary": "The six logic gates and how they combine into circuits. You need to move confidently between a problem statement, a logic expression, a circuit and a truth table, because exam questions ask you to go from any one of these to another.",
    "subtopics": [
      {
        "id": "10.1",
        "title": "Logic gates: NOT, AND and OR",
        "objectives": [
          "Understand that logic circuits work with two states: 1 (TRUE, on) and 0 (FALSE, off)",
          "Recognise and describe the standard symbols for NOT, AND and OR gates",
          "State the function of NOT, AND and OR gates in words",
          "Complete the truth table for NOT, AND and OR gates",
          "Work out how many rows a truth table needs and list the input combinations in order"
        ],
        "notes": [
          {
            "h": "Logic gates and truth tables",
            "body": "Inside a computer, data is processed by billions of tiny electronic switches. **Logic gates** are built from them: each gate takes one or two binary inputs (1 = on/TRUE, 0 = off/FALSE) and produces a single binary output according to a fixed rule. Gates are joined together to make **logic circuits**.\n\nA **truth table** shows the output for every possible combination of inputs. Each input can be 0 or 1, so the number of rows doubles with every extra input: 1 input needs 2 rows, 2 inputs need 4 rows and 3 inputs need 8 rows. List the input combinations by counting up in binary (00, 01, 10, 11) so that none is missed or repeated.",
            "table": {
              "head": [
                "Number of inputs",
                "Rows in truth table",
                "Input combinations"
              ],
              "rows": [
                [
                  "1",
                  "2",
                  "0, 1"
                ],
                [
                  "2",
                  "4",
                  "00, 01, 10, 11"
                ],
                [
                  "3",
                  "8",
                  "000, 001, 010, 011, 100, 101, 110, 111"
                ]
              ]
            }
          },
          {
            "h": "NOT gate",
            "body": "The **NOT** gate has **one input** and its output is the **opposite** of the input: 1 becomes 0, and 0 becomes 1. It is sometimes called an inverter.\n\n**Symbol:** a triangle pointing towards the output, with a small circle (a \"bubble\") on its tip. The bubble is the part that means \"invert\" – you will see it again on the NAND and NOR symbols.\n\n**Expression:** `X = NOT A`",
            "table": {
              "head": [
                "A",
                "X"
              ],
              "rows": [
                [
                  "0",
                  "1"
                ],
                [
                  "1",
                  "0"
                ]
              ]
            }
          },
          {
            "h": "AND gate",
            "body": "The **AND** gate has two inputs. Its output is 1 **only when both inputs are 1**. If either input is 0, the output is 0. Think of two switches wired one after the other: the lamp only lights if switch A and switch B are both on.\n\n**Symbol:** a \"D\" shape – a flat straight back on the input side and a semicircular front on the output side.\n\n**Expression:** `X = A AND B`",
            "table": {
              "head": [
                "A",
                "B",
                "X"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "0"
                ],
                [
                  "1",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "1",
                  "1"
                ]
              ]
            }
          },
          {
            "h": "OR gate",
            "body": "The **OR** gate has two inputs. Its output is 1 when **at least one input is 1** – A, or B, or both. The output is 0 only when both inputs are 0. Think of two switches side by side: turning on either one lights the lamp.\n\n**Symbol:** a curved, pointed shape like a shield or arrowhead – a concave curved back on the input side, with the two sides curving in to a point at the output.\n\n**Expression:** `X = A OR B`",
            "table": {
              "head": [
                "A",
                "B",
                "X"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "1"
                ]
              ]
            }
          }
        ],
        "keyTerms": [
          [
            "Logic gate",
            "An electronic component that applies a logical rule to one or two binary inputs to give one binary output."
          ],
          [
            "Logic circuit",
            "A combination of logic gates connected together to carry out a task."
          ],
          [
            "Truth table",
            "A table showing the output of a gate or circuit for every possible combination of inputs."
          ],
          [
            "NOT gate",
            "A one-input gate whose output is the opposite of its input."
          ],
          [
            "AND gate",
            "A gate whose output is 1 only when both inputs are 1."
          ],
          [
            "OR gate",
            "A gate whose output is 1 when at least one input is 1."
          ],
          [
            "Binary input",
            "An input that can only be 1 (on/TRUE) or 0 (off/FALSE)."
          ]
        ],
        "worked": [
          {
            "q": "A drinks machine releases a drink (X = 1) only when a coin has been inserted (A = 1) and a drink button has been pressed (B = 1). Which gate is needed? Complete its truth table.",
            "steps": [
              "Both conditions must be true at the same time, so the gate is AND.",
              "Two inputs means 4 rows: 00, 01, 10, 11.",
              "Row 00: no coin, no button → no drink (0). Row 01: button but no coin → 0. Row 10: coin but no button → 0.",
              "Row 11: coin and button → drink released (1)."
            ],
            "answer": "An AND gate: X = A AND B. Output column 0, 0, 0, 1.",
            "table": {
              "head": [
                "A",
                "B",
                "X"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "0"
                ],
                [
                  "1",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "1",
                  "1"
                ]
              ]
            }
          },
          {
            "q": "A security light comes on (X = 1) if a motion sensor detects movement (A = 1) or a manual switch is on (B = 1). Write the logic expression and the output column of the truth table.",
            "steps": [
              "Either input on its own is enough to switch the light on, and it is also on if both are 1, so this is OR.",
              "Row 00 → 0. Row 01 → 1. Row 10 → 1. Row 11 → 1."
            ],
            "answer": "X = A OR B; outputs 0, 1, 1, 1."
          }
        ],
        "mistakes": [
          "Giving a NOT gate two inputs – NOT always has exactly one.",
          "Thinking OR gives 0 when both inputs are 1. Ordinary OR gives 1 when both are 1; the gate that gives 0 then is XOR.",
          "Listing truth table rows in a random order, which makes it easy to miss or repeat a combination."
        ],
        "examTips": [
          "Always count up in binary down the input columns: this guarantees every combination appears exactly once.",
          "When you draw gates, make the shapes clearly different: flat back for AND, curved back for OR, and add the bubble for NOT."
        ]
      },
      {
        "id": "10.2",
        "title": "Logic gates: NAND, NOR and XOR",
        "objectives": [
          "Recognise and describe the standard symbols for NAND, NOR and XOR gates",
          "State the function of NAND, NOR and XOR gates in words",
          "Complete truth tables for NAND, NOR and XOR",
          "Explain how NAND and NOR relate to AND and OR followed by NOT",
          "Compare the outputs of all six gates for the same inputs"
        ],
        "notes": [
          {
            "h": "NAND gate",
            "body": "**NAND** means NOT AND. It gives exactly the opposite output to an AND gate: the output is 0 **only when both inputs are 1**; for every other combination it is 1. It behaves exactly like an AND gate followed by a NOT gate.\n\n**Symbol:** the AND \"D\" shape with a small bubble on the output.\n\n**Expression:** `X = A NAND B`, which has the same truth table as `X = NOT (A AND B)`.",
            "table": {
              "head": [
                "A",
                "B",
                "X"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "1"
                ],
                [
                  "0",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "0"
                ]
              ]
            }
          },
          {
            "h": "NOR gate",
            "body": "**NOR** means NOT OR. It gives the opposite output to an OR gate: the output is 1 **only when both inputs are 0** – \"neither A nor B\". If either input is 1, the output is 0. It behaves like an OR gate followed by a NOT gate.\n\n**Symbol:** the OR shield shape with a small bubble on the output.\n\n**Expression:** `X = A NOR B`, which has the same truth table as `X = NOT (A OR B)`.",
            "table": {
              "head": [
                "A",
                "B",
                "X"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "1"
                ],
                [
                  "0",
                  "1",
                  "0"
                ],
                [
                  "1",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "1",
                  "0"
                ]
              ]
            }
          },
          {
            "h": "XOR gate",
            "body": "**XOR** means exclusive OR. Its output is 1 when **exactly one** input is 1 – in other words, when the inputs are **different**. When both inputs are the same (both 0 or both 1) the output is 0. The difference from OR is only the last row: OR gives 1 for inputs 1, 1 but XOR gives 0.\n\n**Symbol:** the OR shape with an extra curved line drawn just behind (on the input side of) its curved back.\n\n**Expression:** `X = A XOR B`",
            "table": {
              "head": [
                "A",
                "B",
                "X"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "0"
                ]
              ]
            }
          },
          {
            "h": "All six gates compared",
            "body": "This table puts the two-input gates side by side. Notice that each NAND value is the opposite of the AND value next to it, and each NOR value is the opposite of the OR value. A quick way to remember the outputs in order 00, 01, 10, 11:\n\n**AND** 0001, **OR** 0111, **NAND** 1110, **NOR** 1000, **XOR** 0110. NOT simply flips a single input.",
            "table": {
              "head": [
                "A",
                "B",
                "A AND B",
                "A OR B",
                "A NAND B",
                "A NOR B",
                "A XOR B"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0",
                  "0",
                  "1",
                  "1",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "0",
                  "1",
                  "1",
                  "0",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "0",
                  "1",
                  "1",
                  "0",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "1",
                  "1",
                  "0",
                  "0",
                  "0"
                ]
              ]
            }
          }
        ],
        "keyTerms": [
          [
            "NAND gate",
            "A gate whose output is 0 only when both inputs are 1; the opposite of AND."
          ],
          [
            "NOR gate",
            "A gate whose output is 1 only when both inputs are 0; the opposite of OR."
          ],
          [
            "XOR gate",
            "Exclusive OR: a gate whose output is 1 when the two inputs are different."
          ],
          [
            "Inverting bubble",
            "The small circle on a gate symbol's output that shows the output is inverted (NOT, NAND, NOR)."
          ]
        ],
        "worked": [
          {
            "q": "A staircase light can be switched by a switch at the bottom (A) and one at the top (B). Flipping either switch changes the state of the light. The light is off when both switches are in the same position. Which gate models this? Give its truth table.",
            "steps": [
              "The light is on (1) when the switches are in different positions, and off (0) when they are the same.",
              "\"On when the inputs are different\" is the definition of XOR.",
              "Rows: 00 → 0 (same), 01 → 1 (different), 10 → 1 (different), 11 → 0 (same)."
            ],
            "answer": "XOR: X = A XOR B, output column 0, 1, 1, 0.",
            "table": {
              "head": [
                "A",
                "B",
                "X"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "0"
                ]
              ]
            }
          },
          {
            "q": "For inputs A = 1 and B = 0, give the output of each of the gates AND, OR, NAND, NOR and XOR.",
            "steps": [
              "AND: both must be 1 – they are not, so 0.",
              "OR: at least one is 1 – yes, so 1.",
              "NAND: opposite of AND, so 1.",
              "NOR: opposite of OR, so 0.",
              "XOR: the inputs are different, so 1."
            ],
            "answer": "AND 0, OR 1, NAND 1, NOR 0, XOR 1."
          }
        ],
        "mistakes": [
          "Mixing up NAND and NOR. NAND is the opposite of AND (only 1,1 gives 0); NOR is the opposite of OR (only 0,0 gives 1).",
          "Forgetting the bubble when drawing NAND or NOR – without it the gate is just AND or OR.",
          "Drawing XOR without the extra curved line, which makes it an ordinary OR gate."
        ],
        "examTips": [
          "If you forget a NAND or NOR truth table, write the AND or OR column first and then flip every value.",
          "Learn the five output patterns (0001, 0111, 1110, 1000, 0110) – they let you check any row in seconds."
        ]
      },
      {
        "id": "10.3",
        "title": "Logic expressions and logic circuits",
        "objectives": [
          "Write logic expressions in the standard form, e.g. X = (A AND B) OR (NOT C)",
          "Use brackets to show which gates are evaluated first",
          "Draw a logic circuit from a given logic expression",
          "Write a logic expression from a given logic circuit",
          "Understand that IGCSE circuits use gates with no more than two inputs (NOT has one) and have up to three inputs"
        ],
        "notes": [
          {
            "h": "Writing logic expressions",
            "body": "A **logic expression** describes a circuit in words and symbols. In IGCSE the output is named on the left, gate names are written in capitals, and **brackets** show which part is worked out first. For example `X = (A AND B) OR (NOT C)` means: work out A AND B, work out NOT C, then OR the two results together.\n\nEach bracket usually matches one gate in the circuit, and every gate other than NOT takes exactly two inputs. So `(A AND B) OR (NOT C)` needs three gates: AND, NOT and OR. Circuits in IGCSE questions have at most three inputs (A, B, C) and one output. Brackets matter: `NOT (A AND B)` is not the same as `(NOT A) AND B`."
          },
          {
            "h": "Drawing a circuit from an expression",
            "body": "Work **from the inside out**. Draw the inputs on the left and the output on the right. Draw a gate for each innermost bracket first, connecting it to its inputs. Then draw the next gate, taking the outputs of the earlier gates as its inputs, and so on until the last gate produces X. If an input is used by two gates, split its line and mark the split with a dot.\n\nListing the gates before drawing helps. For `X = (A AND B) OR (NOT C)`:",
            "code": "Gate 1:  AND   inputs A and B           output P\nGate 2:  NOT   input C                  output Q\nGate 3:  OR    inputs P and Q           output X\n\nA ──┐\n    AND ── P ──┐\nB ──┘          OR ── X\nC ── NOT ── Q ─┘",
            "lang": "text"
          },
          {
            "h": "Writing an expression from a circuit",
            "body": "To go the other way, label the output of every gate (P, Q, R …) and write an expression for each, starting with the gates nearest the inputs. Then substitute the expressions into the final gate.\n\nFor example: A and B go into a NOR gate (P = A NOR B); B and C go into an XOR gate (Q = B XOR C); P and Q go into an AND gate giving X. Substituting gives `X = (A NOR B) AND (B XOR C)`. Check that the number of gate names in your expression equals the number of gates in the circuit."
          }
        ],
        "keyTerms": [
          [
            "Logic expression",
            "A statement using gate names and brackets to describe how the output of a circuit depends on its inputs."
          ],
          [
            "Brackets",
            "Used in a logic expression to show which operation is carried out first."
          ],
          [
            "Intermediate output",
            "The output of a gate inside a circuit that becomes the input to another gate (often labelled P, Q, R)."
          ],
          [
            "Junction (dot)",
            "A dot drawn where one input line splits to feed more than one gate."
          ]
        ],
        "worked": [
          {
            "q": "Draw the logic circuit for X = (A NAND B) OR (B AND C).",
            "steps": [
              "There are three gate names (NAND, AND, OR), so three gates are needed.",
              "Innermost brackets first: a NAND gate with inputs A and B; call its output P.",
              "An AND gate with inputs B and C; call its output Q. B is used twice, so its line splits (mark the split with a dot) to feed both gates.",
              "Finally an OR gate with inputs P and Q, giving output X.",
              "Check the symbols: NAND = D shape with a bubble; AND = D shape; OR = shield shape."
            ],
            "answer": "Inputs A, B → NAND gate (P); inputs B, C → AND gate (Q); P and Q → OR gate → X."
          },
          {
            "q": "A circuit is described as follows: A goes into a NOT gate (output P). P and B go into an OR gate (output Q). Q and C go into an XOR gate whose output is X. Write the logic expression.",
            "steps": [
              "Label the gate outputs: P = NOT A.",
              "Q = P OR B = (NOT A) OR B.",
              "X = Q XOR C. Substitute Q, keeping brackets round it."
            ],
            "answer": "X = ((NOT A) OR B) XOR C"
          }
        ],
        "mistakes": [
          "Leaving out brackets, so the expression could be read in more than one way.",
          "Drawing a single gate with three inputs – in IGCSE each gate (except NOT) has exactly two inputs, so A AND B AND C needs two AND gates.",
          "Drawing the NOT gate on the wrong line, e.g. on the output instead of on input C."
        ],
        "examTips": [
          "Count the gate names in the expression: that is exactly how many gate symbols your circuit should have.",
          "Label intermediate outputs on your diagram; it makes building the truth table afterwards much easier."
        ]
      },
      {
        "id": "10.4",
        "title": "Truth tables from circuits and expressions",
        "objectives": [
          "Set out a truth table for up to three inputs with all 8 combinations in order",
          "Use working columns for intermediate outputs",
          "Complete a truth table from a logic expression",
          "Complete a truth table from a logic circuit",
          "Check a completed truth table for errors"
        ],
        "notes": [
          {
            "h": "Setting out the inputs",
            "body": "With three inputs there are 2 × 2 × 2 = 8 combinations. Write them in binary counting order from 000 to 111. A quick pattern: column A is four 0s then four 1s; column B is 0, 0, 1, 1, 0, 0, 1, 1; column C alternates 0, 1, 0, 1, 0, 1, 0, 1. Using this standard order every time means you never miss a row and examiners can follow your table.",
            "table": {
              "head": [
                "A",
                "B",
                "C"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0"
                ],
                [
                  "0",
                  "0",
                  "1"
                ],
                [
                  "0",
                  "1",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "0",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "0"
                ],
                [
                  "1",
                  "1",
                  "1"
                ]
              ]
            }
          },
          {
            "h": "Using working columns",
            "body": "Do not try to work out the final output in your head. Add a **working column** for the output of each gate (P, Q, R …), fill them in one at a time, and only then work out X from the working columns. Each working column is just a simple one- or two-input gate, so it is quick and accurate.\n\nWhen the question gives a table with only the X column, you can still write your working columns at the side or in rough – the marks are for X. Once finished, check a couple of rows by reading the original expression aloud with those input values."
          },
          {
            "h": "Truth table from a circuit",
            "body": "For a circuit, first label every gate output. Then treat each gate as a working column, filling them in the order the signals flow from left to right. The final gate gives X.\n\nIn the circuit below: A and B feed an XOR gate (P), B and C feed a NOR gate (Q), and P and Q feed an OR gate (X), so X = (A XOR B) OR (B NOR C). Notice that XOR is 1 when A and B differ, and NOR is 1 only when B and C are both 0.",
            "table": {
              "head": [
                "A",
                "B",
                "C",
                "P = A XOR B",
                "Q = B NOR C",
                "X = P OR Q"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0",
                  "0",
                  "1",
                  "1"
                ],
                [
                  "0",
                  "0",
                  "1",
                  "0",
                  "0",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "0",
                  "1",
                  "0",
                  "1"
                ],
                [
                  "0",
                  "1",
                  "1",
                  "1",
                  "0",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "0",
                  "1",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "1",
                  "1",
                  "0",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "0",
                  "0",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "1",
                  "1",
                  "0",
                  "0",
                  "0"
                ]
              ]
            }
          }
        ],
        "keyTerms": [
          [
            "Working column",
            "A column in a truth table used to record the output of one gate inside a circuit."
          ],
          [
            "Binary order",
            "Listing input combinations by counting up in binary: 000, 001, 010 … 111."
          ],
          [
            "Final output",
            "The output of the last gate in the circuit, usually labelled X."
          ],
          [
            "Input combination",
            "One particular set of values for all the inputs, e.g. A = 1, B = 0, C = 1, written 101."
          ]
        ],
        "worked": [
          {
            "q": "Complete the truth table for X = (A AND B) OR (NOT C).",
            "steps": [
              "Three inputs → 8 rows, listed 000 to 111.",
              "Working column P = A AND B: 1 only when A = 1 and B = 1 (the last two rows).",
              "Working column Q = NOT C: the opposite of the C column, so 1, 0, 1, 0, 1, 0, 1, 0.",
              "X = P OR Q: 1 whenever P or Q (or both) is 1.",
              "Check row 011: A AND B = 0, NOT C = 0, so X = 0. Check row 110: A AND B = 1, so X = 1."
            ],
            "answer": "X column (rows 000 to 111): 1, 0, 1, 0, 1, 0, 1, 1.",
            "table": {
              "head": [
                "A",
                "B",
                "C",
                "P = A AND B",
                "Q = NOT C",
                "X = P OR Q"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0",
                  "0",
                  "1",
                  "1"
                ],
                [
                  "0",
                  "0",
                  "1",
                  "0",
                  "0",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "0",
                  "0",
                  "1",
                  "1"
                ],
                [
                  "0",
                  "1",
                  "1",
                  "0",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "0",
                  "0",
                  "0",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "1",
                  "0",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "1",
                  "0",
                  "1",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "1",
                  "1",
                  "0",
                  "1"
                ]
              ]
            }
          },
          {
            "q": "Complete the truth table for X = (A OR B) AND (NOT (B AND C)).",
            "steps": [
              "P = A OR B: 0 only when A = 0 and B = 0 (the first two rows).",
              "Q = B AND C: 1 only when B = 1 and C = 1 (rows 011 and 111).",
              "R = NOT Q: flip the Q column.",
              "X = P AND R: 1 only when P = 1 and R = 1.",
              "Check row 011: P = 1 but B AND C = 1, so R = 0 and X = 0."
            ],
            "answer": "X column (rows 000 to 111): 0, 0, 1, 0, 1, 1, 1, 0.",
            "table": {
              "head": [
                "A",
                "B",
                "C",
                "P = A OR B",
                "Q = B AND C",
                "R = NOT Q",
                "X = P AND R"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0",
                  "0",
                  "0",
                  "1",
                  "0"
                ],
                [
                  "0",
                  "0",
                  "1",
                  "0",
                  "0",
                  "1",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "0",
                  "1",
                  "0",
                  "1",
                  "1"
                ],
                [
                  "0",
                  "1",
                  "1",
                  "1",
                  "1",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "0",
                  "0",
                  "1",
                  "0",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "1",
                  "1",
                  "0",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "0",
                  "1",
                  "0",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "1",
                  "1",
                  "1",
                  "0",
                  "0"
                ]
              ]
            }
          }
        ],
        "mistakes": [
          "Missing a row or repeating one because the inputs were not listed in binary order.",
          "Working out the final column in your head and making a slip – use working columns.",
          "Applying NOT to the wrong part of the expression, e.g. NOT B AND C instead of NOT (B AND C)."
        ],
        "examTips": [
          "If the exam table has only an X column, still do your working at the side – a slip in your head costs marks across several rows.",
          "Marks are often given for pairs of correct rows, so even a partly correct table scores."
        ]
      },
      {
        "id": "10.5",
        "title": "Logic from problem statements",
        "objectives": [
          "Identify the inputs and output in a written problem and what 1 and 0 mean for each",
          "Translate words such as \"and\", \"or\", \"not\", \"either … but not both\" and \"neither … nor\" into logic",
          "Write a logic expression from a problem statement",
          "Complete a truth table from a problem statement",
          "Draw a logic circuit to solve a problem statement"
        ],
        "notes": [
          {
            "h": "Reading the problem",
            "body": "Problem-statement questions describe a real system, such as an alarm or a machine, and say when the output should be 1. Start by listing each input and what its 1 and 0 states mean – the question usually gives this in a table. Then rewrite the rule in short form using the input letters, for example \"X = 1 if S = 1 and (D = 1 or M = 1)\".\n\nWatch for conditions written as a 0. \"The guard is closed\" might be G = 0, which becomes `NOT G` in the expression."
          },
          {
            "h": "Key phrases and their logic",
            "body": "Certain phrases in a problem statement map directly onto gates. Use brackets to group the parts of the rule that belong together – often a word like \"either\" or a comma signals a bracketed group. Be careful with everyday English: people often say \"or\" when they mean \"one or the other but not both\". In exam questions, plain \"or\" means OR (both allowed), and the question will say \"but not both\" if XOR is needed.",
            "table": {
              "head": [
                "Phrase in the problem",
                "Logic"
              ],
              "rows": [
                [
                  "A and B",
                  "A AND B"
                ],
                [
                  "A or B (or both)",
                  "A OR B"
                ],
                [
                  "A is off / not A / A = 0",
                  "NOT A"
                ],
                [
                  "either A or B but not both / A and B are different",
                  "A XOR B"
                ],
                [
                  "neither A nor B",
                  "A NOR B"
                ],
                [
                  "not both A and B",
                  "A NAND B"
                ],
                [
                  "A and either B or C",
                  "A AND (B OR C)"
                ]
              ]
            }
          },
          {
            "h": "From statement to truth table",
            "body": "You can complete the truth table in two ways. You can write the logic expression first and then use working columns, or you can read each row and decide from the description whether the output should be 1. The best approach is to do one and use the other as a check.\n\nFor example, if an alarm should sound only when the system is switched on, every row where the system input is 0 must have X = 0, which gives you half the table straight away."
          }
        ],
        "keyTerms": [
          [
            "Problem statement",
            "A written description of when a system's output should be on."
          ],
          [
            "Exclusive OR",
            "Either one condition or the other is true, but not both – modelled by XOR."
          ],
          [
            "Neither … nor",
            "Both conditions are false – modelled by NOR."
          ],
          [
            "Input state",
            "The meaning of a 1 or a 0 for a particular input, e.g. 1 = door open."
          ]
        ],
        "worked": [
          {
            "q": "A burglar alarm X sounds (X = 1) when the system is switched on (S = 1) and either a door is opened (D = 1) or movement is detected (M = 1). (a) Write the logic expression. (b) Complete the truth table. (c) Describe the logic circuit.",
            "steps": [
              "Inputs: S (1 = system on), D (1 = door open), M (1 = movement). Output X (1 = alarm sounds).",
              "The rule is \"S AND (D OR M)\" – the word \"either\" groups D and M together in a bracket.",
              "Working column D OR M: 1 unless both D and M are 0.",
              "X = S AND (D OR M): every row with S = 0 gives X = 0. When S = 1, X copies the D OR M column.",
              "Circuit: D and M go into an OR gate; its output and S go into an AND gate whose output is X – two gates in total."
            ],
            "answer": "(a) X = S AND (D OR M). (b) X is 1 only for rows 101, 110 and 111. (c) D, M → OR gate; OR output and S → AND gate → X.",
            "table": {
              "head": [
                "S",
                "D",
                "M",
                "D OR M",
                "X"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0",
                  "0",
                  "0"
                ],
                [
                  "0",
                  "0",
                  "1",
                  "1",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "0",
                  "1",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "1",
                  "1",
                  "0"
                ],
                [
                  "1",
                  "0",
                  "0",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "0",
                  "1",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "0",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "1",
                  "1",
                  "1"
                ]
              ]
            }
          },
          {
            "q": "A machine runs (X = 1) if the safety guard is closed (G = 0) and either the start button (S = 1) or the maintenance key (K = 1) is on. Write the logic expression and complete the truth table.",
            "steps": [
              "The guard condition is true when G = 0, so it becomes NOT G.",
              "\"Either the start button or the maintenance key\" gives (S OR K).",
              "Join the two parts with AND: X = (S OR K) AND (NOT G).",
              "Working columns: S OR K, then NOT G, then X = 1 only where both working columns are 1.",
              "Check: with the guard open (G = 1) the machine never runs – every row with G = 1 has X = 0."
            ],
            "answer": "X = (S OR K) AND (NOT G). X is 1 for rows S K G = 010, 100 and 110.",
            "table": {
              "head": [
                "S",
                "K",
                "G",
                "S OR K",
                "NOT G",
                "X"
              ],
              "rows": [
                [
                  "0",
                  "0",
                  "0",
                  "0",
                  "1",
                  "0"
                ],
                [
                  "0",
                  "0",
                  "1",
                  "0",
                  "0",
                  "0"
                ],
                [
                  "0",
                  "1",
                  "0",
                  "1",
                  "1",
                  "1"
                ],
                [
                  "0",
                  "1",
                  "1",
                  "1",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "0",
                  "0",
                  "1",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "0",
                  "1",
                  "1",
                  "0",
                  "0"
                ],
                [
                  "1",
                  "1",
                  "0",
                  "1",
                  "1",
                  "1"
                ],
                [
                  "1",
                  "1",
                  "1",
                  "1",
                  "0",
                  "0"
                ]
              ]
            }
          }
        ],
        "mistakes": [
          "Ignoring a condition stated as 0 (e.g. \"the guard is closed\" = G = 0) and writing G instead of NOT G.",
          "Using OR when the statement means \"either … but not both\", which needs XOR.",
          "Leaving out brackets, e.g. writing S AND D OR M, which can be read as (S AND D) OR M – a different circuit."
        ],
        "examTips": [
          "Underline every \"and\", \"or\", \"not\", \"either\" and \"neither\" in the question before writing the expression.",
          "Sanity-check your truth table against the story: pick one row and ask \"should the alarm really sound here?\""
        ]
      }
    ],
    "questions": [
      {
        "sub": "10.1",
        "q": "The output of a two-input AND gate is 0. Which conclusion is certain?",
        "options": [
          "At least one of the inputs is 0",
          "Both of the inputs are 0",
          "Exactly one of the inputs is 0",
          "Input A is 0 and input B is 1"
        ],
        "correct": 0,
        "hint": "List every input pair that makes an AND gate output 0.",
        "why": "AND outputs 1 only for inputs 1, 1, so an output of 0 comes from 00, 01 or 10 – all you can be sure of is that at least one input is 0. “Both 0” and “exactly one 0” are each possible, but neither is certain."
      },
      {
        "sub": "10.1",
        "q": "A truth table for inputs A, B and C is set out in standard binary order. In how many of its rows is A OR B equal to 0?",
        "options": [
          "1",
          "2",
          "4",
          "6"
        ],
        "correct": 1,
        "hint": "A OR B = 0 needs A and B both 0. What can C be?",
        "why": "A OR B is 0 only when A = 0 and B = 0, and C can still be 0 or 1, giving rows 000 and 001. 1 forgets that C takes both values, and 6 is the number of rows where A OR B is 1."
      },
      {
        "sub": "10.1",
        "q": "A gate symbol has a curved back on the input side and two sides that curve to a point at the output. There is no bubble and no extra curved line. What is its output when A = 0 and B = 1?",
        "options": [
          "XOR gate; output 1",
          "AND gate; output 0",
          "OR gate; output 1",
          "OR gate; output 0"
        ],
        "correct": 2,
        "hint": "Which gates use the shield shape, and what marks them apart?",
        "why": "The plain shield shape is OR, and OR outputs 1 when at least one input is 1. XOR has an extra curved line behind its back, and AND is the D shape with a flat back."
      },
      {
        "sub": "10.1",
        "q": "For X = (NOT A) OR B, for how many of the four combinations of A and B is X = 0?",
        "options": [
          "2",
          "3",
          "0",
          "1"
        ],
        "correct": 3,
        "hint": "An OR gate gives 0 only when both of its inputs are 0.",
        "why": "X = 0 needs NOT A = 0 and B = 0, so A = 1 and B = 0: just 1 combination. 3 is the number of combinations that give X = 1, not X = 0."
      },
      {
        "sub": "10.1",
        "q": "Input A is split at a junction. One branch goes straight into an AND gate; the other goes through a NOT gate into the AND gate’s second input. What is the output X?",
        "options": [
          "0 for every value of A",
          "1 for every value of A",
          "The same value as A",
          "The opposite value of A"
        ],
        "correct": 0,
        "hint": "Try A = 0 and then A = 1.",
        "why": "X = A AND (NOT A). The two AND inputs are always opposite (0 and 1), so AND never sees 1, 1 and X is always 0. It would only be 1 every time if the final gate were OR."
      },
      {
        "sub": "10.2",
        "q": "For which input combination do an OR gate and an XOR gate give different outputs?",
        "options": [
          "A = 0, B = 0: OR gives 0, XOR gives 1",
          "A = 1, B = 0: OR gives 1, XOR gives 0",
          "A = 1, B = 1: OR gives 0, XOR gives 1",
          "A = 1, B = 1: OR gives 1, XOR gives 0"
        ],
        "correct": 3,
        "hint": "XOR means “one or the other, but not both”.",
        "why": "OR and XOR agree for 00, 01 and 10; they differ only when both inputs are 1, where OR gives 1 and XOR gives 0. For 1, 0 both gates give 1."
      },
      {
        "sub": "10.2",
        "q": "One input of an XOR gate is permanently connected to 1. The other input is A. How does the gate behave?",
        "options": [
          "It passes A through unchanged",
          "It acts like a NOT gate on A",
          "It outputs 1 whatever A is",
          "It outputs 0 whatever A is"
        ],
        "correct": 1,
        "hint": "Work out 0 XOR 1 and 1 XOR 1.",
        "why": "If A = 0 the inputs differ, so the output is 1; if A = 1 they are the same, so the output is 0. The output is always the opposite of A. Fixing the input at 0 instead would pass A through unchanged."
      },
      {
        "sub": "10.2",
        "q": "A two-input gate gives the outputs 1, 1, 1, 0 for the inputs 00, 01, 10, 11. Which statement is correct?",
        "options": [
          "NOR, the same as NOT (A OR B)",
          "NAND, the same as (NOT A) AND (NOT B)",
          "NAND, the same as NOT (A AND B)",
          "OR, the same as NOT (A AND B)"
        ],
        "correct": 2,
        "hint": "Which gate is 0 only when both inputs are 1? Then test each expression on the row 0, 0.",
        "why": "0 only for 1, 1 is NAND, which is AND followed by NOT: NOT (A AND B). (NOT A) AND (NOT B) gives 1 only for 0, 0 (that is NOR), and OR gives 0 for 0, 0, not 1."
      },
      {
        "sub": "10.2",
        "q": "The inputs A = 1 and B = 0 are applied to an AND, OR, NAND, NOR and XOR gate. How many of the five gates output 1?",
        "options": [
          "3",
          "2",
          "4",
          "1"
        ],
        "correct": 0,
        "hint": "Work out AND and OR first; NAND and NOR are their opposites.",
        "why": "AND gives 0 and OR gives 1, so NAND gives 1 and NOR gives 0; XOR gives 1 because the inputs differ. That is OR, NAND and XOR: 3 gates. 2 forgets XOR or NAND."
      },
      {
        "sub": "10.2",
        "q": "Which gate outputs 0 for exactly three of the four input combinations, and outputs 1 when both inputs are 0?",
        "options": [
          "NAND",
          "NOR",
          "AND",
          "XOR"
        ],
        "correct": 1,
        "hint": "“Neither A nor B.”",
        "why": "NOR gives 1, 0, 0, 0: it is 1 only when neither input is 1. NAND is the reverse pattern (1 for three rows, 0 only for 1, 1), AND is 0 for 0, 0, and XOR is 0 for 0, 0 as well."
      },
      {
        "sub": "10.3",
        "q": "Input A goes into a NOT gate (output P). P and B go into an AND gate (output Q). Q and C go into a NOR gate, whose output is X. Which expression is correct?",
        "options": [
          "X = (NOT (A AND B)) NOR C",
          "X = ((NOT A) AND B) OR C",
          "X = ((NOT A) AND B) NOR C",
          "X = (NOT A) AND (B NOR C)"
        ],
        "correct": 2,
        "hint": "Write P, then Q, then X, substituting as you go.",
        "why": "P = NOT A, Q = (NOT A) AND B, and X = Q NOR C. NOT (A AND B) inverts after the AND instead of before it, the OR version drops the NOR’s bubble, and the last option feeds B and C into the NOR instead of Q and C."
      },
      {
        "sub": "10.3",
        "q": "How many logic gates are needed to draw the circuit for X = (A NAND B) OR ((NOT B) AND C)?",
        "options": [
          "3",
          "5",
          "2",
          "4"
        ],
        "correct": 3,
        "hint": "Count every gate name, including any one-input gates.",
        "why": "The gates are NAND, NOT, AND and OR: 4. 3 forgets that NOT is a gate, and 5 counts B twice – B being used twice needs a junction (a dot), not another gate."
      },
      {
        "sub": "10.3",
        "q": "For X = NOT ((A OR B) AND (B XOR C)), which input combination gives X = 1?",
        "options": [
          "A = 1, B = 0, C = 0",
          "A = 0, B = 1, C = 0",
          "A = 1, B = 0, C = 1",
          "A = 1, B = 1, C = 0"
        ],
        "correct": 0,
        "hint": "Find the value inside the outer brackets first, then apply the NOT.",
        "why": "For 1, 0, 0: A OR B = 1 and B XOR C = 0, so the AND gives 0 and NOT makes X = 1. In each of the other options both brackets are 1, so the AND gives 1 and X = 0 – forgetting the final NOT would make those look correct."
      },
      {
        "sub": "10.3",
        "q": "With A = 1, B = 0 and C = 1, which expression gives X = 1?",
        "options": [
          "X = (NOT (A AND C)) OR B",
          "X = (A NAND B) AND (B XOR C)",
          "X = (A NOR B) OR (NOT C)",
          "X = (A XOR C) OR (B AND C)"
        ],
        "correct": 1,
        "hint": "Work out each bracket separately before the final gate.",
        "why": "1 NAND 0 = 1 and 0 XOR 1 = 1, so 1 AND 1 = 1. In the others every input to the final OR is 0: A AND C = 1 so its NOT is 0; 1 NOR 0 = 0 and NOT C = 0; 1 XOR 1 = 0 and 0 AND 1 = 0."
      },
      {
        "sub": "10.3",
        "q": "Which statement about the circuit for X = (A AND B) OR (B XOR C) is correct?",
        "options": [
          "C splits at a junction to feed the AND and XOR gates",
          "The OR gate takes input A and the output of the XOR gate",
          "Four gates are needed, because input B is used twice",
          "B splits at a junction to feed the AND and XOR gates"
        ],
        "correct": 3,
        "hint": "Which input letter appears in both brackets?",
        "why": "B appears in both brackets, so its line splits (marked with a dot) to feed both gates. C only goes into the XOR gate, the OR gate takes the outputs of the AND and XOR gates, and a reused input needs a junction, not an extra gate – there are 3 gates."
      },
      {
        "sub": "10.4",
        "q": "For X = (A NAND B) AND (B OR C), in how many rows of the 8-row truth table is X = 1?",
        "options": [
          "2",
          "5",
          "4",
          "6"
        ],
        "correct": 2,
        "hint": "Use working columns: one for A NAND B, one for B OR C.",
        "why": "B OR C is 1 in 6 rows (all but 000 and 100); A NAND B removes the two where A = B = 1 (110, 111), leaving 001, 010, 011 and 101: 4 rows. 6 ignores the NAND, and 2 uses AND instead of NAND."
      },
      {
        "sub": "10.4",
        "q": "A student completed this truth table for X = (A AND C) OR (NOT B). Which row contains an error?",
        "code": "Row  A  B  C  X\n1    0  0  0  1\n2    0  0  1  1\n3    0  1  0  0\n4    0  1  1  0\n5    1  0  0  1\n6    1  0  1  1\n7    1  1  0  0\n8    1  1  1  0",
        "options": [
          "Row 6 (A = 1, B = 0, C = 1)",
          "Row 4 (A = 0, B = 1, C = 1)",
          "Row 2 (A = 0, B = 0, C = 1)",
          "Row 8 (A = 1, B = 1, C = 1)"
        ],
        "correct": 3,
        "hint": "Check the rows where NOT B is 0: then X depends only on A AND C.",
        "why": "In row 8, A AND C = 1, so X = 1 even though NOT B = 0; the student wrote 0. Row 6 is correctly 1, and rows 2 and 4 are right because NOT B decides them (1 and 0) when A = 0."
      },
      {
        "sub": "10.4",
        "q": "For X = (A NOR B) OR (B AND C), which input combination gives X = 0?",
        "options": [
          "A = 0, B = 0, C = 0",
          "A = 0, B = 1, C = 0",
          "A = 0, B = 1, C = 1",
          "A = 1, B = 1, C = 1"
        ],
        "correct": 1,
        "hint": "For the OR to give 0, both brackets must be 0.",
        "why": "For 0, 1, 0: A NOR B = 0 (B is 1) and B AND C = 0 (C is 0), so X = 0. For 0, 0, 0 the NOR gives 1, and for 0, 1, 1 and 1, 1, 1 the AND gives 1, so X = 1 in each."
      },
      {
        "sub": "10.4",
        "q": "For X = (A XOR B) OR (NOT C), what is the X column for the rows 000 to 111 in standard order?",
        "options": [
          "1 0 1 1 1 1 1 0",
          "0 1 1 1 1 1 0 1",
          "1 0 1 1 1 1 1 1",
          "0 0 1 0 1 0 0 0"
        ],
        "correct": 0,
        "hint": "NOT C is 1 on every odd-numbered row (C = 0), and A XOR B is 1 in rows 3 to 6.",
        "why": "X is 0 only when A XOR B = 0 and C = 1: rows 001 and 111. The second option forgets the NOT on C, the third uses OR instead of XOR (making 111 a 1), and the last uses AND instead of the final OR."
      },
      {
        "sub": "10.5",
        "q": "A pump P runs when the tank is not full (T = 0) and no leak is detected (L = 0), or whenever the manual override is on (M = 1). Which expression is correct?",
        "options": [
          "P = (T NAND L) OR M",
          "P = (T NOR L) OR M",
          "P = (T NOR L) AND M",
          "P = (T XOR L) OR M"
        ],
        "correct": 1,
        "hint": "“T = 0 and L = 0” is the same as “neither T nor L”.",
        "why": "(NOT T) AND (NOT L) is 1 only when both are 0, which is T NOR L, and the override works on its own, so it is ORed. NAND would also run the pump when just one of T or L is 1, and AND M would need the override every time."
      },
      {
        "sub": "10.5",
        "q": "A front door (F = 1 when locked) and a rear door (R = 1 when locked) are monitored. A warning light W is on unless both doors are locked. Which expression is correct?",
        "options": [
          "W = NOT (F OR R)",
          "W = (NOT F) AND R",
          "W = NOT (F AND R)",
          "W = (NOT F) OR R"
        ],
        "correct": 2,
        "hint": "For which single combination is the light off?",
        "why": "The light is off only when F = 1 and R = 1, so W = NOT (F AND R), which is NAND. NOT (F OR R) would light only when both doors are unlocked, and (NOT F) AND R would ignore an unlocked rear door."
      },
      {
        "sub": "10.5",
        "q": "A greenhouse fan F turns on when the temperature is high (T = 1) and either the window is closed or the humidity is high (H = 1). W = 1 means the window is open. Which inputs leave the fan OFF even though the temperature is high?",
        "options": [
          "T = 1, W = 0, H = 0",
          "T = 1, W = 0, H = 1",
          "T = 1, W = 1, H = 1",
          "T = 1, W = 1, H = 0"
        ],
        "correct": 3,
        "hint": "The window is closed when W = 0, so the bracket is (NOT W) OR H.",
        "why": "F = T AND ((NOT W) OR H), so with T = 1 the fan is off only when the window is open (W = 1) and humidity is low (H = 0). Reading W = 0 as “open” gives T = 1, W = 0, H = 0 by mistake."
      },
      {
        "sub": "10.5",
        "q": "A vending machine releases a drink D when a coin is inserted (C = 1) and the item is in stock (S = 1), but never while the machine is in service mode (M = 1). Which expression is correct?",
        "options": [
          "D = (C AND S) AND (NOT M)",
          "D = (C AND S) OR (NOT M)",
          "D = (C OR S) AND (NOT M)",
          "D = (C AND S) AND M"
        ],
        "correct": 0,
        "hint": "“Never while M = 1” means M must be 0 for every release.",
        "why": "All three conditions must hold: coin, stock and not in service mode. OR (NOT M) would release drinks with no coin whenever M = 0, and (C OR S) would release one without payment if the item is in stock."
      },
      {
        "sub": "10.5",
        "q": "A safety system has three sensors A, B and C. The output X must be 1 when at least two of the sensors give 1. Which expression is correct?",
        "options": [
          "X = (A AND B) OR (B AND C)",
          "X = (A OR B) AND (B OR C)",
          "X = (A AND B) OR (C AND (A OR B))",
          "X = (A AND B) XOR (C AND (A OR B))"
        ],
        "correct": 2,
        "hint": "Test the rows 101 and 111 in each expression.",
        "why": "A AND B covers A and B together, and C AND (A OR B) covers C with either of the others, so all four rows with two or three 1s give 1. (A AND B) OR (B AND C) misses 101, (A OR B) AND (B OR C) gives 1 for B alone, and the XOR version gives 0 for 111."
      }
    ],
    "written": [
      {
        "sub": "10.4",
        "q": "Complete the truth table for the logic expression X = (A OR B) AND (NOT C). Show the 8 rows in order.",
        "table": {"num": true, "head": ["A", "B", "C", "A OR B", "NOT C", "X"], "rows": [["0", "0", "0", "", "", ""], ["0", "0", "1", "", "", ""], ["0", "1", "0", "", "", ""], ["0", "1", "1", "", "", ""], ["1", "0", "0", "", "", ""], ["1", "0", "1", "", "", ""], ["1", "1", "0", "", "", ""], ["1", "1", "1", "", "", ""]]},
        "marks": 4,
        "markScheme": [
          "Rows 000 and 001: X = 0, 0",
          "Rows 010 and 011: X = 1, 0",
          "Rows 100 and 101: X = 1, 0",
          "Rows 110 and 111: X = 1, 0"
        ],
        "model": "A  B  C  A OR B  NOT C  X\n0  0  0    0       1    0\n0  0  1    0       0    0\n0  1  0    1       1    1\n0  1  1    1       0    0\n1  0  0    1       1    1\n1  0  1    1       0    0\n1  1  0    1       1    1\n1  1  1    1       0    0"
      },
      {
        "sub": "10.3",
        "q": "Describe, gate by gate, the logic circuit for X = (A NAND B) OR (B AND C). Your description should say which inputs go into each gate.",
        "marks": 4,
        "markScheme": [
          "NAND gate with inputs A and B",
          "AND gate with inputs B and C (B split to feed both gates)",
          "OR gate whose inputs are the outputs of the NAND and AND gates",
          "Output of the OR gate is X",
          "Correct symbols described/drawn: NAND has a bubble on the output; OR has a curved back"
        ]
      },
      {
        "sub": "10.5",
        "q": "A water pump P switches on (P = 1) if the tank is not full (F = 0) and the pump switch is on (S = 1), or if the manual override is on (M = 1). (a) Write a logic expression for P. (b) Complete the truth table for inputs F, S and M.",
        "table": {"num": true, "head": ["F", "S", "M", "P"], "rows": [["0", "0", "0", ""], ["0", "0", "1", ""], ["0", "1", "0", ""], ["0", "1", "1", ""], ["1", "0", "0", ""], ["1", "0", "1", ""], ["1", "1", "0", ""], ["1", "1", "1", ""]]},
        "marks": 7,
        "markScheme": [
          "(a) NOT F (the tank is not full)",
          "(a) NOT F joined to S with AND",
          "(a) … OR M, giving P = ((NOT F) AND S) OR M",
          "(b) Rows 000, 001: P = 0, 1",
          "(b) Rows 010, 011: P = 1, 1",
          "(b) Rows 100, 101: P = 0, 1",
          "(b) Rows 110, 111: P = 0, 1"
        ],
        "model": "P = ((NOT F) AND S) OR M\n\nF  S  M  P\n0  0  0  0\n0  0  1  1\n0  1  0  1\n0  1  1  1\n1  0  0  0\n1  0  1  1\n1  1  0  0\n1  1  1  1"
      },
      {
        "sub": "10.2",
        "q": "Describe the symbol and the function of a NAND gate and of an XOR gate.",
        "marks": 4,
        "markScheme": [
          "NAND symbol: AND (D-shaped) symbol with a small circle/bubble on the output",
          "NAND function: output is 0 only when both inputs are 1 (otherwise 1)",
          "XOR symbol: OR (shield) symbol with an extra curved line on the input side",
          "XOR function: output is 1 when the inputs are different (exactly one input is 1)"
        ]
      },
      {
        "sub": "10.4",
        "q": "In a logic circuit, A and B are the inputs to an AND gate (output P). B and C are the inputs to an XOR gate (output Q). P and Q are the inputs to a NOR gate whose output is X. (a) Write the logic expression for X. (b) Complete the truth table.",
        "table": {"num": true, "head": ["A", "B", "C", "P", "Q", "X"], "rows": [["0", "0", "0", "", "", ""], ["0", "0", "1", "", "", ""], ["0", "1", "0", "", "", ""], ["0", "1", "1", "", "", ""], ["1", "0", "0", "", "", ""], ["1", "0", "1", "", "", ""], ["1", "1", "0", "", "", ""], ["1", "1", "1", "", "", ""]]},
        "marks": 5,
        "markScheme": [
          "(a) X = (A AND B) NOR (B XOR C)",
          "(b) Rows 000, 001: X = 1, 0",
          "(b) Rows 010, 011: X = 0, 1",
          "(b) Rows 100, 101: X = 1, 0",
          "(b) Rows 110, 111: X = 0, 0"
        ],
        "model": "X = (A AND B) NOR (B XOR C)\n\nA  B  C  P = A AND B  Q = B XOR C  X = P NOR Q\n0  0  0       0            0            1\n0  0  1       0            1            0\n0  1  0       0            1            0\n0  1  1       0            0            1\n1  0  0       0            0            1\n1  0  1       0            1            0\n1  1  0       1            1            0\n1  1  1       1            0            0"
      },
      {
        "sub": "10.1",
        "q": "Complete the truth table for P = NOT (A AND B) and Q = (NOT A) AND (NOT B). State whether P and Q are equivalent, and explain your answer.",
        "table": {
          "num": true,
          "head": [
            "A",
            "B",
            "P",
            "Q"
          ],
          "rows": [
            [
              "0",
              "0",
              "",
              ""
            ],
            [
              "0",
              "1",
              "",
              ""
            ],
            [
              "1",
              "0",
              "",
              ""
            ],
            [
              "1",
              "1",
              "",
              ""
            ]
          ]
        },
        "marks": 4,
        "markScheme": [
          "P column: 1, 1, 1, 0",
          "Q column: 1, 0, 0, 0",
          "P and Q are not equivalent",
          "They give different outputs when exactly one input is 1 (rows 01 and 10)"
        ],
        "model": "A  B  P  Q\n0  0  1  1\n0  1  1  0\n1  0  1  0\n1  1  0  0\n\nNot equivalent: P = 1 but Q = 0 for inputs 01 and 10."
      },
      {
        "sub": "10.3",
        "q": "In a logic circuit, A and B are the inputs to an XOR gate (output P). C is the input to a NOT gate (output Q). P and Q are the inputs to an AND gate (output R). R and A are the inputs to an OR gate whose output is X. (a) Write the logic expression for X. (b) State the value of X when A = 0, B = 1, C = 0, and when A = 0, B = 1, C = 1. (c) State the value of X whenever A = 1, and explain why.",
        "marks": 5,
        "markScheme": [
          "(a) A XOR B for P, and NOT C for Q",
          "(a) The two joined by AND: (A XOR B) AND (NOT C)",
          "(a) X = ((A XOR B) AND (NOT C)) OR A, with correct brackets",
          "(b) A = 0, B = 1, C = 0 gives X = 1",
          "(b) A = 0, B = 1, C = 1 gives X = 0",
          "(c) X = 1, because A is an input to the final OR gate, so its output is 1 whatever R is"
        ],
        "model": "X = ((A XOR B) AND (NOT C)) OR A\n\nA = 0, B = 1, C = 0: P = 1, Q = 1, R = 1, X = 1\nA = 0, B = 1, C = 1: P = 1, Q = 0, R = 0, X = 0"
      }
    ]
  }
];

// more written questions, added after each topic's own (saved marks are kept by position)
for (const t of PAPER2) t.written.push(...(MORE_P2[t.id] || []));
