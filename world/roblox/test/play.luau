-- Runs the real game with pretend players and plays every mini game: perfectly, badly, and by cheating.
--   lune run test/play <folder holding FreshWorld.rbxl>
local process = require("@lune/process")
local roblox = require("@lune/roblox")
local V3, CFrame = roblox.Vector3, roblox.CFrame
local Sim = require("./sim")

local game = Sim.open((process.args[1] or "out") .. "/FreshWorld.rbxl")
local fails, checks = 0, 0
local function ok(yes, what)
	checks += 1
	if not yes then fails += 1 print("  FAIL " .. what) end
end
local W = game:GetService("Workspace").World
local Fresh = game:GetService("ReplicatedStorage").Fresh
local Rules, World, Questions = Sim.require(Fresh.Rules), Sim.require(Fresh.World), Sim.require(Fresh.Questions)

---------------------------------------------------------------- the rules on their own
for seed = 1, 400 do
	for r, row in Rules.primeRows(seed) do
		local n = 0
		for _, x in row do if Rules.isPrime(x) then n += 1 end end
		ok(n == 1, "one prime in row " .. r)
	end
	local k = Rules.knightRun(seed)
	ok(Rules.knightDistance(k.start, k.targets[1]) == 2 and Rules.knightDistance(k.targets[2], k.targets[3]) == 4, "knight distances")
	for _, p in Rules.pours(seed) do ok(p.turn > 0.3 and p.turn < 0.9, "pour") end
