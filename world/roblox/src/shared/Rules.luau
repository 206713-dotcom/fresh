--!strict
-- The rules of the games, with nothing from Roblox's world in them, so the server, the player's screen and the tests all use the same ones.
local Rules = {}

function Rules.stars(value: number, three: number, two: number, one: number): number
	-- smaller is better (seconds, misses)
	return if value <= three then 3 elseif value <= two then 2 elseif value <= one then 1 else 0
end

---------------------------------------------------------------- Prime Bridge
function Rules.factor(n: number): number? -- the smallest factor, or nil for a prime
	if n < 2 then return 1 end
	for d = 2, math.floor(math.sqrt(n)) do
		if n % d == 0 then return d end
	end
	return nil
end
function Rules.isPrime(n: number): boolean
	return Rules.factor(n) == nil
end
Rules.PrimeRows = 12
-- Twelve rows of three numbers, exactly one prime in each, slowly getting harder. No even numbers after the third row, and
-- the tempting ones (51, 57, 87, 91) are left in on purpose.
function Rules.primeRows(seed: number): { { number } }
	local rng = Random.new(seed)
	local rows = {}
	for r = 1, Rules.PrimeRows do
		local low, high = 2 + (r - 1) * 7, 14 + (r - 1) * 8
		local row, primeAt = {}, rng:NextInteger(1, 3)
		for c = 1, 3 do
			local n
			repeat
				n = rng:NextInteger(low, high)
			until Rules.isPrime(n) == (c == primeAt) and not table.find(row, n)
				and (c == primeAt or r <= 3 or n % 2 == 1)
			row[c] = n
		end
		rows[r] = row
	end
	return rows
end

---------------------------------------------------------------- Knight's Path (squares are 1 to 64, row by row)
local JUMPS = { { 1, 2 }, { 2, 1 }, { 2, -1 }, { 1, -2 }, { -1, -2 }, { -2, -1 }, { -2, 1 }, { -1, 2 } }
function Rules.knightMoves(square: number): { number }
	local x, y, out = (square - 1) % 8, (square - 1) // 8, {}
	for _, j in JUMPS do
		local nx, ny = x + j[1], y + j[2]
		if nx >= 0 and nx < 8 and ny >= 0 and ny < 8 then table.insert(out, ny * 8 + nx + 1) end
	end
	return out
end
function Rules.knightDistance(from: number, to: number): number
	local seen, edge, steps = { [from] = true }, { from }, 0
	while true do
		if seen[to] then return steps end
		local nextEdge = {}
		for _, s in edge do
			for _, m in Rules.knightMoves(s) do
				if not seen[m] then
					seen[m] = true
					table.insert(nextEdge, m)
				end
			end
		end
		edge = nextEdge
		steps += 1
	end
end
-- Three stars to reach, 2, 3 and then 4 moves away from where the last one was.
function Rules.knightRun(seed: number): { start: number, targets: { number }, best: number }
	local rng = Random.new(seed)
	local at = rng:NextInteger(1, 64)
	local run = { start = at, targets = {}, best = 9 }
	for want = 2, 4 do
		local fits = {}
		for s = 1, 64 do
			if Rules.knightDistance(at, s) == want then table.insert(fits, s) end
		end
		at = fits[rng:NextInteger(1, #fits)]
		table.insert(run.targets, at)
	end
	return run
end

---------------------------------------------------------------- Code the Robot
-- F forward, L turn left, R turn right, O repeat from the start (only as the last step)
export type Level = { tip: string, slots: number, start: { number }, goal: { number }, walls: { { number } }, loop: boolean?, answer: string }
Rules.RobotSize = 6
Rules.RobotLevels = {
	{ tip = "Forward moves one square. Get to the battery.", slots = 5, start = { 2, 1, 0 }, goal = { 2, 4 }, walls = { { 4, 3 }, { 5, 5 } }, answer = "FFF" },
	{ tip = "Turning does not move you. Turn, then go forward.", slots = 8, start = { 1, 2, 0 }, goal = { 4, 4 }, walls = { { 1, 5 }, { 3, 3 }, { 5, 4 } }, answer = "FFRFFF" },
	{ tip = "Go round the wall. Read your steps back before you run.", slots = 10, start = { 3, 1, 0 }, goal = { 5, 4 },
		walls = { { 3, 3 }, { 4, 3 }, { 5, 3 }, { 2, 3 }, { 1, 3 } }, answer = "FRFFFLFFLF" },
	{ tip = "Only 5 steps this time! Repeat starts your steps again.", slots = 5, start = { 1, 1, 0 }, goal = { 5, 5 }, loop = true,
		walls = { { 1, 3 }, { 2, 4 }, { 3, 5 }, { 3, 1 }, { 4, 2 }, { 5, 3 } }, answer = "FRFLO" },
} :: { Level }
local AHEAD = { [0] = { 0, 1 }, { 1, 0 }, { 0, -1 }, { -1, 0 } }
-- Runs a program. Gives back every place the robot stood ({x, y, facing}) and how it ended: "goal", "wall" or "short".
function Rules.robot(level: Level, program: string): ({ { number } }, string)
	local x, y, d = level.start[1], level.start[2], level.start[3]
	local path, i, laps = { { x, y, d } }, 1, 0
	while i <= #program do
		local step = string.sub(program, i, i)
		if step == "O" then
			laps += 1
			if laps >= 12 or i == 1 then break end
			i = 1
			continue
		elseif step == "L" then
			d = (d + 3) % 4
		elseif step == "R" then
			d = (d + 1) % 4
		else
			local nx, ny = x + AHEAD[d][1], y + AHEAD[d][2]
			local blocked = nx < 1 or ny < 1 or nx > Rules.RobotSize or ny > Rules.RobotSize
			for _, w in level.walls do
				if w[1] == nx and w[2] == ny then blocked = true end
			end
			if blocked then
				table.insert(path, { nx, ny, d })
				return path, "wall"
			end
			x, y = nx, ny
		end
		table.insert(path, { x, y, d })
		if x == level.goal[1] and y == level.goal[2] then return path, "goal" end
		i += 1
	end
	return path, "short"
end

---------------------------------------------------------------- Perfect Pour
-- Each flask turns pink at `turn` (0 to 1 of the flask) and fills at `rate` a second.
function Rules.pours(seed: number): { { turn: number, rate: number } }
	local rng = Random.new(seed)
	return {
		{ turn = rng:NextNumber(0.42, 0.62), rate = 0.16 },
		{ turn = rng:NextNumber(0.35, 0.75), rate = 0.22 },
		{ turn = rng:NextNumber(0.4, 0.85), rate = 0.3 },
	}
end
function Rules.pourScore(turn: number, poured: number): number
	local off = poured - turn
	if off < 0 then return math.clamp(math.floor(60 + off * 300), 0, 60) end -- never turned pink
	return math.clamp(math.floor(104 - off * 520), 0, 100)
end

return Rules
