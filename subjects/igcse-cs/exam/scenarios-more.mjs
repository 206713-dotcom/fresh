// More 15-mark scenario questions for the Exam desk, added after the first ones in questions.mjs.
//   criteria  [heading, marks], adding up to the marks; points[i] are the mark points to tick for criteria[i]
//   data      pseudocode that fills the arrays the question says already hold data, to paste above an answer and run
//   python    the Python model
// tests/cs-exam-desk.test.mjs runs both models on the same inputs and compares what they output.
export const moreScenarios = [
  {
    id: 'league', title: 'Quiz league table', marks: 15,
    prompt: 'The array TeamName[1:8] holds the names of eight teams in a quiz league. The 2D array Points[1:8, 1:4] holds the points each team scored in its four games. Both arrays already contain data. Write an algorithm that stores the total points of each team in a new array, sorts the teams into descending order of total with each name kept beside its own total, and outputs the position, name and total of every team in that order. It must then output the average total, rounded to 1 decimal place, and how many teams have a total above the average. Add comments that explain how your code works.',
    criteria: [['Totals from the 2D array', 4], ['Sorting both arrays together', 6], ['Output, average and count', 4], ['Comments', 1]],
    points: [
      ['uses a nested loop: 8 teams and 4 games', 'sets the total to 0 for each team before adding its games', 'adds Points[Team, Game] to that team’s total', 'stores each total in an array with 8 elements'],
      ['compares neighbouring totals inside a loop', 'swaps when the first total is smaller than the second (descending order)', 'uses a temporary variable to swap the totals', 'swaps the names in the same way at the same time', 'repeats the passes with an outer loop', 'the passes stop when the list is sorted, e.g. no swaps were made'],
      ['outputs the position, name and total of all eight teams after the sort', 'divides the sum of the totals by 8 to find the average', 'rounds the average to 1 decimal place and outputs it', 'counts the totals above the average and outputs the count'],
      ['has comments that say what the main sections do'],
    ],
    data: `DECLARE TeamName : ARRAY[1:8] OF STRING
DECLARE Points : ARRAY[1:8, 1:4] OF INTEGER
DECLARE T, G : INTEGER
TeamName[1] ← "Ants"
TeamName[2] ← "Bears"
TeamName[3] ← "Cats"
TeamName[4] ← "Deer"
TeamName[5] ← "Eels"
TeamName[6] ← "Foxes"
TeamName[7] ← "Goats"
TeamName[8] ← "Hawks"
FOR T ← 1 TO 8
    FOR G ← 1 TO 4
        Points[T, G] ← (T * 7 + G * 3) MOD 11
    NEXT G
NEXT T`,
    model: `DECLARE Total : ARRAY[1:8] OF INTEGER
DECLARE Team, Game, Index, TempTotal, AllPoints, Above : INTEGER
DECLARE TempName : STRING
DECLARE Swapped : BOOLEAN
DECLARE Average : REAL
// add up the four games of each team
AllPoints ← 0
FOR Team ← 1 TO 8
    Total[Team] ← 0
    FOR Game ← 1 TO 4
        Total[Team] ← Total[Team] + Points[Team, Game]
    NEXT Game
    AllPoints ← AllPoints + Total[Team]
NEXT Team
Average ← AllPoints / 8
// bubble sort, largest total first, moving each name with its total
REPEAT
    Swapped ← FALSE
    FOR Index ← 1 TO 7
        IF Total[Index] < Total[Index + 1] THEN
            TempTotal ← Total[Index]
            Total[Index] ← Total[Index + 1]
            Total[Index + 1] ← TempTotal
            TempName ← TeamName[Index]
            TeamName[Index] ← TeamName[Index + 1]
            TeamName[Index + 1] ← TempName
            Swapped ← TRUE
        ENDIF
    NEXT Index
UNTIL Swapped = FALSE
// output the table and count the teams above the average
Above ← 0
FOR Index ← 1 TO 8
    OUTPUT Index, " ", TeamName[Index], " ", Total[Index]
    IF Total[Index] > Average THEN
        Above ← Above + 1
    ENDIF
NEXT Index
OUTPUT "Average total: ", ROUND(Average, 1)
OUTPUT "Teams above the average: ", Above`,
    python: `# team_name and points already contain data; the first team is at index 0
# add up the four games of each team
total = []
for team in range(8):
    team_total = 0
    for game in range(4):
        team_total = team_total + points[team][game]
    total.append(team_total)
average = sum(total) / 8

# bubble sort, largest total first, moving each name with its total
swapped = True
while swapped:
    swapped = False
    for index in range(7):
        if total[index] < total[index + 1]:
            total[index], total[index + 1] = total[index + 1], total[index]
            team_name[index], team_name[index + 1] = team_name[index + 1], team_name[index]
            swapped = True

# output the table and count the teams above the average
above = 0
for index in range(8):
    print(index + 1, team_name[index], total[index])
    if total[index] > average:
        above = above + 1
print("Average total:", round(average, 1))
print("Teams above the average:", above)`,
  },
  {
    id: 'kiosk', title: 'Kiosk sales and stock', marks: 15,
    prompt: 'A school kiosk sells six products. The arrays Code[1:6], Price[1:6] and Stock[1:6] hold each product’s code, price and number in stock, and already contain data. Write an algorithm that inputs a product code and searches for it. If the code is not in the array, output an error message. If it is, input the quantity wanted, which must be at least 1. If there is enough stock, reduce the stock and output the cost of the sale. If there is not, output how many are left and make no sale. Repeat for each customer until "END" is entered as the code. Then output the total value of all the sales and the code of every product with fewer than 5 left in stock.',
    criteria: [['Repeating until END, and input', 3], ['Searching for the code', 4], ['Quantity check, stock and cost', 5], ['Final output', 3]],
    points: [
      ['inputs a code with a prompt', 'repeats for each customer with a condition-controlled loop', 'stops when END is entered, without searching for END as a product'],
      ['compares the code with each element of Code[]', 'uses a loop that covers all six elements', 'remembers the position where the code was found, or that it was found', 'outputs an error message when the code is not in the array'],
      ['inputs the quantity and asks again while it is less than 1', 'compares the quantity with the stock of the product that was found', 'takes the quantity away from the correct element of Stock[]', 'calculates and outputs quantity × price', 'outputs the number left, and changes nothing, when there is not enough stock'],
      ['sets the total to 0 at the start and adds the cost of each sale to it', 'outputs the total after the main loop has ended', 'loops through Stock[] and outputs the code of each product with fewer than 5 left'],
    ],
    data: `DECLARE Code : ARRAY[1:6] OF STRING
DECLARE Price : ARRAY[1:6] OF REAL
DECLARE Stock : ARRAY[1:6] OF INTEGER
Code[1] ← "PEN"
Code[2] ← "RUL"
Code[3] ← "BAR"
Code[4] ← "JUI"
Code[5] ← "NUT"
Code[6] ← "PAD"
Price[1] ← 1.5
Price[2] ← 2
Price[3] ← 2.5
Price[4] ← 3
Price[5] ← 4.5
Price[6] ← 6
Stock[1] ← 20
Stock[2] ← 4
Stock[3] ← 8
Stock[4] ← 12
Stock[5] ← 5
Stock[6] ← 9`,
    model: `DECLARE Wanted : STRING
DECLARE Index, Position, Quantity : INTEGER
DECLARE Cost, TotalSales : REAL
TotalSales ← 0
OUTPUT "Enter a product code, or END to finish"
INPUT Wanted
WHILE Wanted <> "END" DO
    // linear search: Position stays 0 if the code is not found
    Position ← 0
    FOR Index ← 1 TO 6
        IF Code[Index] = Wanted THEN
            Position ← Index
        ENDIF
    NEXT Index
    IF Position = 0 THEN
        OUTPUT "Error: there is no product with this code"
    ELSE
        REPEAT
            OUTPUT "Enter the quantity, at least 1"
            INPUT Quantity
        UNTIL Quantity >= 1
        IF Quantity <= Stock[Position] THEN
            Stock[Position] ← Stock[Position] - Quantity
            Cost ← Quantity * Price[Position]
            TotalSales ← TotalSales + Cost
            OUTPUT "Cost: ", Cost
        ELSE
            OUTPUT "Not enough stock. Number left: ", Stock[Position]
        ENDIF
    ENDIF
    OUTPUT "Enter a product code, or END to finish"
    INPUT Wanted
ENDWHILE
// totals and low stock at the end of the day
OUTPUT "Total sales: ", TotalSales
FOR Index ← 1 TO 6
    IF Stock[Index] < 5 THEN
        OUTPUT "Low stock: ", Code[Index]
    ENDIF
NEXT Index`,
    python: `# code, price and stock already contain data; the first product is at index 0
total_sales = 0
wanted = input("Enter a product code, or END to finish\\n")
while wanted != "END":
    # linear search: position stays -1 if the code is not found
    position = -1
    for index in range(6):
        if code[index] == wanted:
            position = index
    if position == -1:
        print("Error: there is no product with this code")
    else:
        quantity = int(input("Enter the quantity, at least 1\\n"))
        while quantity < 1:
            quantity = int(input("Enter the quantity, at least 1\\n"))
        if quantity <= stock[position]:
            stock[position] = stock[position] - quantity
            cost = quantity * price[position]
            total_sales = total_sales + cost
            print("Cost:", cost)
        else:
            print("Not enough stock. Number left:", stock[position])
    wanted = input("Enter a product code, or END to finish\\n")

# totals and low stock at the end of the day
print("Total sales:", total_sales)
for index in range(6):
    if stock[index] < 5:
        print("Low stock:", code[index])`,
  },
  {
    id: 'meters', title: 'Electricity bills', marks: 15,
    prompt: 'A block has ten flats, numbered 1 to 10. The array Previous[1:10] already holds last month’s electricity meter reading for each flat. Write an algorithm that inputs this month’s reading for each flat and stores it in an array. A reading cannot be less than last month’s reading, so ask again until it is valid. The units used are the difference between the two readings. A bill is a fixed charge of 8.00, plus 0.25 for each of the first 200 units and 0.50 for each unit above 200. Write and use a function that takes the units used as a parameter and returns the bill. Output the flat number, units used and bill for each flat. Finally output the total of all the bills and the number of the flat that used the most units. If two flats used the same number, output the first of them.',
    criteria: [['Input, storage and validation', 4], ['Function for the bill', 5], ['Calling the function and output for each flat', 3], ['Total and highest user', 3]],
    points: [
      ['uses a loop from 1 to 10 for the flats', 'inputs this month’s reading with a prompt that names the flat', 'stores the reading in an array', 'asks again while the reading is less than last month’s'],
      ['the function has one parameter for the units and a return type of REAL', 'tests whether more than 200 units were used', 'charges 0.25 for every unit when there are 200 or fewer', 'charges 200 × 0.25 for the first 200 units and 0.50 for each unit above 200', 'adds the fixed charge of 8 and returns the bill'],
      ['subtracts the previous reading from the new one to find the units', 'calls the function with the units and uses the value it returns', 'outputs the flat number, units and bill inside the loop'],
      ['adds each bill to a total that starts at 0', 'compares the units with the highest so far, and stores the new highest and its flat number', 'uses > so that the first flat is kept when two are equal, and outputs the total and the flat after the loop'],
    ],
    data: `DECLARE Previous : ARRAY[1:10] OF INTEGER
DECLARE F : INTEGER
FOR F ← 1 TO 10
    Previous[F] ← 1000 + F * 100
NEXT F`,
    model: `DECLARE Reading : ARRAY[1:10] OF INTEGER
DECLARE Flat, Units, MostUnits, MostFlat : INTEGER
DECLARE ThisBill, TotalBills : REAL

FUNCTION Bill(UnitsUsed : INTEGER) RETURNS REAL
    DECLARE Charge : REAL
    IF UnitsUsed <= 200 THEN
        Charge ← UnitsUsed * 0.25
    ELSE
        Charge ← 200 * 0.25 + (UnitsUsed - 200) * 0.50
    ENDIF
    RETURN Charge + 8
ENDFUNCTION

TotalBills ← 0
MostUnits ← -1
FOR Flat ← 1 TO 10
    OUTPUT "Enter the reading for flat ", Flat
    INPUT Reading[Flat]
    // a meter cannot go backwards
    WHILE Reading[Flat] < Previous[Flat] DO
        OUTPUT "Too low. Enter the reading again"
        INPUT Reading[Flat]
    ENDWHILE
    Units ← Reading[Flat] - Previous[Flat]
    ThisBill ← Bill(Units)
    OUTPUT "Flat ", Flat, ": ", Units, " units, bill ", ThisBill
    TotalBills ← TotalBills + ThisBill
    IF Units > MostUnits THEN
        MostUnits ← Units
        MostFlat ← Flat
    ENDIF
NEXT Flat
OUTPUT "Total of all bills: ", TotalBills
OUTPUT "Flat that used the most: ", MostFlat`,
    python: `# previous already contains data; flat 1 is at index 0
def bill(units_used):
    if units_used <= 200:
        charge = units_used * 0.25
    else:
        charge = 200 * 0.25 + (units_used - 200) * 0.50
    return charge + 8

reading = []
total_bills = 0
most_units = -1
for flat in range(1, 11):
    print("Enter the reading for flat", flat)
    new_reading = int(input())
    # a meter cannot go backwards
    while new_reading < previous[flat - 1]:
        print("Too low. Enter the reading again")
        new_reading = int(input())
    reading.append(new_reading)
    units = new_reading - previous[flat - 1]
    this_bill = bill(units)
    print(f"Flat {flat}: {units} units, bill {this_bill}")
    total_bills = total_bills + this_bill
    if units > most_units:
        most_units = units
        most_flat = flat
print("Total of all bills:", total_bills)
print("Flat that used the most:", most_flat)`,
  },
  {
    id: 'election', title: 'Student council election', marks: 15,
    prompt: 'Five students stand for election to a school council. Write an algorithm that inputs the names of the five candidates and stores them in an array. Each vote is then input as a candidate number from 1 to 5. Any other number is a spoiled vote, which is counted but not given to a candidate. Entering 0 ends the voting. Output each candidate’s name, number of votes and percentage of the valid votes, rounded to 1 decimal place, and the number of spoiled votes. Then output the name of the winner. If two or more candidates share the highest number of votes, output all of their names and the word "Tie". If there are no valid votes, output a message instead of the results.',
    criteria: [['Setting up and storing the names', 3], ['Counting the votes', 5], ['Percentages and output', 3], ['Winner, tie and no votes', 4]],
    points: [
      ['uses a loop to input five names into an array', 'uses an array of five counters', 'sets every counter, and the count of spoiled votes, to 0'],
      ['inputs votes in a condition-controlled loop that ends when 0 is entered', 'does not count the 0 as a vote', 'checks that the vote is from 1 to 5', 'uses the vote as the index of the counter to add 1 to, e.g. Votes[Vote]', 'adds 1 to the spoiled votes for any other number'],
      ['finds the total number of valid votes', 'calculates votes ÷ valid votes × 100, rounded to 1 decimal place', 'outputs name, votes and percentage for each candidate, and the spoiled votes'],
      ['finds the highest number of votes by comparing each candidate', 'counts how many candidates have that number of votes', 'outputs the winner’s name, or every tied name and "Tie"', 'checks for no valid votes before dividing, and outputs a message'],
    ],
    model: `DECLARE Candidate : ARRAY[1:5] OF STRING
DECLARE Votes : ARRAY[1:5] OF INTEGER
DECLARE Index, Vote, Valid, Spoiled, Highest, Winners : INTEGER
FOR Index ← 1 TO 5
    OUTPUT "Enter the name of candidate ", Index
    INPUT Candidate[Index]
    Votes[Index] ← 0
NEXT Index
Valid ← 0
Spoiled ← 0
OUTPUT "Enter each vote, or 0 to finish"
INPUT Vote
WHILE Vote <> 0 DO
    IF Vote >= 1 AND Vote <= 5 THEN
        Votes[Vote] ← Votes[Vote] + 1
        Valid ← Valid + 1
    ELSE
        Spoiled ← Spoiled + 1
    ENDIF
    INPUT Vote
ENDWHILE
IF Valid = 0 THEN
    OUTPUT "There were no valid votes"
ELSE
    Highest ← 0
    FOR Index ← 1 TO 5
        OUTPUT Candidate[Index], " ", Votes[Index], " ", ROUND(Votes[Index] / Valid * 100, 1), "%"
        IF Votes[Index] > Highest THEN
            Highest ← Votes[Index]
        ENDIF
    NEXT Index
    OUTPUT "Spoiled votes: ", Spoiled
    // everyone with the highest number of votes
    Winners ← 0
    FOR Index ← 1 TO 5
        IF Votes[Index] = Highest THEN
            OUTPUT "Most votes: ", Candidate[Index]
            Winners ← Winners + 1
        ENDIF
    NEXT Index
    IF Winners > 1 THEN
        OUTPUT "Tie"
    ENDIF
ENDIF`,
    python: `candidate = []
votes = []
for index in range(1, 6):
    print("Enter the name of candidate", index)
    candidate.append(input())
    votes.append(0)

valid = 0
spoiled = 0
print("Enter each vote, or 0 to finish")
vote = int(input())
while vote != 0:
    if 1 <= vote <= 5:
        votes[vote - 1] = votes[vote - 1] + 1
        valid = valid + 1
    else:
        spoiled = spoiled + 1
    vote = int(input())

if valid == 0:
    print("There were no valid votes")
else:
    highest = 0
    for index in range(5):
        print(f"{candidate[index]} {votes[index]} {round(votes[index] / valid * 100, 1)}%")
        if votes[index] > highest:
            highest = votes[index]
    print("Spoiled votes:", spoiled)
    # everyone with the highest number of votes
    winners = 0
    for index in range(5):
        if votes[index] == highest:
            print("Most votes:", candidate[index])
            winners = winners + 1
    if winners > 1:
        print("Tie")`,
  },
  {
    id: 'plane', title: 'Seat bookings', marks: 15,
    prompt: 'A small plane has 6 rows of 4 seats. Write an algorithm that uses a 2D array of type BOOLEAN to record which seats are booked. All the seats are free at the start. For each booking, input a row number from 1 to 6 and a seat number from 1 to 4, asking again for any number that is out of range. If the seat is already booked, output a message. If it is free, book it and output its price: 300 in rows 1 and 2, and 180 in the other rows. Stop when 0 is entered as the row number, or when every seat is booked. Then output the number of seats booked, the total income and the number of every row that has no bookings.',
    criteria: [['Array and starting values', 3], ['Validated input and stopping', 4], ['Booking a seat and its price', 4], ['Final output', 4]],
    points: [
      ['declares a 2D array of 6 rows and 4 seats of type BOOLEAN', 'uses a nested loop to set every seat to FALSE', 'sets the number booked and the income to 0'],
      ['asks again while the row number is below 0 or above 6', 'asks again while the seat number is below 1 or above 4', 'stops when 0 is entered, without asking for a seat', 'also stops when all 24 seats are booked'],
      ['checks the element for that row and seat before booking', 'outputs a message and changes nothing when the seat is already booked', 'sets the element to TRUE and adds 1 to the number booked', 'chooses 300 for rows 1 and 2 or 180 for the others, outputs it and adds it to the income'],
      ['outputs the number of seats booked and the total income after the loop', 'checks all four seats of each row with a nested loop', 'uses a flag or count for each row, reset at the start of the row', 'outputs the row number only when none of its seats is booked'],
    ],
    model: `DECLARE Booked : ARRAY[1:6, 1:4] OF BOOLEAN
DECLARE Row, Seat, SeatsBooked, Income, Price : INTEGER
DECLARE Empty : BOOLEAN
FOR Row ← 1 TO 6
    FOR Seat ← 1 TO 4
        Booked[Row, Seat] ← FALSE
    NEXT Seat
NEXT Row
SeatsBooked ← 0
Income ← 0
REPEAT
    REPEAT
        OUTPUT "Enter a row from 1 to 6, or 0 to finish"
        INPUT Row
    UNTIL Row >= 0 AND Row <= 6
    IF Row <> 0 THEN
        REPEAT
            OUTPUT "Enter a seat from 1 to 4"
            INPUT Seat
        UNTIL Seat >= 1 AND Seat <= 4
        IF Booked[Row, Seat] = TRUE THEN
            OUTPUT "That seat is already booked"
        ELSE
            Booked[Row, Seat] ← TRUE
            SeatsBooked ← SeatsBooked + 1
            IF Row <= 2 THEN
                Price ← 300
            ELSE
                Price ← 180
            ENDIF
            Income ← Income + Price
            OUTPUT "Booked. Price: ", Price
        ENDIF
    ENDIF
UNTIL Row = 0 OR SeatsBooked = 24
OUTPUT "Seats booked: ", SeatsBooked
OUTPUT "Total income: ", Income
// rows with no bookings
FOR Row ← 1 TO 6
    Empty ← TRUE
    FOR Seat ← 1 TO 4
        IF Booked[Row, Seat] = TRUE THEN
            Empty ← FALSE
        ENDIF
    NEXT Seat
    IF Empty = TRUE THEN
        OUTPUT "No bookings in row ", Row
    ENDIF
NEXT Row`,
    python: `booked = []
for row in range(6):
    booked.append([False, False, False, False])
seats_booked = 0
income = 0
row = -1
while row != 0 and seats_booked < 24:
    row = int(input("Enter a row from 1 to 6, or 0 to finish\\n"))
    while row < 0 or row > 6:
        row = int(input("Enter a row from 1 to 6, or 0 to finish\\n"))
    if row != 0:
        seat = int(input("Enter a seat from 1 to 4\\n"))
        while seat < 1 or seat > 4:
            seat = int(input("Enter a seat from 1 to 4\\n"))
        if booked[row - 1][seat - 1]:
            print("That seat is already booked")
        else:
            booked[row - 1][seat - 1] = True
            seats_booked = seats_booked + 1
            if row <= 2:
                price = 300
            else:
                price = 180
            income = income + price
            print("Booked. Price:", price)

print("Seats booked:", seats_booked)
print("Total income:", income)
# rows with no bookings
for row in range(6):
    if not any(booked[row]):
        print("No bookings in row", row + 1)`,
  },
];