end
ok(Rules.isPrime(2) and Rules.isPrime(97) and not Rules.isPrime(1) and not Rules.isPrime(91) and not Rules.isPrime(49), "primes")
for i, L in Rules.RobotLevels do
	local _, how = Rules.robot(L, L.answer)
	ok(how == "goal" and #L.answer <= L.slots, "robot board " .. i .. " has an answer that fits: " .. how)
end
do -- the last board needs its loop
	local L, any = Rules.RobotLevels[4], false
	local function try(p) if #p > 0 and select(2, Rules.robot(L, p)) == "goal" then any = true end if #p < L.slots then for _, s in { "F", "L", "R" } do try(p .. s) end end end
	try("")
	ok(not any, "board 4 cannot be done without Repeat")
end
ok(Rules.pourScore(0.5, 0.5) == 100 and Rules.pourScore(0.5, 0.45) < 60 and Rules.pourScore(0.5, 0.7) == 0, "pour scores")
for _, q in Questions.TrueFalse do ok(#q == 4 and type(q[3]) == "boolean" and #q[2] < 75 and #q[4] < 75, "true or false: " .. q[2]) end
for _, q in Questions.Deep do ok(#q.right == 3 and q.right[1][2] < q.right[2][2] and q.right[2][2] < q.right[3][2], "deep: " .. q.q) end

---------------------------------------------------------------- start the server and one player's screen
Sim.store.FreshWorld1 = { p7 = { points = 40, plays = 2, stars = { lab = 1 } } }
Sim.exec(game:GetService("ServerScriptService").FreshWorld)
Sim.run(1)
local results = {}
local seeds = {}
Sim.listen = function(player, what, a)
	if what == "result" then results[player.Name] = a end
	if what == "start" then seeds[player.Name] = a end
end
local ann = Sim.join("Ann", 7)
game:GetService("Players").LocalPlayer = ann
Sim.client = ann
local scripts = roblox.Instance.new("Folder")
scripts.Name, scripts.Parent = "PlayerScripts", ann
for _, s in game:GetService("StarterPlayer").StarterPlayerScripts:GetChildren() do s:Clone().Parent = scripts end
Sim.run(1)
Sim.exec(scripts.FreshWorld)
Sim.run(2)
local gui = ann.PlayerGui.FreshWorld
game:GetService("Workspace").CurrentCamera.CFrame = CFrame.new(0, 4000, 0) -- far away, so the turning and bobbing (seen to work above) stops slowing the test
local function seen(text)
	for _, t in gui:GetDescendants() do if t:IsA("TextLabel") and t.Text:find(text, 1, true) then return true end end
	return false
end
ok(gui.Top.Frame.Sparks.Text == "40 Sparks", "saved Sparks come back: " .. gui.Top.Frame.Sparks.Text)

local Do = Fresh.Do
local function root(p) return p.Character.HumanoidRootPart end
local function stand(p, cf) root(p).CFrame = cf + V3.new(0, 3, 0) end
local function find(id, name) return W[id]:FindFirstChild(name, true) end
local function press(p, id) find(id, "Play").ProximityPrompt.Triggered:Fire(p) end
local function untilResult(p, seconds, each)
	results[p.Name] = nil
	local stop = Sim.now + seconds
	while not results[p.Name] and Sim.now < stop do
		if each then each() end
		Sim.run(1 / 30)
	end
	return results[p.Name]
end
local function expect(id, r, stars, what)
	ok(r and r.id == id and r.stars == stars, ("%s: %s, wanted %d stars, got %s"):format(id, what, stars, r and (r.stars .. " (" .. r.line .. ")") or "nothing"))
	if r then ok((root(ann).CFrame.Position - find(id, "Arrive").CFrame.Position).Magnitude < 6, id .. ": back at the way in") end
	Sim.run(0.5)
	ok(not gui.Goal.Visible, id .. ": the goal line goes away")
end
-- presses whatever button on the screen says this
local function tap(text)
	for _, b in gui:GetDescendants() do
		if b:IsA("TextButton") and b.Text == text and b.Parent.Name ~= "Result" then b.Activated:Fire() return true end
	end
	error("no button says " .. text)
end

-- what the player's screen looks like at a few moments, for test/screens.mjs to draw
local serde, fs, shots = require("@lune/serde"), require("@lune/fs"), {}
local function shot(name)
	if not process.args[2] then return end
	local function dump(i)
		local o = { c = i.ClassName, n = i.Name, k = {} }
		local function u(v) return { v.X.Scale, v.X.Offset, v.Y.Scale, v.Y.Offset } end
		local function h(c) return { math.round(c.R * 255), math.round(c.G * 255), math.round(c.B * 255) } end
		if i:IsA("GuiObject") then
			if not i.Visible then return nil end
			o.p, o.s, o.a, o.bg, o.bt, o.o, o.z = u(i.Position), u(i.Size), { i.AnchorPoint.X, i.AnchorPoint.Y }, h(i.BackgroundColor3), i.BackgroundTransparency, i.LayoutOrder, i.ZIndex
			if i:IsA("TextLabel") or i:IsA("TextButton") then o.t, o.ts, o.tc, o.tt, o.f, o.x, o.y = i.Text, i.TextSize, h(i.TextColor3), i.TextTransparency, i.FontFace.Family:match("([%w]+)%.json") .. i.FontFace.Weight.Value, i.TextXAlignment.Name, i.TextYAlignment.Name end
		elseif i.ClassName == "UIScale" then o.scale = i.Scale
		elseif i.ClassName == "UICorner" then o.r = i.CornerRadius.Offset
		elseif i.ClassName == "UIListLayout" then o.pad, o.al = i.Padding.Offset, i.HorizontalAlignment.Name
		elseif i.ClassName == "UIGridLayout" then o.cell, o.gap = u(i.CellSize), u(i.CellPadding) end
		for _, k in i:GetChildren() do table.insert(o.k, dump(k)) end
		return o
	end
	local cam, hud, was = game:GetService("Workspace").CurrentCamera, Sim.require(scripts.FreshWorld.Hud), nil
	was, shots[name] = cam.ViewportSize, {}
	for size, at in { phone = { 844, 390 }, ipad = { 1180, 820 }, upright = { 390, 844 } } do
		cam.ViewportSize = roblox.Vector2.new(at[1], at[2]) hud.fit()
		shots[name][size] = dump(gui)
	end
	cam.ViewportSize = was hud.fit()
	fs.writeFile(process.args[2], serde.encode("json", shots))
end
shot("hello")

---- Moon Walk
press(ann, "space")
Sim.run(6)
shot("space")
ok(root(ann):FindFirstChild("FreshFloat") ~= nil and root(ann).CFrame.Position.Y > 120, "space: on the Moon in low gravity")
local r = untilResult(ann, 60, function()
	for i = 1, 8 do stand(ann, find("space", "Find" .. i).CFrame) Sim.run(0.6) if i == 3 then shot("found") end end
end)
Sim.run(1.5) shot("result")
expect("space", r, 3, "all eight, fast")
ok(root(ann):FindFirstChild("FreshFloat") == nil, "space: gravity is normal again")
press(ann, "space")
Sim.run(6)
stand(ann, CFrame.new(0, -30, 0))
Sim.run(0.6)
ok((root(ann).CFrame.Position - find("space", "Start").CFrame.Position).Magnitude < 8, "space: falling puts you back on the Moon")
expect("space", untilResult(ann, 90), 0, "found nothing in time")

---- Planet Hop
press(ann, "planets")
Sim.run(1)
Do:FireServer("step", 8) Sim.run(0.5)
ok(results.Ann == nil or results.Ann.id ~= "planets", "planets: cannot claim Neptune from the ground")
r = untilResult(ann, 60, function() for i = 1, 8 do stand(ann, find("planets", "Planet" .. i).CFrame) Sim.run(0.7) end end)
expect("planets", r, 3, "all eight, fast")
press(ann, "planets") Sim.run(1)
for i = 1, 3 do stand(ann, find("planets", "Planet" .. i).CFrame) Sim.run(0.7) end
stand(ann, find("planets", "Planet3").CFrame - V3.new(0, 50, 0)) Sim.run(0.6)
ok((root(ann).CFrame.Position - find("planets", "Planet3").CFrame.Position).Magnitude < 6, "planets: a fall goes back to the last planet")
expect("planets", untilResult(ann, 160), 0, "gave up at Mars")

---- Perfect Pour
local UIS = game:GetService("UserInputService")
local E = roblox.Enum
local function pour(offset)
	press(ann, "lab") Sim.run(1)
	local s = seeds.Ann
	shot("lab")
	return untilResult(ann, 60, function()
		for k = 1, 3 do
			local key = { UserInputType = E.UserInputType.Keyboard, KeyCode = E.KeyCode.Space }
			UIS.InputBegan:Fire(key, false)
			Sim.run((s.pours[k].turn + offset) / s.pours[k].rate)
			UIS.InputEnded:Fire(key, false)
			Sim.run(2.4)
		end
		Sim.run(3)
	end)
end
local slice = find("lab", "Fill9")
local was = { slice.Transparency, slice.Color, slice.Size }
expect("lab", pour(0.012), 3, "let go at the change")
ok(slice.Transparency == was[1] and slice.Size == was[3], "lab: the flask is as it was")
expect("lab", pour(-0.2), 0, "let go too soon")
expect("lab", pour(0.05), 2, "a little too much")

---- Book Tower
local function tower(wrong)
	press(ann, "books") Sim.run(1)
	local s = seeds.Ann
	shot("books")
	return untilResult(ann, 40, function()
		for i = 1, 5 do
			local truth
			for _, q in Questions.TrueFalse do if q[2] == s.ask[i][2] then truth = q[3] end end
			if i <= wrong then truth = not truth end
			stand(ann, find("books", "Gate" .. i):FindFirstChild(truth and "True" or "False").CFrame - V3.new(0, 4, 0))
			Sim.run(1)
		end
		ok(find("books", "Gate5"):FindFirstChild("True").CanCollide ~= find("books", "Gate5"):FindFirstChild("False").CanCollide, "books: one door is open")
		stand(ann, find("books", "Top").CFrame) Sim.run(1.5)
	end)
end
expect("books", tower(0), 3, "five right")
ok(find("books", "Gate5"):FindFirstChild("True").CanCollide and find("books", "Gate5"):FindFirstChild("False").CanCollide, "books: the doors shut again")
expect("books", tower(1), 2, "four right") expect("books", tower(3), 1, "two right")
press(ann, "books") Sim.run(1) Do:FireServer("step", "top") stand(ann, find("books", "Top").CFrame) Do:FireServer("step", "top") Sim.run(1)
ok(gui.Goal.Visible, "books: flying to the top wins nothing")
tap("Stop") Sim.run(1) ok(not gui.Goal.Visible, "Stop ends a game")

---- Code the Robot
local NAMES = { F = "Go", L = "Left", R = "Right", O = "Repeat" }
local function code(bug)
	press(ann, "code") Sim.run(1.5)
	if bug then tap("Left") tap("Run") Sim.run(5) tap("Undo") tap("Go") tap("Run") Sim.run(5) tap("Undo") end
	return untilResult(ann, 90, function()
		for _, L in Rules.RobotLevels do
			for i = 1, #L.answer do tap(NAMES[L.answer:sub(i, i)]) end
			shot("code") tap("Run") Sim.run(#L.answer * 0.5 + 9)
		end
	end)
end
local robotHome = find("code", "Robot"):GetPivot()
expect("code", code(false), 3, "no bugs")
ok((find("code", "Robot"):GetPivot().Position - robotHome.Position).Magnitude < 0.01, "code: the robot goes home")
expect("code", code(true), 2, "two bugs first")

---- Knight's Path
local function knight(waste)
	press(ann, "chess") Sim.run(1)
	local s = seeds.Ann
	local at = s.start
	local function go(sq)
		Sim.tapped = find("chess", "Sq" .. sq)
		UIS.InputBegan:Fire({ UserInputType = E.UserInputType.Touch, Position = V3.zero }, false)
		Sim.run(1) at = sq
	end
	if waste then for _ = 1, waste do local b = at go(Rules.knightMoves(at)[1]) go(b) end end
	Sim.tapped = find("chess", "Sq" .. at) -- tapping your own square does nothing
	UIS.InputBegan:Fire({ UserInputType = E.UserInputType.Touch, Position = V3.zero }, false) Sim.run(0.2)
	return untilResult(ann, 40, function()
		for _, target in s.targets do
			while at ~= target do
				for _, m in Rules.knightMoves(at) do if Rules.knightDistance(m, target) < Rules.knightDistance(at, target) then go(m) break end end
			end
		end
		Sim.run(2)
	end)
end
local sq = find("chess", "Sq1").Color
expect("chess", knight(), 3, "fewest moves") expect("chess", knight(1), 2, "two wasted") expect("chess", knight(3), 1, "six wasted")
ok(find("chess", "Sq1").Color == sq, "chess: the board is plain again")

---- Prime Bridge
local function cross(wrong)
	press(ann, "primes") Sim.run(1)
	local s = seeds.Ann
	return untilResult(ann, 60, function()
		for r = 1, 12 do
			for c = 1, 3 do
				if r <= wrong and not Rules.isPrime(s.rows[r][c]) then
					stand(ann, find("primes", ("Tile_%d_%d"):format(r, c)).Top.CFrame) Sim.run(2)
					ok(root(ann).CFrame.Position.Y > 0, "primes: back after a wrong step") break
				end
			end
			for c = 1, 3 do if Rules.isPrime(s.rows[r][c]) then stand(ann, find("primes", ("Tile_%d_%d"):format(r, c)).Top.CFrame) Sim.run(0.6) end end
		end
		stand(ann, find("primes", "End").CFrame) Sim.run(1)
	end)
end
local tileHome = find("primes", "Tile_3_1"):GetPivot().Position
expect("primes", cross(0), 3, "no wrong steps") expect("primes", cross(3), 2, "three wrong") expect("primes", cross(6), 1, "six wrong")
ok((find("primes", "Tile_3_1"):GetPivot().Position - tileHome).Magnitude < 0.01, "primes: the tiles are back")
press(ann, "primes") Sim.run(1) stand(ann, find("primes", "Tile_3_1").Top.CFrame) Sim.run(1)
ok((root(ann).CFrame.Position - find("primes", "Start").CFrame.Position).Magnitude < 8, "primes: no skipping rows") tap("Stop") Sim.run(1)

---- Deep Answer, two players at once
local ben = Sim.join("Ben", 8)
Sim.run(1)
press(ann, "krillion") Sim.run(2) press(ben, "krillion")
local bySaid = {}
for _, q in Questions.Deep do bySaid[q.q] = q end
results.Ben = nil
local padHome = find("krillion", "Pad1"):GetPivot().Position
r = untilResult(ann, 200, function()
	local q = bySaid[find("krillion", "Question").Words.Text.Text]
	if not q then return end
	for i = 1, 4 do
		local pad = find("krillion", "Pad" .. i)
		local says = pad.Answer.Words.Text.Text
		if says == q.right[3][1] then stand(ann, pad:GetPivot()) end
		if says == q.wrong and root(ben).CFrame.Position.Y > -8 then stand(ben, CFrame.new(padHome) * CFrame.new(pad:GetPivot().Position - padHome)) end
	end
	Sim.run(1)
end)
expect("krillion", r, 3, "always the rarest")
ok(results.Ben and results.Ben.stars == 0 and results.Ben.paid == 0, "krillion: always wrong wins nothing")
ok((find("krillion", "Pad1"):GetPivot().Position - padHome).Magnitude < 0.01, "krillion: the pads are back up")

---- Colour Floor, Ben stands still
press(ann, "jam") Sim.run(1) press(ben, "jam") results.Ben = nil
local floor = find("jam", "Floor_1_1").CFrame.Position.Y
r = untilResult(ann, 120, function()
	for _, p in { ann, ben } do -- pretend gravity: no solid tile below means falling
		local under = false
		for _, t in W.jam:GetDescendants() do
			if t:IsA("BasePart") and t.Name:match("^Floor_") and t.CanCollide then
				local d = t.CFrame:PointToObjectSpace(root(p).CFrame.Position)
				if math.abs(d.X) <= 4.2 and math.abs(d.Z) <= 4.2 then under = true end
			end
		end
		if not under and (root(p).CFrame.Position - find("jam", "Start").CFrame.Position).Magnitude < 45 then root(p).CFrame = root(p).CFrame - V3.new(0, 6, 0) end
	end
	local name = find("jam", "Call").Words.Text.Text
	local c = find("jam", "Call").Words.Text.TextColor3
	if ({ Red = 1, Yellow = 1, Green = 1, Blue = 1, Purple = 1, Pink = 1 })[name] then
		for _, t in W.jam:GetDescendants() do
			if t:IsA("BasePart") and t.Name:match("^Floor_") and t.CanCollide and (V3.new(t.Color.R, t.Color.G, t.Color.B) - V3.new(c.R, c.G, c.B)).Magnitude < 0.02 then stand(ann, t.CFrame) break end
		end
	end
	Sim.run(0.2)
end)
expect("jam", r, 3, "eight rounds")
ok(results.Ben and results.Ben.stars < 3 and results.Ben.id == "jam", "jam: standing still loses")

---------------------------------------------------------------- the rest: map, falling off, dying, leaving mid-game, saving
tap("Map") ok(gui.Map.Visible, "the map opens") Sim.run(4) shot("map")
gui.Map.Frame.planets.Activated:Fire() Sim.run(2)
ok((root(ann).CFrame.Position - find("planets", "Arrive").CFrame.Position).Magnitude < 6, "the map takes you there") ok(not gui.Map.Visible, "and closes")
stand(ann, CFrame.new(100, -120, 0)) Sim.run(1)
ok((root(ann).CFrame.Position - find("planets", "Arrive").CFrame.Position).Magnitude < 6, "falling off puts you back on that island")
press(ann, "code") Sim.run(1.5) Sim.body(ann) Sim.run(1)
ok(not gui.Goal.Visible, "a new body ends the game")
for _, bad in { { "play", 5 }, { "play", "nope" }, { "go", "nope" }, { {}, 1 }, { "step", 0 / 0 }, { "step", 1, "x" } } do Do:FireServer(table.unpack(bad)) end
press(ann, "chess") Sim.run(1)
for _, bad in { { 1.5 }, { "end" }, { 0 / 0 }, { -3 }, { {} } } do Do:FireServer("step", table.unpack(bad)) end
Sim.run(0.5) tap("Stop") Sim.run(1.2)
press(ann, "primes") Sim.run(1)
for _, bad in { { 1.5, 1 }, { 1, 9 }, { "a", "b" }, { 99, 1 }, { 0 / 0, 1 } } do Do:FireServer("step", table.unpack(bad)) end
Sim.run(1) tap("Stop") Sim.run(1.2)
press(ann, "lab") Sim.run(1) Do:FireServer("step", 1, 0.9) Do:FireServer("step", 1, 0 / 0) Do:FireServer("step", {}, {}) Sim.run(1) tap("Stop") Sim.run(1)
for id in World.ById do local n = 0 for _, g in W.plaza["Lantern_" .. id]:GetChildren() do if g.Name == "Glow" and g.Material == E.Material.Neon then n += 1 end end ok(n > 0, "lantern lit: " .. id) end
ok(find("plaza", "TopBoard").Words.Row1.Text:find("Ann"), "Ann is on the board")
press(ben, "krillion") Sim.run(8) Sim.quit(ben) Sim.run(80)
ok(#find("krillion", "Question").Words.Text.Text > 0 and find("krillion", "Question").Words.Text.Text == "Deep Answer", "krillion: the round ends when everyone leaves")
Sim.quit(ann) Sim.run(3)
local saved = Sim.store.FreshWorld1.p7
ok(saved and saved.stars.lab == 3 and saved.stars.jam == 3 and saved.points > 400, "saved: " .. (saved and saved.points or "nothing"))
-- a store that is down must not wipe anyone
Sim.client = nil Sim.storeDown = true
local ann2 = Sim.join("Ann", 7) Sim.run(8)
press(ann2, "planets") Sim.run(1) for i = 1, 8 do stand(ann2, find("planets", "Planet" .. i).CFrame) Do.OnServerEvent:Fire(ann2, "step", i) Sim.run(0.3) end
Sim.storeDown = false Sim.quit(ann2) Sim.run(8)
ok(Sim.store.FreshWorld1.p7.points == saved.points, "nothing is overwritten after a failed load")

for _, e in Sim.errors do fails += 1 print("  ERROR " .. e) end
for _, w in Sim.warnings do fails += 1 print("  WARNING " .. w) end
print(("%d checks, %d failed"):format(checks, fails))
if fails > 0 then process.exit(1) end
