// Cambridge IGCSE Computer Science (0478, 2026-2028) - Paper 2 content
// Topics 7-10: Algorithm design and problem-solving, Programming, Databases, Boolean logic.
// Pseudocode follows Cambridge 0478 conventions. Truth tables and SQL results were generated
// and checked programmatically.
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
        "q": "Which stage of the program development life cycle involves abstraction and decomposition of the problem?",
        "options": [
          "Analysis",
          "Coding",
          "Testing",
          "Design"
        ],
        "correct": 0,
        "hint": "Which stage is about understanding the problem before planning the solution?",
        "why": "Abstraction and decomposition are used in analysis to understand the problem and identify the requirements. Design comes next and uses those results to plan the solution with flowcharts, pseudocode and structure diagrams."
      },
      {
        "sub": "7.1",
        "q": "A program for a school bus timetable stores stop names and departure times but ignores the colour and make of the buses. What is this an example of?",
        "options": [
          "Iteration",
          "Abstraction",
          "Validation",
          "Decomposition"
        ],
        "correct": 1,
        "hint": "Details are being removed, not split up.",
        "why": "Removing details that are not needed to solve the problem is abstraction. Decomposition would split the problem into smaller sub-problems, such as \"enter stops\" and \"display timetable\"."
      },
      {
        "sub": "7.1",
        "q": "Why is the program development life cycle described as iterative?",
        "options": [
          "Stages can be repeated, e.g. returning to coding after testing finds an error",
          "Testing is always done before coding, so that errors are found early",
          "The analysis stage uses loops, so the algorithm repeats",
          "Each stage is only ever done once, in a fixed order from start to finish"
        ],
        "correct": 0,
        "hint": "Think about what happens when a test fails.",
        "why": "Iterative means stages are repeated: errors found during testing send the developer back to coding (or design), then testing is repeated. It does not mean that the analysis stage itself uses loops."
      },
      {
        "sub": "7.2",
        "q": "Which flowchart symbol is used to represent an INPUT or OUTPUT?",
        "options": [
          "Rounded rectangle",
          "Rectangle",
          "Diamond",
          "Parallelogram"
        ],
        "correct": 3,
        "hint": "It is a slanted shape.",
        "why": "Input and output use a parallelogram. A rectangle is a process, a diamond is a decision and a rounded rectangle is a terminator (start/stop)."
      },
      {
        "sub": "7.2",
        "q": "What is the purpose of this algorithm?",
        "code": "Count ← 0\nFOR Index ← 1 TO 20\n    INPUT Temperature\n    IF Temperature < 0\n      THEN\n        Count ← Count + 1\n    ENDIF\nNEXT Index\nOUTPUT Count",
        "options": [
          "To output the 20 temperatures entered",
          "To output the lowest of 20 temperatures",
          "To count and output how many of 20 temperatures are below 0",
          "To keep inputting temperatures until one is below 0"
        ],
        "correct": 2,
        "hint": "What happens to Count, and when is it output?",
        "why": "The FOR loop inputs exactly 20 temperatures and adds 1 to Count for each one less than 0, then outputs Count. It does not find the lowest value (no comparison with a stored minimum) and it does not stop early."
      },
      {
        "sub": "7.2",
        "q": "In a structure diagram, what does a box on a lower level represent?",
        "options": [
          "A decision with two possible outcomes, Yes or No",
          "A smaller sub-task that is part of the box above it",
          "A variable used by the program and its data type",
          "The order in which data is stored"
        ],
        "correct": 1,
        "hint": "Structure diagrams show decomposition.",
        "why": "Each level of a structure diagram breaks the box above into smaller sub-tasks (sub-systems). Decisions are shown in flowcharts, not structure diagrams."
      },
      {
        "sub": "7.3",
        "q": "The list 6, 2, 8, 4 is sorted into ascending order using a bubble sort. What is the list after the FIRST pass?",
        "options": [
          "2, 6, 8, 4",
          "6, 2, 4, 8",
          "2, 6, 4, 8",
          "2, 4, 6, 8"
        ],
        "correct": 2,
        "hint": "Compare pairs left to right: 6 and 2, then 6 and 8, then 8 and 4.",
        "why": "6 > 2 swap → 2, 6, 8, 4; 6 < 8 no swap; 8 > 4 swap → 2, 6, 4, 8. The list is not fully sorted after one pass – 2, 4, 6, 8 is only reached after the second pass."
      },
      {
        "sub": "7.3",
        "q": "A linear search looks for 31 in the list 12, 5, 31, 8, 19, stopping when it is found. How many comparisons are made?",
        "options": [
          "3",
          "1",
          "5",
          "2"
        ],
        "correct": 0,
        "hint": "Count each item checked, including the one that matches.",
        "why": "31 is checked against 12 (1), 5 (2) and 31 (3) – found, so the search stops after 3 comparisons. 5 would only be needed if the item were last or missing."
      },
      {
        "sub": "7.3",
        "q": "The values -4, -9 and -2 are input to this algorithm. What is output?",
        "code": "Highest ← 0\nFOR Count ← 1 TO 3\n    INPUT Temp\n    IF Temp > Highest\n      THEN\n        Highest ← Temp\n    ENDIF\nNEXT Count\nOUTPUT Highest",
        "options": [
          "-9",
          "-4",
          "-2",
          "0"
        ],
        "correct": 3,
        "hint": "Is any input ever greater than the starting value of Highest?",
        "why": "Highest starts at 0 and none of the negative inputs is greater than 0, so Highest never changes and 0 is output – even though 0 was never entered. This is why Highest should be initialised to the first value input."
      },
      {
        "sub": "7.4",
        "q": "A student ID must be exactly 6 characters long. Which validation check makes sure of this?",
        "options": [
          "Presence check",
          "Check digit",
          "Length check",
          "Range check"
        ],
        "correct": 2,
        "hint": "The rule is about the number of characters.",
        "why": "A length check tests the number of characters. A range check tests whether a value is between two limits (e.g. 1 to 100), not how many characters it has."
      },
      {
        "sub": "7.4",
        "q": "Which of these is a method of verification?",
        "options": [
          "Double entry",
          "Type check",
          "Format check",
          "Range check"
        ],
        "correct": 0,
        "hint": "Verification checks data was entered accurately.",
        "why": "Double entry asks for the data twice and compares the two copies – a verification method. Type, format and range checks are validation checks."
      },
      {
        "sub": "7.4",
        "q": "A user's real age is 15, but they type 51 into a field validated by a range check of 0 to 120. What happens?",
        "options": [
          "The program crashes",
          "The value is rejected by the range check",
          "The value is accepted because 51 is within the range",
          "The value is changed to 15 automatically"
        ],
        "correct": 2,
        "hint": "Validation checks that data is reasonable, not that it is correct.",
        "why": "51 lies between 0 and 120, so it passes. Validation cannot detect data that is reasonable but wrong; a verification method such as a visual check could catch it."
      },
      {
        "sub": "7.5",
        "q": "A program accepts ages from 13 to 18 inclusive. Which pair is boundary data for the UPPER limit?",
        "options": [
          "19 and 20",
          "17 and 18",
          "13 and 18",
          "18 and 19"
        ],
        "correct": 3,
        "hint": "Boundary data tests the value on the limit and the value just past it.",
        "why": "At the upper limit, 18 should be accepted and 19 rejected. 13 and 18 are the extreme values (both valid), and 17 and 18 are both valid so they do not test the rejection side."
      },
      {
        "sub": "7.5",
        "q": "A mark must be from 0 to 100 inclusive. Which value is EXTREME test data?",
        "options": [
          "101",
          "0",
          "-1",
          "50"
        ],
        "correct": 1,
        "hint": "Extreme data is valid.",
        "why": "0 is the smallest valid mark, so it is extreme data (100 would be the other). -1 and 101 are invalid and would be used as boundary or abnormal data; 50 is normal data."
      },
      {
        "sub": "7.6",
        "q": "What is output by this algorithm?",
        "code": "X ← 3\nY ← 1\nWHILE X > 0 DO\n    Y ← Y * 2\n    X ← X - 1\nENDWHILE\nOUTPUT Y",
        "options": [
          "16",
          "8",
          "6",
          "4"
        ],
        "correct": 1,
        "hint": "Trace X and Y: the loop runs while X > 0.",
        "why": "X = 3, 2, 1 at the start of each pass, so the loop runs 3 times: Y = 2, 4, 8. Then X = 0 and the loop stops. 16 would come from running the loop once too often."
      },
      {
        "sub": "7.6",
        "q": "What is output by this algorithm?",
        "code": "Count ← 1\nREPEAT\n    Count ← Count + 3\nUNTIL Count > 10\nOUTPUT Count",
        "options": [
          "13",
          "12",
          "4",
          "10"
        ],
        "correct": 0,
        "hint": "A REPEAT loop checks the condition after the body. Is 10 > 10?",
        "why": "Count goes 1 → 4 → 7 → 10 → 13. At 10 the condition Count > 10 is FALSE, so the loop runs again to give 13, which is output. 10 is the common wrong answer from treating > as >=."
      },
      {
        "sub": "7.7",
        "q": "This algorithm should output the numbers 1 to 10. What is wrong with it?",
        "code": "FOR Count ← 0 TO 10\n    OUTPUT Count\nNEXT Count",
        "options": [
          "It outputs only the numbers 1 to 9",
          "It never stops, because the loop is infinite",
          "Nothing – it outputs 1 to 10",
          "It outputs 0 to 10, which is 11 numbers"
        ],
        "correct": 3,
        "hint": "What is the first value of Count?",
        "why": "Count starts at 0, so the loop outputs 0, 1, 2 … 10 – eleven numbers. It should be FOR Count ← 1 TO 10."
      },
      {
        "sub": "7.7",
        "q": "This algorithm should count how many of 20 numbers are positive. With 20 inputs, what will it always output, and why?",
        "code": "Positive ← 0\nFOR Index ← 1 TO 20\n    INPUT Number\n    IF Number > 0\n      THEN\n        OUTPUT \"Positive number\"\n    ENDIF\n    Positive ← Positive + 1\nNEXT Index\nOUTPUT Positive",
        "options": [
          "0, because Positive is reset each time",
          "20, because the count is outside the IF statement",
          "The correct count of positive numbers",
          "1, because the loop only runs once"
        ],
        "correct": 1,
        "hint": "Look at which statements are inside the IF.",
        "why": "Positive ← Positive + 1 has been placed after ENDIF, so it runs on every pass, giving 20 whatever is entered. It should be moved inside the IF, after THEN."
      },
      {
        "sub": "7.1",
        "q": "Which task is carried out in the DESIGN stage of the program development life cycle?",
        "options": [
          "Identifying the requirements of the users",
          "Producing structure diagrams, flowcharts and pseudocode for the solution",
          "Writing the program code and testing each module as it is written",
          "Running the complete program with test data to check that it works"
        ],
        "correct": 1,
        "hint": "Design comes after the problem is understood but before any code is written.",
        "why": "In design, the solution is planned using structure diagrams, flowcharts and pseudocode. Identifying requirements is analysis; writing code with iterative testing of modules is coding; testing the complete program with test data is the testing stage."
      },
      {
        "sub": "7.2",
        "q": "A team building a school library system splits it into “Manage members”, “Manage loans” and “Search catalogue”, and then splits “Manage loans” into “Issue book” and “Return book”. What is this, and how is it usually shown?",
        "options": [
          "Abstraction, shown in a flowchart",
          "Decomposition, shown in a trace table",
          "Abstraction, shown in a structure diagram",
          "Decomposition, shown in a structure diagram"
        ],
        "correct": 3,
        "hint": "Is detail being removed, or is the problem being broken into parts?",
        "why": "Breaking a system into sub-systems, and those into smaller sub-systems, is decomposition, and the hierarchy is shown in a structure diagram. Abstraction removes unnecessary detail; a flowchart shows the steps of an algorithm; a trace table records variable values while an algorithm runs."
      },
      {
        "sub": "7.3",
        "q": "A bubble sort sorts the list 7, 3, 9, 1, 5 into ascending order. It stops after the first pass in which no swaps are made. How many passes are made in total?",
        "options": [
          "4",
          "3",
          "5",
          "2"
        ],
        "correct": 0,
        "hint": "Write the list out after every pass, and remember the pass that confirms the list is sorted.",
        "why": "Pass 1: 3, 7, 1, 5, 9 (3 swaps). Pass 2: 3, 1, 5, 7, 9 (2 swaps). Pass 3: 1, 3, 5, 7, 9 (1 swap). Pass 4 makes no swaps, so the sort stops. The list is sorted after 3 passes, but the algorithm only knows this when a whole pass makes no swaps, so 4 passes are made."
      },
      {
        "sub": "7.4",
        "q": "A year of birth is entered as 2100. It passes a presence check, a type check and a length check. Which check should reject it?",
        "options": [
          "A format check",
          "A check digit",
          "A range check",
          "Double entry verification"
        ],
        "correct": 2,
        "hint": "The value is present, numeric and four digits long. What is wrong with it?",
        "why": "A range check makes sure the value lies between sensible limits, such as 1900 and the current year, so 2100 is rejected. A four-digit format check would accept it, check digits are for codes such as barcodes, and double entry only confirms the same value was typed twice."
      },
      {
        "sub": "7.5",
        "q": "A program accepts a whole number of guests from 1 to 12 inclusive. Which set gives normal, extreme and abnormal test data, in that order?",
        "options": [
          "1, 6, 12",
          "6, 13, 0",
          "6, 12, \"six\"",
          "12, 6, -1"
        ],
        "correct": 2,
        "hint": "Extreme data is still accepted; abnormal data must be rejected.",
        "why": "6 is normal, 12 is extreme (the largest value accepted) and \"six\" is abnormal (the wrong data type). 1, 6, 12 is extreme, normal, extreme. In 6, 13, 0 both 13 and 0 are rejected, so there is no extreme value. 12, 6, -1 has the right types of data but in the wrong order."
      },
      {
        "sub": "7.6",
        "q": "What is output by this algorithm?",
        "code": "X ← 1\nY ← 0\nWHILE X < 20 DO\n    Y ← Y + X\n    X ← X * 3\nENDWHILE\nOUTPUT X, \" \", Y",
        "options": [
          "27 13",
          "9 13",
          "27 40",
          "9 4"
        ],
        "correct": 0,
        "hint": "Trace X and Y after every pass, and check the condition at the top of the loop each time.",
        "why": "Pass 1: Y = 1, X = 3. Pass 2: Y = 4, X = 9. Pass 3 (9 < 20): Y = 13, X = 27. Now 27 < 20 is false, so the loop ends and 27 13 is output. 27 40 adds 27 to Y even though the loop has stopped; 9 13 shows X before its last update."
      },
      {
        "sub": "7.6",
        "q": "What is output by this algorithm?",
        "code": "Num ← 6\nCount ← 0\nREPEAT\n    IF Num MOD 2 = 0\n      THEN\n        Num ← Num DIV 2\n      ELSE\n        Num ← 3 * Num + 1\n    ENDIF\n    Count ← Count + 1\nUNTIL Num = 1\nOUTPUT Count",
        "options": [
          "7",
          "9",
          "16",
          "8"
        ],
        "correct": 3,
        "hint": "Write down each new value of Num and count how many times the loop body runs.",
        "why": "Num goes 6 → 3 → 10 → 5 → 16 → 8 → 4 → 2 → 1, which is 8 changes, so Count = 8. 7 misses one step and 9 counts the starting value as well; 16 is the largest value Num reaches, not the number of passes."
      },
      {
        "sub": "7.7",
        "q": "This algorithm should output the largest of 10 positive numbers. Which change corrects it?",
        "code": "01 Largest ← 0\n02 FOR Count ← 1 TO 10\n03     INPUT Number\n04     IF Number < Largest\n05       THEN\n06         Largest ← Number\n07     ENDIF\n08 NEXT Count\n09 OUTPUT Largest",
        "options": [
          "Line 01 should be Largest ← 10",
          "Line 04 should be IF Number > Largest",
          "Line 02 should be FOR Count ← 0 TO 10",
          "Line 09 should be OUTPUT Number"
        ],
        "correct": 1,
        "hint": "Trace it with a few positive numbers. Does Largest ever change?",
        "why": "With <, a positive number is never less than 0, so Largest is never updated and 0 is always output. Using > replaces Largest whenever a bigger number is found. Starting Largest at 0 is fine because all the numbers are positive; 0 TO 10 would input 11 numbers; OUTPUT Number would output only the last number."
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
          "Use the Boolean operators AND, OR and NOT to build conditions"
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
            "h": "Comparison and Boolean operators",
            "body": "Comparison (relational) operators compare two values and give TRUE or FALSE. In pseudocode `=` means \"is equal to\" inside a condition, and `<>` means \"is not equal to\". Assignment always uses `←`, never `=`.\n\nBoolean operators combine conditions. **AND** is TRUE only if both conditions are TRUE. **OR** is TRUE if at least one is TRUE. **NOT** reverses a condition. Each side of AND/OR must be a full comparison: write `Age >= 13 AND Age <= 18`, not `Age >= 13 AND <= 18`.",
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
            "body": "A **library routine** is a ready-made, pre-tested subroutine supplied with the language, so you do not have to write it yourself. You need to know four:\n\n`MOD` and `DIV` give the remainder and the whole-number part of a division (they may appear as `17 MOD 5` or `MOD(17, 5)`). `ROUND(Value, Places)` rounds a value to the given number of decimal places: `ROUND(3.14159, 2)` gives 3.14 and `ROUND(7.5, 0)` gives 8. `RANDOM()` returns a random number between 0 and 1.\n\nTo simulate a dice, scale and round the random number: `ROUND(RANDOM() * 5, 0) + 1` gives a whole number from 1 to 6. (RANDOM() * 5 lies between 0 and 5; rounding gives 0 to 5; adding 1 gives 1 to 6.)",
            "code": "DECLARE Dice : INTEGER\nDECLARE Price : REAL\nDice ← ROUND(RANDOM() * 5, 0) + 1     // 1 to 6\nPrice ← ROUND(19.987, 2)              // 19.99\nOUTPUT \"You rolled \", Dice\nOUTPUT \"Price rounded to 2 places: \", Price",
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
        "q": "What is the value of 27 MOD 4?",
        "options": [
          "6",
          "3",
          "6.75",
          "7"
        ],
        "correct": 1,
        "hint": "MOD gives the remainder.",
        "why": "4 goes into 27 six times (24) with 3 left over, so 27 MOD 4 = 3. 6 is 27 DIV 4 and 6.75 is 27 / 4."
      },
      {
        "sub": "8.1a",
        "q": "Which data type is most suitable for storing a mobile phone number such as 07700 900123?",
        "options": [
          "INTEGER",
          "REAL",
          "STRING",
          "BOOLEAN"
        ],
        "correct": 2,
        "hint": "Would you ever do arithmetic on it? What about the leading 0?",
        "why": "A phone number is not used in calculations, can start with 0 and may contain spaces, so it should be a STRING. Stored as an INTEGER the leading zero would be lost."
      },
      {
        "sub": "8.1a",
        "q": "Which is the best reason for using a constant called VatRate instead of typing 0.2 throughout a program?",
        "options": [
          "Constants make the program run faster, because the computer does not need to look them up",
          "Constants can be changed by the user while the program runs, so the rate can be updated easily",
          "Constants use less memory than variables",
          "The value only needs changing in one place and cannot be changed accidentally while the program runs"
        ],
        "correct": 3,
        "hint": "Think about maintenance.",
        "why": "A constant gives the value a meaningful name, is changed in only one place if the rate changes, and cannot be altered while the program runs. A constant can never be changed by the user during execution."
      },
      {
        "sub": "8.1b",
        "q": "Which type of loop always executes its statements at least once?",
        "options": [
          "WHILE … ENDWHILE",
          "FOR … NEXT with a count of 0",
          "None of them",
          "REPEAT … UNTIL"
        ],
        "correct": 3,
        "hint": "Where is the condition tested?",
        "why": "REPEAT … UNTIL is a post-condition loop: the condition is tested after the body, so the body always runs at least once. A WHILE loop tests first, so it may run zero times."
      },
      {
        "sub": "8.1b",
        "q": "What is output when Mark is 65?",
        "code": "IF Mark >= 70\n  THEN\n    OUTPUT \"Distinction\"\n  ELSE\n    IF Mark >= 50\n      THEN\n        OUTPUT \"Pass\"\n      ELSE\n        OUTPUT \"Fail\"\n    ENDIF\nENDIF",
        "options": [
          "Distinction",
          "Pass",
          "Fail",
          "Pass and Fail"
        ],
        "correct": 1,
        "hint": "Test the conditions in order.",
        "why": "65 >= 70 is FALSE, so the ELSE part runs. Inside it, 65 >= 50 is TRUE, so \"Pass\" is output. Only one branch of an IF is ever executed, so \"Fail\" is not output as well."
      },
      {
        "sub": "8.1b",
        "q": "How many times is \"Hi\" output?",
        "code": "FOR Count ← 2 TO 10 STEP 2\n    OUTPUT \"Hi\"\nNEXT Count",
        "options": [
          "5",
          "9",
          "10",
          "4"
        ],
        "correct": 0,
        "hint": "List the values Count takes.",
        "why": "Count takes the values 2, 4, 6, 8 and 10, so \"Hi\" is output 5 times. 10 would be the answer without STEP 2; 4 forgets that 10 itself is included."
      },
      {
        "sub": "8.1b",
        "q": "What is output if Choice is 4?",
        "code": "CASE OF Choice\n    1 : OUTPUT \"Easy\"\n    2 : OUTPUT \"Medium\"\n    3 : OUTPUT \"Hard\"\n    OTHERWISE : OUTPUT \"Invalid\"\nENDCASE",
        "options": [
          "Invalid",
          "Easy",
          "Hard",
          "Nothing is output"
        ],
        "correct": 0,
        "hint": "Which line handles values not listed?",
        "why": "4 does not match 1, 2 or 3, so the OTHERWISE line runs and outputs \"Invalid\"."
      },
      {
        "sub": "8.1c",
        "q": "What is returned by SUBSTRING(\"Keyboard\", 4, 3)?",
        "options": [
          "\"eyb\"",
          "\"board\"",
          "\"ybo\"",
          "\"boa\""
        ],
        "correct": 3,
        "hint": "Number the letters from 1. The 3 is how many characters to take.",
        "why": "K=1, e=2, y=3, b=4, o=5, a=6. Starting at position 4 and taking 3 characters gives \"boa\". \"ybo\" would come from counting positions from 0."
      },
      {
        "sub": "8.1c",
        "q": "What is returned by LENGTH(\"IGCSE 2026\")?",
        "options": [
          "9",
          "8",
          "10",
          "11"
        ],
        "correct": 2,
        "hint": "Spaces are characters too.",
        "why": "I-G-C-S-E is 5 characters, the space is 1 and 2-0-2-6 is 4, giving 10. 9 forgets to count the space."
      },
      {
        "sub": "8.1c",
        "q": "What is the value of ROUND(7.456, 1)?",
        "options": [
          "7",
          "7.5",
          "7.4",
          "7.46"
        ],
        "correct": 1,
        "hint": "Round to 1 decimal place – look at the second decimal digit.",
        "why": "To 1 decimal place, 7.456 is between 7.4 and 7.5; the next digit is 5, so it rounds up to 7.5. 7.4 would be truncating, not rounding."
      },
      {
        "sub": "8.1c",
        "q": "Word ← \"Planet\". What is output by OUTPUT UCASE(SUBSTRING(Word, LENGTH(Word) - 2, 3))?",
        "options": [
          "\"LAN\"",
          "\"NET\"",
          "\"ANE\"",
          "\"net\""
        ],
        "correct": 1,
        "hint": "Work out LENGTH(Word) - 2 first.",
        "why": "LENGTH(\"Planet\") = 6, so the start position is 4. Positions 4–6 are \"net\", and UCASE turns it into \"NET\"."
      },
      {
        "sub": "8.1d",
        "q": "What is the main difference between a function and a procedure?",
        "options": [
          "A procedure must be declared globally",
          "A function can only be called once",
          "A function can have parameters but a procedure cannot",
          "A function returns a value; a procedure does not"
        ],
        "correct": 3,
        "hint": "Think about RETURNS.",
        "why": "A function always returns a single value and is used in an expression; a procedure performs a task and is run with CALL. Both can have parameters."
      },
      {
        "sub": "8.1d",
        "q": "Which statement about a local variable is true?",
        "options": [
          "It can only be accessed within the subroutine where it is declared",
          "It must have the same name as a global variable in the program",
          "It can be used anywhere in the program, including other subroutines",
          "It keeps its value after the program ends, ready for the next run"
        ],
        "correct": 0,
        "hint": "Local = inside the subroutine.",
        "why": "A local variable is declared inside a subroutine and exists only while that subroutine runs. A global variable, declared in the main program, can be used anywhere."
      },
      {
        "sub": "8.1d",
        "q": "What is output by this pseudocode?",
        "code": "FUNCTION Mystery(N : INTEGER) RETURNS INTEGER\n    RETURN N * N - 1\nENDFUNCTION\n\nOUTPUT Mystery(4)",
        "options": [
          "15",
          "12",
          "16",
          "8"
        ],
        "correct": 0,
        "hint": "Work out N * N first, then subtract 1.",
        "why": "Mystery(4) returns 4 * 4 - 1 = 15, because multiplication is done before subtraction. 12 comes from wrongly working out 4 * (4 - 1), and 16 forgets the - 1."
      },
      {
        "sub": "8.2",
        "q": "How many elements are in the array DECLARE Grid : ARRAY[1:5, 1:8] OF CHAR?",
        "options": [
          "40",
          "58",
          "8",
          "13"
        ],
        "correct": 0,
        "hint": "Rows × columns.",
        "why": "5 rows × 8 columns = 40 elements. 13 adds the dimensions instead of multiplying them."
      },
      {
        "sub": "8.2",
        "q": "The array Nums[1:4] holds 4, 9, 2, 7. What is output by OUTPUT Nums[Nums[3]]?",
        "options": [
          "7",
          "4",
          "9",
          "2"
        ],
        "correct": 2,
        "hint": "Work out the inner index first.",
        "why": "Nums[3] = 2, so the statement becomes OUTPUT Nums[2], which is 9. 2 is the value of the inner expression only."
      },
      {
        "sub": "8.3",
        "q": "Why might a program store data in a file instead of only in variables?",
        "options": [
          "Files are faster to access than RAM",
          "Variables cannot store text",
          "Data in a file remains after the program has ended",
          "Files do not need to be opened before use"
        ],
        "correct": 2,
        "hint": "What happens to variables when the program closes?",
        "why": "Variables are held in RAM and lost when the program ends. Files are on secondary storage, so the data persists and can be used next time. Files are actually slower to access than RAM, and must be opened first."
      },
      {
        "sub": "8.3",
        "q": "Which statement correctly reads one line from the file Data.txt into the variable Line?",
        "options": [
          "WRITEFILE \"Data.txt\", Line",
          "READFILE \"Data.txt\", Line",
          "INPUT \"Data.txt\", Line",
          "OPENFILE \"Data.txt\" FOR Line"
        ],
        "correct": 1,
        "hint": "Reading uses READFILE.",
        "why": "READFILE followed by the file name and the variable reads the next line. WRITEFILE would write Line to the file, and INPUT reads from the keyboard."
      },
      {
        "sub": "8.1a",
        "q": "What is the value of X after this statement is executed?",
        "code": "X ← (17 DIV 5) * 2 + (17 MOD 5)",
        "options": [
          "7",
          "8.8",
          "8",
          "3"
        ],
        "correct": 2,
        "hint": "DIV gives the whole-number part of a division; MOD gives the remainder.",
        "why": "17 DIV 5 = 3, so (3) * 2 = 6. 17 MOD 5 = 2, so X = 6 + 2 = 8. 7 swaps DIV and MOD (2 * 2 + 3); 8.8 uses ordinary division (3.4 * 2 + 2); 3 wrongly divides 17 by 5 * 2."
      },
      {
        "sub": "8.1b",
        "q": "What is output by this pseudocode?",
        "code": "Total ← 0\nFOR Outer ← 1 TO 4\n    FOR Inner ← Outer TO 4\n        Total ← Total + 1\n    NEXT Inner\nNEXT Outer\nOUTPUT Total",
        "options": [
          "16",
          "10",
          "4",
          "6"
        ],
        "correct": 1,
        "hint": "The start value of the inner loop changes on each pass of the outer loop.",
        "why": "The inner loop runs 4 times when Outer = 1, then 3, 2 and 1 times, so Total = 4 + 3 + 2 + 1 = 10. 16 assumes the inner loop always runs 4 times; 6 would come from starting the inner loop at Outer + 1; 4 counts only the outer loop."
      },
      {
        "sub": "8.1c",
        "q": "What is output by this pseudocode?",
        "code": "Word ← \"Computer\"\nResult ← \"\"\nFOR Index ← LENGTH(Word) TO 1 STEP -2\n    Result ← Result & SUBSTRING(Word, Index, 1)\nNEXT Index\nOUTPUT UCASE(Result)",
        "options": [
          "EUMC",
          "RETUPMOC",
          "OPTR",
          "RTPO"
        ],
        "correct": 3,
        "hint": "LENGTH(\"Computer\") is 8. Which positions does the loop visit?",
        "why": "Index takes the values 8, 6, 4, 2, giving the letters r, t, p, o, which are joined in that order and converted to upper case: RTPO. EUMC uses positions 7, 5, 3, 1; RETUPMOC is the whole word reversed (STEP -1); OPTR reverses the order in which the letters are added."
      },
      {
        "sub": "8.1d",
        "q": "What is output by this pseudocode?",
        "code": "DECLARE Total : INTEGER\n\nPROCEDURE Twice(Amount : INTEGER)\n    DECLARE Total : INTEGER\n    Total ← Amount * 2\nENDPROCEDURE\n\nTotal ← 5\nCALL Twice(Total)\nOUTPUT Total",
        "options": [
          "5",
          "10",
          "15",
          "0"
        ],
        "correct": 0,
        "hint": "Inside the procedure, which Total is being changed?",
        "why": "The procedure declares its own local variable called Total, so Total ← Amount * 2 changes only the local copy (10), which is lost when the procedure ends. The global Total is never changed, so 5 is output. 10 assumes the global variable was changed."
      },
      {
        "sub": "8.2",
        "q": "What is output by this pseudocode?",
        "code": "DECLARE Grid : ARRAY[1:3, 1:3] OF INTEGER\nFOR Row ← 1 TO 3\n    FOR Col ← 1 TO 3\n        Grid[Row, Col] ← Row * Col\n    NEXT Col\nNEXT Row\nTotal ← 0\nFOR Index ← 1 TO 3\n    Total ← Total + Grid[Index, 4 - Index]\nNEXT Index\nOUTPUT Total",
        "options": [
          "10",
          "14",
          "36",
          "9"
        ],
        "correct": 0,
        "hint": "List the three elements that are added: Grid[1, 3], then …",
        "why": "The elements added are Grid[1, 3] = 3, Grid[2, 2] = 4 and Grid[3, 1] = 3, so Total = 10. 14 adds the other diagonal, Grid[1, 1] + Grid[2, 2] + Grid[3, 3] = 1 + 4 + 9; 36 is the total of the whole grid."
      },
      {
        "sub": "8.2",
        "q": "The array Nums[1:5] holds 3, 8, 1, 6, 4. What does it hold after this code has run?",
        "code": "FOR Index ← 1 TO 4\n    Nums[Index] ← Nums[Index + 1]\nNEXT Index",
        "options": [
          "8, 1, 6, 4, 3",
          "3, 3, 3, 3, 3",
          "4, 4, 4, 4, 4",
          "8, 1, 6, 4, 4"
        ],
        "correct": 3,
        "hint": "Each element is overwritten by the one to its right. Is anything put into Nums[5]?",
        "why": "Each element is copied one place to the left: Nums[1] ← 8, Nums[2] ← 1, Nums[3] ← 6, Nums[4] ← 4. Nums[5] is never changed, so it still holds 4. The 3 is overwritten and lost, so this is not a rotation (8, 1, 6, 4, 3). Running the loop from 4 down to 1 would give 4, 4, 4, 4, 4."
      },
      {
        "sub": "8.3",
        "q": "Why should a program use CLOSEFILE after it has finished writing to a file?",
        "options": [
          "To delete the contents of the file ready for next time",
          "To make sure all the data is saved and the file is released so other programs can use it",
          "To encrypt the file so that it cannot be read by other users",
          "To move back to the first line so that it can be read straight away without opening it again"
        ],
        "correct": 1,
        "hint": "What could go wrong if the file were left open?",
        "why": "Closing the file makes sure all the data has been written to storage and releases the file so it can be opened again by this or another program. Closing does not delete or encrypt anything, and a file must be opened again (FOR READ) before it can be read."
      },
      {
        "sub": "8.3",
        "q": "The text file Colours.txt contains three lines: Red, Blue, Green. What does it contain after this code has run?",
        "code": "OPENFILE \"Colours.txt\" FOR READ\nREADFILE \"Colours.txt\", First\nREADFILE \"Colours.txt\", Second\nCLOSEFILE \"Colours.txt\"\nOPENFILE \"Colours.txt\" FOR WRITE\nWRITEFILE \"Colours.txt\", Second\nWRITEFILE \"Colours.txt\", First\nCLOSEFILE \"Colours.txt\"",
        "options": [
          "Blue, Red, Green",
          "Red, Blue, Green, Blue, Red",
          "Blue, Red",
          "Green, Blue, Red"
        ],
        "correct": 2,
        "hint": "What happens to a file’s existing contents when it is opened FOR WRITE?",
        "why": "First = \"Red\" and Second = \"Blue\". Opening a file FOR WRITE starts it again from empty, so the old lines (including Green) are lost, and only Blue then Red are written. Keeping Green, or adding to the end of the old lines, would need the data to be kept and written back."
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
        "q": "In a database table, what is a single row called?",
        "options": [
          "A primary key",
          "A query",
          "A field",
          "A record"
        ],
        "correct": 3,
        "hint": "A row holds all the data about one item.",
        "why": "A row is a record – all the data about one item. A field is a column (one category of data)."
      },
      {
        "sub": "9.1",
        "q": "Which data type is most suitable for the Price field (e.g. 29.99) in the GAMES table?",
        "options": [
          "Real",
          "Boolean",
          "Integer",
          "Text"
        ],
        "correct": 0,
        "hint": "Prices have a decimal part.",
        "why": "Prices include a fractional part, so real is needed. Integer would lose the .99, and text would stop calculations such as totals."
      },
      {
        "sub": "9.1",
        "q": "Which data type is most suitable for a field that records whether a game is multiplayer?",
        "options": [
          "Date/time",
          "Boolean",
          "Character",
          "Integer"
        ],
        "correct": 1,
        "hint": "There are only two possible values.",
        "why": "A field with only two values (true/false, yes/no) should be Boolean. Character would allow any single character, such as 'Q'."
      },
      {
        "sub": "9.1",
        "q": "How many fields does this table have?",
        "code": "Table: PETS\nPetID  PetName  Species  Age\nP01    Biscuit  Dog      4\nP02    Luna     Cat      2\nP03    Pip      Rabbit   1\nP04    Shadow   Cat      7\nP05    Rex      Dog      3",
        "options": [
          "4",
          "20",
          "6",
          "5"
        ],
        "correct": 0,
        "hint": "Fields are columns. Do not count the heading row as data.",
        "why": "There are 4 fields (columns): PetID, PetName, Species and Age. 5 is the number of records (rows of data), and 20 is the number of individual data items."
      },
      {
        "sub": "9.2",
        "q": "Why must the values in a primary key field be unique?",
        "options": [
          "So the database uses less storage",
          "So the table can be sorted alphabetically",
          "So each record can be identified without confusion",
          "So the field can be used in a SUM"
        ],
        "correct": 2,
        "hint": "What would happen if two records had the same key?",
        "why": "The primary key is used to identify exactly one record. If two records shared a key value, the database could not tell which record was meant when looking up, updating or deleting."
      },
      {
        "sub": "9.2",
        "q": "A table stores StudentID, FirstName, Surname and DateOfBirth. Which field should be the primary key?",
        "options": [
          "DateOfBirth",
          "StudentID",
          "FirstName",
          "Surname"
        ],
        "correct": 1,
        "hint": "Which value is guaranteed to be different for every student?",
        "why": "StudentID is issued uniquely to each student. Names and dates of birth can be shared by different students, so they cannot reliably identify a record."
      },
      {
        "sub": "9.3",
        "q": "Which SQL query lists the titles of all Puzzle games?",
        "options": [
          "SELECT Genre FROM GAMES WHERE Title = 'Puzzle';",
          "SELECT Title FROM GAMES WHERE Genre = 'Puzzle';",
          "SELECT GAMES FROM Title WHERE Genre = 'Puzzle';",
          "SELECT Title FROM GAMES ORDER BY 'Puzzle';"
        ],
        "correct": 1,
        "hint": "SELECT field FROM table WHERE condition.",
        "why": "SELECT names the field (Title), FROM names the table (GAMES), WHERE gives the condition. The second option swaps the field and table names; the last one shows the genre of a game called Puzzle."
      },
      {
        "sub": "9.3",
        "q": "Which game appears in the FIRST row of the result of this query?",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title            Genre       Price   Stock   Multiplayer\nG001    Star Racer       Racing      29.99   12      TRUE\nG002    Castle Quest     Adventure   19.99   0       FALSE\nG003    Pixel Football   Sports      39.99   7       TRUE\nG004    Ocean Explorer   Adventure   24.50   15      FALSE\nG005    Turbo Kart       Racing      34.99   4       TRUE\nG006    Puzzle Planet    Puzzle      9.99    25      FALSE\nG007    Dragon Isle      Adventure   44.99   3       TRUE\nG008    Court Kings      Sports      27.50   9       TRUE\n\nSELECT Title\nFROM GAMES\nORDER BY Price DESC;",
        "options": [
          "Turbo Kart",
          "Puzzle Planet",
          "Pixel Football",
          "Dragon Isle"
        ],
        "correct": 3,
        "hint": "DESC means largest first.",
        "why": "ORDER BY Price DESC puts the most expensive game first: Dragon Isle at 44.99. Puzzle Planet is the cheapest, so it would be first with ASC."
      },
      {
        "sub": "9.3",
        "q": "How many records are returned by this query?",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title            Genre       Price   Stock   Multiplayer\nG001    Star Racer       Racing      29.99   12      TRUE\nG002    Castle Quest     Adventure   19.99   0       FALSE\nG003    Pixel Football   Sports      39.99   7       TRUE\nG004    Ocean Explorer   Adventure   24.50   15      FALSE\nG005    Turbo Kart       Racing      34.99   4       TRUE\nG006    Puzzle Planet    Puzzle      9.99    25      FALSE\nG007    Dragon Isle      Adventure   44.99   3       TRUE\nG008    Court Kings      Sports      27.50   9       TRUE\n\nSELECT Title, Price\nFROM GAMES\nWHERE Price > 30;",
        "options": [
          "3",
          "4",
          "5",
          "2"
        ],
        "correct": 0,
        "hint": "Check each price: is it strictly greater than 30?",
        "why": "Pixel Football (39.99), Turbo Kart (34.99) and Dragon Isle (44.99) cost more than 30, giving 3 records. Star Racer (29.99) and Court Kings (27.50) are below 30."
      },
      {
        "sub": "9.3",
        "q": "Which clause would sort the results so that titles appear from Z to A?",
        "options": [
          "SORT Title DESC",
          "WHERE Title DESC",
          "ORDER BY Title DESC",
          "ORDER BY Title ASC"
        ],
        "correct": 2,
        "hint": "The sorting clause is ORDER BY; Z to A is descending.",
        "why": "ORDER BY Title DESC sorts text in descending order, Z to A. ASC would give A to Z; SORT is not an SQL keyword."
      },
      {
        "sub": "9.4",
        "q": "What is returned by this query?",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title            Genre       Price   Stock   Multiplayer\nG001    Star Racer       Racing      29.99   12      TRUE\nG002    Castle Quest     Adventure   19.99   0       FALSE\nG003    Pixel Football   Sports      39.99   7       TRUE\nG004    Ocean Explorer   Adventure   24.50   15      FALSE\nG005    Turbo Kart       Racing      34.99   4       TRUE\nG006    Puzzle Planet    Puzzle      9.99    25      FALSE\nG007    Dragon Isle      Adventure   44.99   3       TRUE\nG008    Court Kings      Sports      27.50   9       TRUE\n\nSELECT SUM(Stock)\nFROM GAMES\nWHERE Multiplayer = TRUE;",
        "options": [
          "75",
          "5",
          "35",
          "27"
        ],
        "correct": 2,
        "hint": "Add the Stock of the multiplayer games only.",
        "why": "The multiplayer games have stock 12, 7, 4, 3 and 9, which add up to 35. 5 is the number of multiplayer games (that would be COUNT), and 75 is the total stock of all games."
      },
      {
        "sub": "9.4",
        "q": "What is returned by this query?",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title            Genre       Price   Stock   Multiplayer\nG001    Star Racer       Racing      29.99   12      TRUE\nG002    Castle Quest     Adventure   19.99   0       FALSE\nG003    Pixel Football   Sports      39.99   7       TRUE\nG004    Ocean Explorer   Adventure   24.50   15      FALSE\nG005    Turbo Kart       Racing      34.99   4       TRUE\nG006    Puzzle Planet    Puzzle      9.99    25      FALSE\nG007    Dragon Isle      Adventure   44.99   3       TRUE\nG008    Court Kings      Sports      27.50   9       TRUE\n\nSELECT COUNT(*)\nFROM GAMES\nWHERE Price < 25;",
        "options": [
          "2",
          "4",
          "53.98",
          "3"
        ],
        "correct": 3,
        "hint": "COUNT counts records; it does not add prices.",
        "why": "Castle Quest (19.99), Ocean Explorer (24.50) and Puzzle Planet (9.99) cost less than 25, so COUNT returns 3. COUNT does not add up the prices."
      },
      {
        "sub": "9.4",
        "q": "What is wrong with the clause WHERE Genre = 'Racing' OR 'Sports'?",
        "options": [
          "OR cannot be used in SQL, so the two conditions must be split up",
          "Text values must not be in quotes in a WHERE clause",
          "The second condition is missing the field name: it should be OR Genre = 'Sports'",
          "It should use AND instead of OR to combine the two conditions"
        ],
        "correct": 2,
        "hint": "Each side of OR must be a full condition.",
        "why": "Each condition must be complete: Genre = 'Racing' OR Genre = 'Sports'. Changing to AND would return no records, because a game cannot have two genres at once."
      },
      {
        "sub": "9.4",
        "q": "How many records are returned by this query?",
        "code": "Table: GAMES (ReleaseDate field not shown)\nGameID  Title            Genre       Price   Stock   Multiplayer\nG001    Star Racer       Racing      29.99   12      TRUE\nG002    Castle Quest     Adventure   19.99   0       FALSE\nG003    Pixel Football   Sports      39.99   7       TRUE\nG004    Ocean Explorer   Adventure   24.50   15      FALSE\nG005    Turbo Kart       Racing      34.99   4       TRUE\nG006    Puzzle Planet    Puzzle      9.99    25      FALSE\nG007    Dragon Isle      Adventure   44.99   3       TRUE\nG008    Court Kings      Sports      27.50   9       TRUE\n\nSELECT Title\nFROM GAMES\nWHERE Genre = 'Adventure' AND Stock > 5;",
        "options": [
          "0",
          "1",
          "7",
          "3"
        ],
        "correct": 1,
        "hint": "Both conditions must be true for a record to be included.",
        "why": "Adventure games are Castle Quest (stock 0), Ocean Explorer (15) and Dragon Isle (3). Only Ocean Explorer also has Stock > 5, so 1 record is returned. 7 would be the answer if OR were used, and 3 is just the number of Adventure games."
      },
      {
        "sub": "9.3",
        "q": "Which part of an SQL query decides which RECORDS are included in the results?",
        "options": [
          "WHERE",
          "ORDER BY",
          "SELECT",
          "FROM"
        ],
        "correct": 0,
        "hint": "One clause chooses the fields; another chooses the records.",
        "why": "WHERE gives the condition that each record must meet. SELECT chooses which fields (columns) are shown, FROM names the table and ORDER BY only sorts."
      },
      {
        "sub": "9.1",
        "q": "How many fields and how many records are there in the FLIGHTS table?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE",
        "options": [
          "8 fields and 6 records",
          "6 fields and 9 records",
          "48 fields and 8 records",
          "6 fields and 8 records"
        ],
        "correct": 3,
        "hint": "Fields are columns and records are rows. Is the row of headings a record?",
        "why": "There are 6 columns (FlightID, Destination, Airline, Seats, Price, Direct), so 6 fields, and 8 rows of data, so 8 records. The heading row holds field names, not data, so it is not a record; 48 is the number of individual data items."
      },
      {
        "sub": "9.1",
        "q": "Which field and data type pairing for the FLIGHTS table is NOT appropriate?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE",
        "options": [
          "Seats – integer",
          "Price – real",
          "FlightID – integer",
          "Direct – Boolean"
        ],
        "correct": 2,
        "hint": "Look carefully at what the values in each field contain.",
        "why": "FlightID values such as F01 contain a letter, so they must be stored as text/alphanumeric, not integer. Seats is a whole number (integer), Price has decimals (real), and Direct is TRUE or FALSE (Boolean)."
      },
      {
        "sub": "9.2",
        "q": "Which field in the FLIGHTS table is the most suitable primary key?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE",
        "options": [
          "FlightID",
          "Destination",
          "Airline",
          "Price"
        ],
        "correct": 0,
        "hint": "The values must be unique now AND for every record added in the future.",
        "why": "FlightID is designed to identify each flight uniquely. Destination and Airline already repeat (Paris, SkyJet). Every Price in the table happens to be different at the moment, but two flights could easily have the same price in future, so it cannot be guaranteed unique."
      },
      {
        "sub": "9.2",
        "q": "A school database uses Surname as the primary key of its STUDENTS table. What problem will this cause?",
        "options": [
          "Surnames are too long to be used in a primary key, which must be short and numeric",
          "Two students with the same surname cannot both be stored, because each record must be uniquely identified",
          "A text field can never be used as a primary key, so it must be changed to a number field",
          "It will stop the table being sorted into alphabetical order of surname"
        ],
        "correct": 1,
        "hint": "What must be true of every value in a primary key field?",
        "why": "A primary key must be unique for every record, and surnames are often shared, so the second student with the same surname would be rejected. Text fields can be primary keys (e.g. a StudentID such as S0123), and the choice of key does not stop sorting."
      },
      {
        "sub": "9.3",
        "q": "Which record appears in the FIRST row of the output of this query?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE\n\nSELECT FlightID, Destination\nFROM FLIGHTS\nWHERE Airline = 'SkyJet'\nORDER BY Price;",
        "options": [
          "F07 Rome",
          "F01 Paris",
          "F03 Madrid",
          "F06 Oslo"
        ],
        "correct": 2,
        "hint": "Find the SkyJet flights first. With no ASC or DESC, which way does ORDER BY sort?",
        "why": "SkyJet flights are F01 (89.50), F03 (75.00) and F07 (95.00). ORDER BY sorts in ascending order unless DESC is given, so the cheapest, F03 Madrid, comes first. F07 Rome would be first with DESC; F01 Paris is first only in the original table order; F06 is a Nordic flight."
      },
      {
        "sub": "9.3",
        "q": "How many records are returned by this query?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE\n\nSELECT Destination\nFROM FLIGHTS\nWHERE Seats >= 160;",
        "options": [
          "3",
          "2",
          "8",
          "4"
        ],
        "correct": 3,
        "hint": "Does >= include 160 itself?",
        "why": "Flights with 160 or more seats are F01 (180), F03 (200), F05 (160) and F07 (180), so 4 records are returned. 3 leaves out F05, treating >= as >. The query returns one record per matching flight, even though Paris appears twice."
      },
      {
        "sub": "9.4",
        "q": "What is returned by this query?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE\n\nSELECT COUNT(*)\nFROM FLIGHTS\nWHERE Airline = 'AirBlue' OR Price < 90;",
        "options": [
          "5",
          "6",
          "1",
          "3"
        ],
        "correct": 0,
        "hint": "A record is counted once if EITHER condition is true.",
        "why": "AirBlue flights are F02, F05 and F08. Flights under 90 are F01, F03 and F08. F08 meets both conditions but is counted only once: F01, F02, F03, F05, F08 = 5. 6 counts F08 twice; 1 is the answer with AND (only F08)."
      },
      {
        "sub": "9.4",
        "q": "What is returned by this query?",
        "code": "Table: FLIGHTS\nFlightID  Destination  Airline  Seats  Price   Direct\nF01       Paris        SkyJet   180    89.50   TRUE\nF02       Rome         AirBlue  150    120.00  FALSE\nF03       Madrid       SkyJet   200    75.00   TRUE\nF04       Berlin       Nordic   120    99.99   TRUE\nF05       Paris        AirBlue  160    110.00  FALSE\nF06       Oslo         Nordic   90     145.00  TRUE\nF07       Rome         SkyJet   180    95.00   TRUE\nF08       Lisbon       AirBlue  140    82.50   FALSE\n\nSELECT SUM(Seats)\nFROM FLIGHTS\nWHERE Destination = 'Paris' OR Destination = 'Rome';",
        "options": [
          "4",
          "670",
          "340",
          "0"
        ],
        "correct": 1,
        "hint": "Add up the Seats of every flight to either city.",
        "why": "Paris flights have 180 and 160 seats; Rome flights have 150 and 180. 180 + 160 + 150 + 180 = 670. 4 is the number of matching flights (COUNT), 340 is Paris only, and 0 would be returned with AND, because no flight has two destinations."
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
        "q": "Which gate gives an output of 1 only when BOTH of its inputs are 1?",
        "options": [
          "OR",
          "XOR",
          "AND",
          "NAND"
        ],
        "correct": 2,
        "hint": "Both must be on.",
        "why": "AND outputs 1 only for inputs 1, 1. OR outputs 1 if either input is 1, and NAND outputs 0 for inputs 1, 1."
      },
      {
        "sub": "10.1",
        "q": "How many rows (not counting the heading) are needed in a truth table for a circuit with three inputs?",
        "options": [
          "8",
          "3",
          "6",
          "9"
        ],
        "correct": 0,
        "hint": "Each input doubles the number of combinations.",
        "why": "2 × 2 × 2 = 8 combinations (000 to 111). 6 comes from wrongly multiplying 3 × 2."
      },
      {
        "sub": "10.1",
        "q": "Which description matches the symbol for a NOT gate?",
        "options": [
          "A D shape with a flat back",
          "A triangle with a small circle at its tip",
          "A D shape with a small circle on the output",
          "A shield shape with an extra curved line behind it"
        ],
        "correct": 1,
        "hint": "NOT has one input and inverts it.",
        "why": "NOT is a triangle with an inverting bubble. A D shape with a bubble is NAND, the shield with an extra line is XOR and the plain D shape is AND."
      },
      {
        "sub": "10.2",
        "q": "What is the output of an XOR gate when A = 1 and B = 1?",
        "options": [
          "1",
          "0",
          "It depends on the previous output",
          "Undefined"
        ],
        "correct": 1,
        "hint": "XOR is 1 only when the inputs are different.",
        "why": "Both inputs are the same, so XOR outputs 0. An OR gate would output 1 here – that row is the only difference between OR and XOR."
      },
      {
        "sub": "10.2",
        "q": "Which gate gives an output of 1 ONLY when both inputs are 0?",
        "options": [
          "XOR",
          "NOT",
          "NOR",
          "NAND"
        ],
        "correct": 2,
        "hint": "Neither A nor B.",
        "why": "NOR is the opposite of OR: OR is 0 only for 0, 0, so NOR is 1 only for 0, 0. NAND is 1 for three of the four rows."
      },
      {
        "sub": "10.2",
        "q": "What is the output of a NAND gate when A = 1 and B = 0?",
        "options": [
          "1",
          "0",
          "It cannot be determined",
          "The same as an AND gate"
        ],
        "correct": 0,
        "hint": "Work out AND first, then flip it.",
        "why": "1 AND 0 = 0, so NAND gives NOT 0 = 1. A NAND gate only outputs 0 when both inputs are 1."
      },
      {
        "sub": "10.2",
        "q": "The output column of a two-input gate, for inputs 00, 01, 10, 11 in that order, is 0, 1, 1, 0. Which gate is it?",
        "options": [
          "XOR",
          "NAND",
          "OR",
          "NOR"
        ],
        "correct": 0,
        "hint": "Output is 1 when the inputs are different.",
        "why": "XOR gives 0110. OR would give 0111 (1 for inputs 1, 1), NAND 1110 and NOR 1000."
      },
      {
        "sub": "10.3",
        "q": "A and B go into an OR gate, and the output of the OR gate goes into a NOT gate whose output is X. Which expression describes this circuit?",
        "options": [
          "X = (NOT A) OR B",
          "X = NOT (A OR B)",
          "X = (NOT A) OR (NOT B)",
          "X = A NOT B"
        ],
        "correct": 1,
        "hint": "The NOT acts on the output of the OR gate.",
        "why": "The NOT inverts the whole OR result, so X = NOT (A OR B) – this behaves like a NOR gate. (NOT A) OR B would put the NOT only on input A."
      },
      {
        "sub": "10.3",
        "q": "For X = (A AND B) OR (NOT C), what is X when A = 0, B = 1 and C = 0?",
        "options": [
          "It cannot be worked out without a circuit diagram",
          "It depends on the previous output",
          "1",
          "0"
        ],
        "correct": 2,
        "hint": "Work out each bracket separately.",
        "why": "A AND B = 0 AND 1 = 0. NOT C = NOT 0 = 1. Then 0 OR 1 = 1. Forgetting to apply NOT to C gives 0."
      },
      {
        "sub": "10.3",
        "q": "How many logic gates are needed to draw the circuit for X = (A OR B) AND (NOT C)?",
        "options": [
          "5",
          "2",
          "3",
          "4"
        ],
        "correct": 2,
        "hint": "Count the gate names in the expression.",
        "why": "There are three gate names: OR, NOT and AND, so three gates. NOT is a gate even though it has only one input."
      },
      {
        "sub": "10.4",
        "q": "For X = (A XOR B) AND C, in how many rows of the 8-row truth table is X = 1?",
        "options": [
          "1",
          "3",
          "4",
          "2"
        ],
        "correct": 3,
        "hint": "C must be 1, and A and B must be different.",
        "why": "X = 1 needs C = 1 and A ≠ B: rows 011 and 101 only, so 2 rows. 4 would be the count if only C = 1 were needed."
      },
      {
        "sub": "10.4",
        "q": "For X = (NOT (A AND B)) OR C, which input combination gives X = 0?",
        "options": [
          "A = 0, B = 0, C = 0",
          "A = 1, B = 1, C = 1",
          "A = 0, B = 1, C = 0",
          "A = 1, B = 1, C = 0"
        ],
        "correct": 3,
        "hint": "For OR to give 0, both of its inputs must be 0.",
        "why": "X = 0 only if C = 0 and NOT (A AND B) = 0, which means A AND B = 1, so A = 1 and B = 1. With C = 1 the output would be 1."
      },
      {
        "sub": "10.4",
        "q": "In the standard binary order for a 3-input truth table (A, B, C), what is the 6th row?",
        "options": [
          "0 1 1",
          "1 0 0",
          "1 1 0",
          "1 0 1"
        ],
        "correct": 3,
        "hint": "The rows count 0 to 7 in binary; the 6th row is the number 5.",
        "why": "Rows are 000, 001, 010, 011, 100, 101, … so the 6th row is 101 (5 in binary). 110 is the 7th row."
      },
      {
        "sub": "10.5",
        "q": "A light L comes on when it is dark (D = 1) and either movement is detected (M = 1) or a manual switch is on (S = 1). Which expression is correct?",
        "options": [
          "L = D OR (M AND S)",
          "L = D AND (M OR S)",
          "L = D AND M AND S",
          "L = (D AND M) OR S"
        ],
        "correct": 1,
        "hint": "\"Either … or\" groups two inputs together.",
        "why": "It must be dark AND (movement OR switch). (D AND M) OR S would turn the light on in daylight whenever the switch was on."
      },
      {
        "sub": "10.5",
        "q": "A heater H turns on when the temperature is low (T = 1) and the window is closed. The window input W is 1 when the window is open. Which expression is correct?",
        "options": [
          "H = T AND (NOT W)",
          "H = T OR (NOT W)",
          "H = (NOT T) AND W",
          "H = T AND W"
        ],
        "correct": 0,
        "hint": "Window closed means W = 0.",
        "why": "A closed window is W = 0, which is NOT W, so H = T AND (NOT W). T AND W would heat the room only when the window is open."
      },
      {
        "sub": "10.5",
        "q": "A buzzer sounds when either switch A or switch B is pressed, but not when both are pressed. Which gate is needed?",
        "options": [
          "OR",
          "NAND",
          "AND",
          "XOR"
        ],
        "correct": 3,
        "hint": "\"Either … but not both\".",
        "why": "XOR outputs 1 when exactly one input is 1. OR would also sound the buzzer when both switches are pressed."
      },
      {
        "sub": "10.1",
        "q": "For X = A AND (NOT B), which inputs give X = 1?",
        "options": [
          "A = 1, B = 0",
          "A = 0, B = 1",
          "A = 1, B = 1",
          "A = 0, B = 0"
        ],
        "correct": 0,
        "hint": "Both inputs to the AND gate must be 1.",
        "why": "AND needs both of its inputs to be 1: A = 1 and NOT B = 1, so B = 0. With B = 1, NOT B is 0 and X = 0; with A = 0, X = 0 whatever B is."
      },
      {
        "sub": "10.1",
        "q": "The output of a two-input OR gate is 0. What can you conclude about its inputs?",
        "options": [
          "At least one input is 0",
          "Exactly one input is 1",
          "Both inputs are 0",
          "Both inputs are 1"
        ],
        "correct": 2,
        "hint": "How many 1s does it take to make an OR gate output 1?",
        "why": "An OR gate outputs 1 if at least one input is 1, so an output of 0 means neither input is 1: both are 0. “At least one input is 0” is true but not enough, because 0 and 1 would give an output of 1."
      },
      {
        "sub": "10.2",
        "q": "Both inputs of a NAND gate are connected to the same input A. What is the output?",
        "options": [
          "Always 1",
          "Always 0",
          "A",
          "NOT A"
        ],
        "correct": 3,
        "hint": "Work out the output when A = 0 and when A = 1.",
        "why": "If A = 0 the gate receives 0 and 0, so NAND gives 1. If A = 1 it receives 1 and 1, so NAND gives 0. The output is always the opposite of A, so the gate behaves as a NOT gate."
      },
      {
        "sub": "10.3",
        "q": "A and B are the inputs to a NAND gate (output P). B and C are the inputs to an OR gate (output Q). P and Q are the inputs to an AND gate with output X. Which expression is correct?",
        "options": [
          "X = (A AND B) NAND (B OR C)",
          "X = (A NAND B) AND (B OR C)",
          "X = (A NAND B) OR (B AND C)",
          "X = A NAND (B AND (B OR C))"
        ],
        "correct": 1,
        "hint": "Write P and Q separately first, then combine them with the final gate.",
        "why": "P = A NAND B and Q = B OR C, and the final gate is AND, so X = (A NAND B) AND (B OR C). The first option uses NAND as the final gate, the second swaps the OR and AND gates, and the last feeds A straight into the final gate."
      },
      {
        "sub": "10.3",
        "q": "For X = (A NOR B) XOR (B AND C), which input combination gives X = 1?",
        "options": [
          "A = 0, B = 1, C = 0",
          "A = 0, B = 1, C = 1",
          "A = 1, B = 0, C = 1",
          "A = 1, B = 1, C = 0"
        ],
        "correct": 1,
        "hint": "Work out each bracket separately for each option, then apply XOR.",
        "why": "For A = 0, B = 1, C = 1: A NOR B = 0 and B AND C = 1, and 0 XOR 1 = 1. In each of the other options both brackets are 0 (for example 0, 1, 0 gives NOR = 0 and AND = 0), and 0 XOR 0 = 0."
      },
      {
        "sub": "10.4",
        "q": "For X = (A OR B) AND (NOT (B AND C)), in how many rows of the 8-row truth table is X = 1?",
        "options": [
          "3",
          "5",
          "6",
          "4"
        ],
        "correct": 3,
        "hint": "X = 1 needs A OR B = 1, and B and C must not both be 1.",
        "why": "A OR B = 1 in 6 rows (all except 000 and 001). Of these, B AND C = 1 in 011 and 111, which must be removed. That leaves 010, 100, 101 and 110: 4 rows. 6 forgets the NOT (B AND C) part."
      },
      {
        "sub": "10.5",
        "q": "An alarm A sounds if the door is opened (D = 1) while the system is switched on (S = 1), or if a window is broken (W = 1) at any time. Which expression is correct?",
        "options": [
          "A = D AND (S OR W)",
          "A = (D OR S) AND W",
          "A = (D AND S) OR W",
          "A = (D XOR S) OR W"
        ],
        "correct": 2,
        "hint": "“At any time” means one input works on its own.",
        "why": "The door only matters when the system is on, so D AND S are grouped; a broken window sounds the alarm on its own, so it is ORed: (D AND S) OR W. D AND (S OR W) would ignore a broken window unless the door were open."
      },
      {
        "sub": "10.5",
        "q": "A machine M runs only if exactly one of two operators is pressing their start button (P = 1 or Q = 1) and the safety guard is closed. The guard input G is 1 when the guard is open. Which expression is correct?",
        "options": [
          "M = (P XOR Q) AND (NOT G)",
          "M = (P OR Q) AND (NOT G)",
          "M = (P XOR Q) AND G",
          "M = (P XOR Q) OR (NOT G)"
        ],
        "correct": 0,
        "hint": "“Exactly one” and “closed” are the key phrases.",
        "why": "Exactly one button pressed is P XOR Q, and the guard is closed when G = 0, which is NOT G. Both must be true, so they are joined by AND. OR in the first bracket would also allow both buttons; using G would run the machine with the guard open."
      }
    ],
    "written": [
      {
        "sub": "10.4",
        "q": "Complete the truth table for the logic expression X = (A OR B) AND (NOT C). Show the 8 rows in order.",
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
        "marks": 7,
        "markScheme": [
          "(a) NOT F used for \"tank not full\"",
          "(a) (NOT F) AND S grouped in brackets",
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
          "head": [
            "A",
            "B",
            "P = NOT (A AND B)",
            "Q = (NOT A) AND (NOT B)"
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
