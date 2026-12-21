/* More hands-on coding: two additional self-contained challenges per lesson. */
export const EXTRA_EXERCISES = {
  "hello": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "Hello coder\n5",
      "hint": "print() sends output to the console; it does not ask for input or save a value. Strings use quotation marks, while numbers can be printed directly. You can pass several values separated by commas, and Python inserts spaces between them."
    },
    {
      "title": "Independent challenge",
      "prompt": "Change the output to show your name and the result of 6 * 7 on separate lines. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "Coder\n42",
      "hint": "Watch out for this common mistake: Confusing print(\"3 + 4\") with print(3 + 4): the first displays text while the second calculates 7."
    }
  ],
  "variables": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "Score: 10",
      "hint": "Assignment stores a reference under a name. Python executes statements from top to bottom, so reassignment replaces the value you will use next. Meaningful names improve readability, and strings and numbers are different types."
    },
    {
      "title": "Independent challenge",
      "prompt": "Track a points total starting at 10. Add 5, subtract 3 and print the result. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "12",
      "hint": "Watch out for this common mistake: Writing score + 2 without reassigning it; that expression does not update score."
    }
  ],
  "maths": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "2 17",
      "hint": "Python follows order of operations: powers first, then multiplication and division, then addition and subtraction. / creates division results; // performs floor division; % gives the remainder. Parentheses make intentions clear."
    },
    {
      "title": "Independent challenge",
      "prompt": "Turn 250 seconds into full minutes and remaining seconds with // and %. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "4 10",
      "hint": "Watch out for this common mistake: Treating ^ as exponentiation. In Python use **; ^ has a different bitwise meaning."
    }
  ],
  "conditions": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "warm",
      "hint": "An if/elif/else chain tests conditions in order and runs the first matching branch. Comparisons use ==, !=, <, <=, > and >=. Indentation tells Python which lines belong to a branch."
    },
    {
      "title": "Independent challenge",
      "prompt": "Write a grade checker with A for 80+, B for 60+, otherwise C. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "B",
      "hint": "Watch out for this common mistake: Using = instead of == inside a comparison, or forgetting the colon or indentation."
    }
  ],
  "loops": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "5\n3\n1",
      "hint": "A for loop takes each value from an iterable in turn. range(start, stop, step) includes start but excludes stop; an optional step can count backwards. The body runs once for each value."
    },
    {
      "title": "Independent challenge",
      "prompt": "Print every even number from 2 to 12 using range, without writing six separate print calls. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "2\n4\n6\n8\n10\n12",
      "hint": "Watch out for this common mistake: Expecting range(1, 5) to include 5 or forgetting to indent the body."
    }
  ],
  "lists": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "9 3",
      "hint": "Lists are mutable ordered collections. Access an element with a zero-based index, use append() to add a value, and len() to count elements. A negative index counts backward from the end."
    },
    {
      "title": "Independent challenge",
      "prompt": "Build a shopping list, append an item, replace the first item and print the last. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "apples",
      "hint": "Watch out for this common mistake: Using scores[3] when a three-item list only has indexes 0, 1 and 2."
    }
  ],
  "functions": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "106.0",
      "hint": "A function groups reusable logic, accepts inputs through parameters and optionally returns a value. print() displays information; return provides a result that callers can store and reuse. Code after return in that branch does not run."
    },
    {
      "title": "Independent challenge",
      "prompt": "Define area_rectangle(w, h) returning w*h; call it twice with different sizes. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "15\n14",
      "hint": "Watch out for this common mistake: Using print() inside a function when another part of the program needs the returned result."
    }
  ],
  "dictionary": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "0\n5",
      "hint": "Dictionaries map unique keys to values. You can retrieve data with square brackets, use get() to avoid an error for missing keys, and update a value through assignment. Dictionaries are useful for structured records and counts."
    },
    {
      "title": "Independent challenge",
      "prompt": "Create a dictionary of subject scores; update one subject and print an average. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "85",
      "hint": "Watch out for this common mistake: Trying to use a numeric position instead of the key or reading a missing key with brackets."
    }
  ],
  "strings": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "python",
      "hint": "Strings are immutable sequences of characters. Indexing and slicing select characters, while methods such as strip(), lower(), upper() and replace() create new strings. len() counts characters, including spaces."
    },
    {
      "title": "Independent challenge",
      "prompt": "Take \"  hello WORLD  \", trim the spaces and print it in title case. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "Hello World",
      "hint": "Watch out for this common mistake: Thinking text.upper() changes text automatically; save or use the returned string."
    }
  ],
  "project": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "League points: 14",
      "hint": "A mini program needs a clear input, a calculation or decision, and an output. Split a problem into smaller steps, choose good variable names, then test normal and edge cases. Debug one stage at a time."
    },
    {
      "title": "Independent challenge",
      "prompt": "Ask how many quiz questions were answered correctly, then how many were wrong (two input() calls, each turned into a whole number). Print the percentage correct, rounded to a whole number with round(). Typing 7 and then 3 should print 70. PyQuest checks it by typing its own answers into your input() calls, so work the answer out from what is typed.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "70",
      "hint": "correct = int(input(\"Correct: \")), and the same for wrong. The percentage is correct / (correct + wrong) * 100; print(round(...)) it. Watch out: \"7\" + \"3\" is \"73\", so convert before adding.",
      "cases": [
        {
          "inputs": [
            "7",
            "3"
          ],
          "expected": "70"
        },
        {
          "inputs": [
            "9",
            "1"
          ],
          "expected": "90"
        },
        {
          "inputs": [
            "1",
            "2"
          ],
          "expected": "33"
        },
        {
          "inputs": [
            "0",
            "4"
          ],
          "expected": "0"
        }
      ]
    }
  ],
  "while": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "1\n2\n4\n8",
      "hint": "A while loop repeats while its condition remains true. It is useful when you do not know the number of iterations in advance. Track changing state and decide what ends the loop."
    },
    {
      "title": "Independent challenge",
      "prompt": "Ask for a number of tickets with input(). While the answer is not a whole number (use isdigit()) or is below 1 or above 6, print Choose 1 to 6 and ask again. Then print Cost: and the price at 4 each. Typing two, then 9, then 3 should print Choose 1 to 6 twice and then Cost: 12. PyQuest checks it by typing its own answers into your input() calls, so work the answer out from what is typed.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "Choose 1 to 6\nChoose 1 to 6\nCost: 12",
      "hint": "Keep the answer as text first: text = input(\"Tickets: \"). The loop condition is not text.isdigit() or int(text) < 1 or int(text) > 6; inside the loop, print the message and ask again. After the loop, tickets = int(text). Watch out: forgetting to ask again inside the loop makes it run for ever.",
      "cases": [
        {
          "inputs": [
            "two",
            "9",
            "3"
          ],
          "expected": "Choose 1 to 6\nChoose 1 to 6\nCost: 12"
        },
        {
          "inputs": [
            "6"
          ],
          "expected": "Cost: 24"
        },
        {
          "inputs": [
            "0",
            "-1",
            "1"
          ],
          "expected": "Choose 1 to 6\nChoose 1 to 6\nCost: 4"
        }
      ]
    }
  ],
  "booleans": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "True",
      "hint": "Boolean expressions evaluate to True or False. and requires both parts; or needs at least one; not reverses a result. Use parentheses to make more complex conditions easy to read."
    },
    {
      "title": "Independent challenge",
      "prompt": "Create a condition that allows access only when a student has a pass and has completed the safety check. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "True",
      "hint": "Watch out for this common mistake: Writing and when you really mean or, or comparing strings and numbers without conversion."
    }
  ],
  "tuples": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "11",
      "hint": "Tuples are ordered and usually used for groups of related, fixed values. They support indexes, iteration and unpacking but not element reassignment. A single-item tuple needs a trailing comma."
    },
    {
      "title": "Independent challenge",
      "prompt": "Store three RGB values in a tuple and unpack them into red, green and blue. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "120 60 240",
      "hint": "Watch out for this common mistake: Writing (5) and expecting a tuple; the one-item tuple is (5,)."
    }
  ],
  "sets": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "['A', 'B']",
      "hint": "Sets store unique hashable items and make membership tests convenient. Their order should not be relied on. Convert a list to a set to remove duplicates; use sorted() when a predictable display order matters."
    },
    {
      "title": "Independent challenge",
      "prompt": "Find how many different letters appear in the word \"banana\". Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "3",
      "hint": "Watch out for this common mistake: Assuming elements always print in the order they were added."
    }
  ],
  "slicing": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "bd\nfedcba",
      "hint": "For sequence[start:stop:step], start is included and stop is excluded. Missing values use the sequence boundaries. Negative indexes count from the end, and a negative step reverses direction."
    },
    {
      "title": "Independent challenge",
      "prompt": "Use slicing to extract the middle three characters of \"ABCDEFG\" and reverse \"PYTHON\". Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "CDE\nNOHTYP",
      "hint": "Watch out for this common mistake: Thinking the stop position is included or confusing a slice with a single index."
    }
  ],
  "fstrings": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "Mia: 85%",
      "hint": "An f-string evaluates expressions inside braces and inserts their results into text. You can format numbers, for example :.2f for two decimal places. Keep quotes balanced and choose readable expressions."
    },
    {
      "title": "Independent challenge",
      "prompt": "Print a receipt with a product, quantity and price formatted to two decimal places. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "Book: 2 x $3.50",
      "hint": "Watch out for this common mistake: Forgetting the f prefix and printing braces literally."
    }
  ],
  "nested-loops": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "0 0\n0 1\n0 2\n1 0\n1 1\n1 2",
      "hint": "For each outer-loop iteration, the inner loop runs all of its steps. The total number of iterations often multiplies (rows × columns). A nested loop is useful for grids and comparing pairs."
    },
    {
      "title": "Independent challenge",
      "prompt": "Print a 4 × 3 rectangle of # characters without writing 12 separate prints. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "###\n###\n###\n###",
      "hint": "Watch out for this common mistake: Putting a line intended for the inner loop at the wrong indentation level."
    }
  ],
  "sorting": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "[9, 1, 4]\n[9, 4, 1]",
      "hint": "sorted(sequence) returns a new ordered list; list.sort() changes the original list in place. Both can take reverse=True or a key function. Know whether you need the old ordering afterwards."
    },
    {
      "title": "Independent challenge",
      "prompt": "Sort some names alphabetically, then sort the same names in reverse. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "['Amy', 'Kai', 'Zoe']\n['Zoe', 'Kai', 'Amy']",
      "hint": "Watch out for this common mistake: Writing values = values.sort(); sort() returns None."
    }
  ],
  "comprehensions": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "[4, 16]",
      "hint": "[expression for item in iterable if condition] builds a new list. It combines a loop, optional filter and transformation. Write the expanded loop first if the comprehension becomes hard to read."
    },
    {
      "title": "Independent challenge",
      "prompt": "Build a list of cubes of the odd numbers from 1 to 9. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "[1, 27, 125, 343, 729]",
      "hint": "Watch out for this common mistake: Confusing the filter condition with the transformation expression."
    }
  ],
  "exceptions": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "0",
      "hint": "Try blocks run code that may fail; an except clause catches a specific error so you can recover. Catch the narrowest relevant exception. A finally block is useful for cleanup even when an error occurs."
    },
    {
      "title": "Independent challenge",
      "prompt": "Ask for a decimal number with float(input(...)). If float() raises ValueError, print Not a number and ask again. Once it works, print the number doubled. Typing abc and then 4.5 should print Not a number and then 9.0. PyQuest checks it by typing its own answers into your input() calls, so work the answer out from what is typed.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "Not a number\n9.0",
      "hint": "Use while True: with try: value = float(input(\"Number: \")) and break inside it, and except ValueError: print(\"Not a number\"). After the loop, print(value * 2). Watch out: a bare except catches every error and can hide real mistakes.",
      "cases": [
        {
          "inputs": [
            "abc",
            "4.5"
          ],
          "expected": "Not a number\n9.0"
        },
        {
          "inputs": [
            "2"
          ],
          "expected": "4.0"
        },
        {
          "inputs": [
            "",
            "x1",
            "0.25"
          ],
          "expected": "Not a number\nNot a number\n0.5"
        }
      ]
    }
  ],
  "modules": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "6",
      "hint": "A module contains reusable Python functions and values. import math lets you use math.sqrt; from math import sqrt imports that name directly. Using standard libraries saves writing common algorithms yourself."
    },
    {
      "title": "Independent challenge",
      "prompt": "Use math.pi to calculate the area of a circle with radius 3. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "28.27",
      "hint": "Watch out for this common mistake: Naming your own file math.py and unintentionally hiding the standard library math module."
    }
  ],
  "randomness": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "red",
      "hint": "Pseudo-random values are produced by an algorithm; seeding lets you reproduce a sequence for testing. randint(a,b) includes both endpoints, whereas choice() selects from a sequence."
    },
    {
      "title": "Independent challenge",
      "prompt": "Make a repeatable simulation of ten coin flips and count heads. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "7",
      "hint": "Watch out for this common mistake: Assuming a seeded sequence is secure for passwords or security tokens."
    }
  ],
  "enumerate": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "1 A\n2 B",
      "hint": "enumerate(iterable, start=0) produces index-value pairs. It removes the need to maintain a separate counter, reducing off-by-one mistakes. The optional start helps with human-friendly numbering."
    },
    {
      "title": "Independent challenge",
      "prompt": "Display a numbered to-do list starting at 1. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "1 code\n2 test\n3 save",
      "hint": "Watch out for this common mistake: Using for item in names then assuming item is its numeric position."
    }
  ],
  "zip": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "[('Kai', 8), ('Jo', 9)]",
      "hint": "zip() pairs matching positions from multiple iterables and stops when the shortest runs out. Use it to process corresponding data, but make sure lists align correctly."
    },
    {
      "title": "Independent challenge",
      "prompt": "Pair three products with three prices and print a formatted receipt. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "pen 2\nbook 7\nbag 12",
      "hint": "Watch out for this common mistake: Expecting zip to keep extra items from a longer list automatically."
    }
  ],
  "sets-advanced": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "[1, 2]\n[1, 2, 3, 4]",
      "hint": "Union combines all distinct values; intersection keeps shared values; difference keeps values from the first set only. Use union, intersection and difference operations or the named methods."
    },
    {
      "title": "Independent challenge",
      "prompt": "Find students who joined both clubs and those who joined only the first club. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "['B']\n['A', 'C']",
      "hint": "Watch out for this common mistake: Confusing difference (a-b) with symmetric difference (a^b)."
    }
  ],
  "recursion": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "10",
      "hint": "Recursive functions need a base case that stops the process and a recursive step that makes the remaining problem smaller. Each call has its own local values. Without progress towards the base case, recursion fails."
    },
    {
      "title": "Independent challenge",
      "prompt": "Write a recursive function that sums the first n nonnegative integers. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "15",
      "hint": "Watch out for this common mistake: Writing a recursive call without returning its result or without a base case."
    }
  ],
  "classes": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "1",
      "hint": "A class defines the structure and methods of objects; each instance has its own data. __init__ sets initial state and self refers to that specific object. Instances can call methods to update their state."
    },
    {
      "title": "Independent challenge",
      "prompt": "Create a Student class holding a name and a method that introduces them. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "Hi, I am Mia",
      "hint": "Watch out for this common mistake: Forgetting self in a method or using a local variable instead of self.value."
    }
  ],
  "inheritance": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "flying",
      "hint": "A subclass reuses behavior from a parent class and may add or override methods. super() calls parent methods when you want to extend rather than replace them. Prefer inheritance for genuine is-a relationships."
    },
    {
      "title": "Independent challenge",
      "prompt": "Build Shape and Rectangle classes where Rectangle has an area() method. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "20",
      "hint": "Watch out for this common mistake: Assuming a child method and parent method both run automatically after an override."
    }
  ],
  "lambda": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "[('B', 2), ('A', 4)]",
      "hint": "lambda parameters: expression makes a short function. It is commonly used as the key for sorted(), map() or filter(). For multiple steps or complicated logic, define a normal function."
    },
    {
      "title": "Independent challenge",
      "prompt": "Sort a list of (name, score) pairs from highest to lowest score. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "[('Ben', 9), ('Cara', 6), ('Alex', 4)]",
      "hint": "Watch out for this common mistake: Trying to put assignments, loops or many statements inside one lambda expression."
    }
  ],
  "generators": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "[0, 1, 4, 9]",
      "hint": "A generator produces items lazily when iteration asks for them, rather than building the full list immediately. yield pauses execution and resumes at the next request. This can help memory usage for long sequences."
    },
    {
      "title": "Independent challenge",
      "prompt": "Create a generator yielding even numbers below 10, then iterate through them. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "[0, 2, 4, 6, 8]",
      "hint": "Watch out for this common mistake: Trying to index a generator as if it were a list, or forgetting it can be exhausted."
    }
  ],
  "regex": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "['ID-42', 'ID-7']",
      "hint": "Regular expressions describe patterns. \\d matches a digit, + means one or more, ^ anchors the start and $ anchors the end. Use raw strings (r\"...\") to make backslashes easier to read."
    },
    {
      "title": "Independent challenge",
      "prompt": "Extract every three-digit number from a string using a suitable pattern. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "['123', '999']",
      "hint": "Watch out for this common mistake: Assuming . matches only a literal full stop; it normally matches many characters."
    }
  ],
  "json": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "True",
      "hint": "JSON represents objects, arrays, strings, numbers, booleans and null. json.loads converts JSON text into Python values; json.dumps converts Python values back to text. JSON keys in objects are strings."
    },
    {
      "title": "Independent challenge",
      "prompt": "Read a JSON string holding a game score and print the score. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "12",
      "hint": "Watch out for this common mistake: Using single quotes for keys inside JSON text; JSON requires double-quoted string keys."
    }
  ],
  "testing": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "OK",
      "hint": "A good test checks expected behavior on ordinary inputs and boundary cases. assert raises AssertionError when a condition is false. Tests should check a function's result, not just whether code runs."
    },
    {
      "title": "Independent challenge",
      "prompt": "Write three asserts for a function that returns the larger of two numbers. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "3 tests passed",
      "hint": "Watch out for this common mistake: Testing only one successful input while missing zero, negative values and invalid input."
    }
  ],
  "csv": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "['Kai, Jr', '9']",
      "hint": "CSV stores rows as text fields. The csv module correctly handles quotes and embedded separators; manual splitting on commas may fail. StringIO lets you practise the file interface without reading files."
    },
    {
      "title": "Independent challenge",
      "prompt": "Read three CSV rows and calculate the average score in the final column. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "10",
      "hint": "Watch out for this common mistake: Parsing quoted fields using text.split(\",\") instead of csv.reader."
    }
  ],
  "binary-search": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "3",
      "hint": "Binary search requires sorted data. Compare the target with the middle value, then discard half of the remaining range each time. The time complexity is O(log n) for a list."
    },
    {
      "title": "Independent challenge",
      "prompt": "Write a function returning -1 when the target is absent from a sorted list. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "-1",
      "hint": "Watch out for this common mistake: Applying binary search to unsorted data or updating left/right without excluding mid."
    }
  ],
  "type-hints": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "10",
      "hint": "Annotations explain expected parameter and return types but do not normally enforce them at runtime. They help readers, editors and static type checkers catch mistakes earlier."
    },
    {
      "title": "Independent challenge",
      "prompt": "Annotate a function that takes a string and returns its length as an integer. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "6",
      "hint": "Watch out for this common mistake: Believing a type hint automatically converts strings to integers."
    }
  ],
  "bitwise": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "0b1000\n0b110",
      "hint": "Bitwise operators work on binary digits inside integers. AND keeps bits set in both; OR keeps bits set in either; XOR keeps bits set in exactly one. Use bin() to inspect results."
    },
    {
      "title": "Independent challenge",
      "prompt": "Calculate the bitwise OR of 0b1010 and 0b0101 and write the result in binary. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "0b1111",
      "hint": "Watch out for this common mistake: Confusing bitwise & with boolean and; they operate differently and have different precedence."
    }
  ],
  "binary-convert": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "0b1101\n13",
      "hint": "Binary is base 2, using place values 1, 2, 4, 8, 16 and so on. bin(n) returns a string prefixed with 0b; int(text, 2) converts binary text back to an integer."
    },
    {
      "title": "Independent challenge",
      "prompt": "Convert 29 to binary and verify by converting back. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "0b11101\n29",
      "hint": "Watch out for this common mistake: Writing a binary-looking sequence without specifying base 2 when converting it."
    }
  ],
  "hex-convert": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "0xff\n255",
      "hint": "Hexadecimal is base 16 with digits 0–9 and A–F. One hex digit represents four bits, making it compact for binary values. hex(n) gives text with a 0x prefix."
    },
    {
      "title": "Independent challenge",
      "prompt": "Convert 0b11110000 to hexadecimal and back. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "0xf0\n240",
      "hint": "Watch out for this common mistake: Assuming hexadecimal 10 means ten in denary; it means sixteen."
    }
  ],
  "format-round": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "0.67\n0.67",
      "hint": "Rounding changes how numbers are displayed or approximated. round(x, digits) gives a rounded number, while f\"{x:.2f}\" formats text with exactly two decimal places. Floating-point values can be approximate."
    },
    {
      "title": "Independent challenge",
      "prompt": "Format a computed percentage to one decimal place. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "43.8%",
      "hint": "Watch out for this common mistake: Using rounded intermediate values for financial totals and expecting exact results."
    }
  ],
  "sorting-key": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "['Apple', 'banana', 'pear']",
      "hint": "The key function is called for each element and decides which value to compare. You can sort text without case differences or sort records by a field."
    },
    {
      "title": "Independent challenge",
      "prompt": "Sort words by their lengths, shortest first. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "['cat', 'dog', 'banana', 'elephant']",
      "hint": "Watch out for this common mistake: Trying to call the key function immediately, e.g. key=str.lower() instead of key=str.lower."
    }
  ],
  "any-all": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "True\nTrue",
      "hint": "any(iterable) checks whether at least one value is truthy; all(iterable) checks whether every value is truthy. These are helpful when checking a list of conditions."
    },
    {
      "title": "Independent challenge",
      "prompt": "Check if any test score is below 40 and whether all scores are nonnegative. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "True\nTrue",
      "hint": "Watch out for this common mistake: Mixing up any and all, especially when checking whether everyone passed."
    }
  ],
  "lambda-func": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "['a', 'cc', 'bbb']",
      "hint": "A lambda can be assigned to a variable, but its most useful role is often passing a short behavior into another function. A def is clearer when there are several steps."
    },
    {
      "title": "Independent challenge",
      "prompt": "Use a lambda to sort pairs by their second number. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "[('B', 3), ('C', 5), ('A', 6)]",
      "hint": "Watch out for this common mistake: Writing lambda as if it were a multi-statement block."
    }
  ],
  "dict-comprehension": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "{'Kai': 3, 'Mia': 3}",
      "hint": "{key_expr: value_expr for item in iterable if condition} builds a dictionary. It is useful for converting lists to lookups or counting simple derived values."
    },
    {
      "title": "Independent challenge",
      "prompt": "Create a dictionary mapping numbers 1–5 to their squares. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}",
      "hint": "Watch out for this common mistake: Forgetting the colon between key and value expressions."
    }
  ],
  "regex-intro": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "['AB12', 'EF56']",
      "hint": "Search patterns can match text without knowing the exact characters. re.search finds one match; re.findall returns matching strings; anchors and character classes make rules more specific."
    },
    {
      "title": "Independent challenge",
      "prompt": "Find all words ending in \"ing\" in a sentence. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "['coding', 'reading']",
      "hint": "Watch out for this common mistake: Using \\d when you mean a literal letter d, or forgetting raw string notation."
    }
  ],
  "classes-init": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "5",
      "hint": "__init__ runs when an instance is created. Each object uses self to store its own attributes. Default parameters can provide initial values when arguments are omitted."
    },
    {
      "title": "Independent challenge",
      "prompt": "Make a Book class with title and pages attributes, then create two books. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "200\nMaths",
      "hint": "Watch out for this common mistake: Forgetting to assign self.coins and creating only a local variable coins."
    }
  ],
  "file-like": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "one\none\ntwo",
      "hint": "Open notes.txt with \"w\" and write both lines, then open it again to read. readline() reads one line; seek(0) goes back to the start, so read() then gives the whole file."
    },
    {
      "title": "Independent challenge",
      "prompt": "names.txt already holds some names, one per line. Ask for three more names with input() and add each to the end of the file (open it with \"a\", and write \"\\n\" after each name). Then open the file again, read it and print every line numbered from 1. With Mia in the file and Ana, Ben and Cy typed, it should print 1 Mia, 2 Ana, 3 Ben and 4 Cy on separate lines. PyQuest checks it with other files and names too.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "1 Mia\n2 Ana\n3 Ben\n4 Cy",
      "hint": "with open(\"names.txt\", \"a\") as f: then, three times, f.write(input(\"Name: \") + \"\\n\"). To print, open the file again, loop over its lines with a counter, and print(number, line.strip()). Watch out: \"w\" would empty the file and lose the names already in it.",
      "files": {
        "names.txt": "Mia\n"
      },
      "cases": [
        {
          "inputs": [
            "Ana",
            "Ben",
            "Cy"
          ],
          "files": {
            "names.txt": "Mia\n"
          },
          "expected": "1 Mia\n2 Ana\n3 Ben\n4 Cy"
        },
        {
          "inputs": [
            "Zoe",
            "Max",
            "Lee"
          ],
          "files": {
            "names.txt": "Tom\nUma\n"
          },
          "expected": "1 Tom\n2 Uma\n3 Zoe\n4 Max\n5 Lee"
        }
      ]
    }
  ],
  "binary-search-idea": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "30",
      "hint": "Binary search works by maintaining a lower and upper boundary in sorted data. Compare the middle item with the target. Move only the relevant boundary so the search space shrinks."
    },
    {
      "title": "Independent challenge",
      "prompt": "Trace the middle values when searching for 40 in [10,20,30,40,50]. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "30\n40",
      "hint": "Watch out for this common mistake: Using a middle index based on the full list after changing the search boundaries."
    }
  ],
  "enumerate-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "10 X\n11 Y",
      "hint": "Instead of manually adding 1 to a counter, enumerate() provides an index alongside each value. The start= argument changes only the labels, not list positions."
    },
    {
      "title": "Independent challenge",
      "prompt": "Display a scoreboard numbered 1, 2, 3 with enumerate(). Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "1 Mia\n2 Jo\n3 Kai",
      "hint": "Watch out for this common mistake: Assuming enumerate changes the underlying list or its indexes."
    }
  ],
  "zip-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "[(1, 'a'), (2, 'b')]",
      "hint": "zip() lazily pairs items from each iterable. Convert it to list if you need all pairs at once; otherwise loop directly. Unequal lengths normally stop at the shortest."
    },
    {
      "title": "Independent challenge",
      "prompt": "Create a dictionary from names and marks with dict(zip(names, marks)). Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "{'Mia': 9, 'Kai': 7}",
      "hint": "Watch out for this common mistake: Expecting an unpaired third item to be preserved."
    }
  ],
  "unpack-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "1 [2, 3] 4",
      "hint": "Unpacking assigns values to several names at once. The number of variables normally must match the number of items; *rest can collect leftovers."
    },
    {
      "title": "Independent challenge",
      "prompt": "Swap two variables without creating a temporary one. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "9 5",
      "hint": "Watch out for this common mistake: Trying to unpack three values into two variables without a starred target."
    }
  ],
  "round-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "12.35\n12.35",
      "hint": "The second argument of round() is the number of decimal places. Rounding floating-point values can have surprising results because not all decimals are exact in binary."
    },
    {
      "title": "Independent challenge",
      "prompt": "Compare round(1.234, 1) with formatting it to one decimal place. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "1.2\n1.2",
      "hint": "Watch out for this common mistake: Assuming round() always behaves like decimal rounding learned in primary school."
    }
  ],
  "min-max-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "4 12",
      "hint": "min() and max() find the lowest and highest values in an iterable. They also accept a key function for more complex items; calling them on an empty sequence raises an error without a default."
    },
    {
      "title": "Independent challenge",
      "prompt": "Find the name of the longest word in a list using max(..., key=len). Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "elephant",
      "hint": "Watch out for this common mistake: Calling min([]) without handling the empty-list case."
    }
  ],
  "string-count-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "2",
      "hint": "count(substring) returns the number of nonoverlapping matches inside a string. It is case-sensitive, so lower() helps with case-insensitive counting."
    },
    {
      "title": "Independent challenge",
      "prompt": "Count how often \"py\" occurs in text without caring about letter case. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "4",
      "hint": "Watch out for this common mistake: Assuming count(\"ana\") counts overlapping appearances separately."
    }
  ],
  "counter-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "[('red', 2)]",
      "hint": "collections.Counter is a dictionary-like tool that counts hashable items. It supports most_common() for finding frequent entries and treats missing keys as zero."
    },
    {
      "title": "Independent challenge",
      "prompt": "Find the two most common letters in a short word. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "[('a', 3), ('n', 2)]",
      "hint": "Watch out for this common mistake: Assuming Counter preserves the order of counts when several items tie."
    }
  ],
  "json-load-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "2",
      "hint": "json.loads takes JSON text and builds Python dictionaries, lists and values. Invalid JSON raises a JSONDecodeError; make sure quoted keys use double quotes in JSON."
    },
    {
      "title": "Independent challenge",
      "prompt": "Parse a JSON list of scores and find its maximum. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "9",
      "hint": "Watch out for this common mistake: Confusing loads (string input) with load (file input)."
    }
  ],
  "json-write-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "{\"dark\": true, \"volume\": 3}",
      "hint": "json.dumps serializes Python values to JSON text. indent makes it readable; sort_keys orders keys, which can make tests and comparisons predictable."
    },
    {
      "title": "Independent challenge",
      "prompt": "Serialize a dictionary with two fields and an indent of 2. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "{\n  \"level\": 2,\n  \"ready\": true\n}",
      "hint": "Watch out for this common mistake: Expecting dumps() to return a dictionary instead of a string."
    }
  ],
  "date-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "2026-01-08",
      "hint": "datetime.date represents a calendar date independently of time. date arithmetic uses timedelta for day changes. weekday() uses 0 for Monday and 6 for Sunday."
    },
    {
      "title": "Independent challenge",
      "prompt": "Compute the date 30 days after a chosen starting date. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "2026-12-17",
      "hint": "Watch out for this common mistake: Treating weekday() as Sunday=0 or trying to add a plain integer to a date."
    }
  ],
  "combinations-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "[('A', 'B'), ('A', 'C'), ('B', 'C')]",
      "hint": "Combinations choose items without considering order; (A,B) and (B,A) count as the same group. itertools.combinations(iterable,r) generates groups of exactly r items."
    },
    {
      "title": "Independent challenge",
      "prompt": "List all teams of two from four names and count them. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "6",
      "hint": "Watch out for this common mistake: Mistaking combinations for permutations, where order matters."
    }
  ],
  "binary-convert-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "0b10010\n18",
      "hint": "Binary place values double as you move left. bin() adds a 0b prefix to show a base-two representation; int(text,2) reverses the process."
    },
    {
      "title": "Independent challenge",
      "prompt": "Convert 42 to binary, then check that the conversion back gives 42. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "0b101010\n42",
      "hint": "Watch out for this common mistake: Reading 10010 as a base-ten number during conversion."
    }
  ],
  "hex-convert-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "42\n0x2a",
      "hint": "Hex digits represent 16 possible values, and two hex digits represent one byte. int(hex_text,16) interprets a string as base 16, while hex(number) does the reverse."
    },
    {
      "title": "Independent challenge",
      "prompt": "Convert hexadecimal 3F to denary and binary. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "63\n0b111111",
      "hint": "Watch out for this common mistake: Reading hex 2A as decimal 2+10 rather than 2×16+10."
    }
  ],
  "filter-comprehension-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "[0, 3, 6, 9]",
      "hint": "A filtered comprehension keeps only elements meeting a condition. Put the if after the for clause. Use a separate loop when the rule is complicated or needs multiple statements."
    },
    {
      "title": "Independent challenge",
      "prompt": "Make a list of the squares of numbers 1–20 that are multiples of 4. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "[16, 64, 144, 256, 400]",
      "hint": "Watch out for this common mistake: Placing the condition before for when you intend a simple filter."
    }
  ],
  "pathlib-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "code.py .py",
      "hint": "PurePosixPath manipulates path strings without touching files. .name returns the last part, .suffix the final file extension, and .parent the directory path."
    },
    {
      "title": "Independent challenge",
      "prompt": "Extract the suffix and parent of \"projects/python/main.py\". Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": ".py\nprojects/python",
      "hint": "Watch out for this common mistake: Thinking PurePosixPath can read files by itself; it only describes paths."
    }
  ],
  "exceptions-plus": [
    {
      "title": "Guided example",
      "prompt": "Type out the second worked example (under Go deeper in the lesson notes) yourself, without copying and pasting, and run it. Before you run it, predict what each line will print.",
      "starter": "# Study the second worked example in the lesson notes (Go deeper).\n# Type it below yourself, then press Check answer.\n",
      "expected": "zero divisor",
      "hint": "Raising an exception tells the caller an operation is invalid. Choose a specific exception type, include a useful message, and let callers catch only errors they can handle."
    },
    {
      "title": "Independent challenge",
      "prompt": "Write a function rejecting negative ages with ValueError and test the catch. Open Visualize task for the starting values and the output to match. Work the answer out with code: a program that only prints the answer is not accepted.",
      "starter": "# Independent practice: write your complete solution here.\n",
      "expected": "Invalid age",
      "hint": "Watch out for this common mistake: Silently returning an unrelated value instead of explaining invalid input, or catching every error."
    }
  ]
};
