-- Everything between the games, with pretend players: launch pads, gliding, quests, hidden cubes, star showers, the style stall and the
-- gold rounds. Also draws those screens for test/screens.mjs.
--   lune run test/extras <folder holding FreshWorld.rbxl> [screens.json]
local process = require("@lune/process")
local roblox = require("@lune/roblox")
local V3 = roblox.Vector3
local Sim = require("./sim")
local shoot = require("./shoot")

local game = Sim.open((process.args[1] or "out") .. "/FreshWorld.rbxl")
local fails, checks = 0, 0
local function ok(yes, what)
	checks += 1
	if not yes then fails += 1 print("  FAIL " .. what) end
end
local W, Fresh = game:GetService("Workspace").World, game:GetService("ReplicatedStorage").Fresh
local Rules, World, Looks = Sim.require(Fresh.Rules), Sim.require(Fresh.World), Sim.require(Fresh.Looks)
local E = roblox.Enum

---------------------------------------------------------------- the rules on their own
for seed = 1, 200 do
	for r, row in Rules.primeRows(seed, true) do
		local n = 0
		for _, x in row do
			ok(x > 100 and x % 2 == 1 and x % 5 ~= 0, "a gold number is odd and over 100: " .. x)
			if Rules.isPrime(x) then n += 1 end
		end
		ok(n == 1, "gold: one prime in row " .. r)
	end
end
for seed = 1, 60 do
	local k, shut = Rules.knightRun(seed, true), {}
	for _, s in k.shut do shut[s] = true end
	ok(#k.shut == 14 and #k.targets == 3 and not shut[k.start], "gold knight: a board")
	local at, sum = k.start, 0
	for _, t in k.targets do
		ok(not shut[t], "gold knight: no star on a guarded square")
		sum += Rules.knightDistance(at, t, shut) or 999
		at = t
	end
	ok(sum == k.best, "gold knight: it can be done in the moves it says")
end
for i, L in Rules.GoldLevels do
	local _, how = Rules.robot(L, L.answer)
	ok(how == "goal" and #L.answer <= L.slots and (L.loop or not L.answer:find("O")), "gold robot board " .. i .. ": " .. how)
	for _, w in L.walls do ok(not (w[1] == L.start[1] and w[2] == L.start[2]) and not (w[1] == L.goal[1] and w[2] == L.goal[2]), "gold board " .. i .. ": no wall on the start or the battery") end
end
for day = 20000, 20400 do
	local q = World.today(day)
	ok(#q == 3 and q[1].kind ~= q[2].kind and q[2].kind ~= q[3].kind and World.ById[q[1].id] ~= nil, "three different quests on day " .. day)
end
for seed = 1, 50 do
	for _, s in World.falling(seed) do ok(math.sqrt(s.x ^ 2 + s.z ^ 2) <= World.Shower.radius + 0.01 and s.at < World.Shower.lasts - 5, "a star lands on the plaza in time") end
end
local seen = {}
for _, look in Looks.All do
	ok(not seen[look.id], "one of each: " .. look.id)
	seen[look.id] = true
	ok((look.bits ~= nil) ~= (look.colours ~= nil), look.id .. " has parts or colours")
	ok((look.kind == "trail") == (look.colours ~= nil), look.id .. " is the right kind")
end

---------------------------------------------------------------- start
local all = {}
for id in World.ById do all[id] = 3 end
Sim.store.FreshWorld1 = { p7 = { points = 700, plays = 30, stars = all }, p8 = { points = 30, stars = {} } }
Sim.exec(game:GetService("ServerScriptService").FreshWorld)
Sim.run(1)
local results, seeds, told = {}, {}, {}
Sim.listen = function(player, what, a)
	if what == "result" then results[player.Name] = a end
	if what == "start" then seeds[player.Name] = a end
	told[what] = a
end
local ann = Sim.join("Ann", 7)
game:GetService("Players").LocalPlayer = ann
Sim.client = ann
local scripts = roblox.Instance.new("Folder")
scripts.Name, scripts.Parent = "PlayerScripts", ann
for _, s in game:GetService("StarterPlayer").StarterPlayerScripts:GetChildren() do s:Clone().Parent = scripts end
Sim.run(1)
Sim.exec(scripts.FreshWorld)
local camera = game:GetService("Workspace").CurrentCamera
Sim.run(2)
ok(camera.CameraType == E.CameraType.Scriptable and camera.CFrame.Position.Y > 60, "arriving: the camera sweeps over the islands")
Sim.run(6)
ok(camera.CameraType == E.CameraType.Custom, "and comes down to the player")
local gui, Do = ann.PlayerGui.FreshWorld, Fresh.Do
local Fly = Sim.require(scripts.FreshWorld.Fly)
local shot = shoot(Sim, game, gui, Sim.require(scripts.FreshWorld.Hud), process.args[2])
camera.CFrame = roblox.CFrame.new(0, 9000, 0)
local function root(p) return p.Character.HumanoidRootPart end
local function stand(p, cf) root(p).CFrame = cf + V3.new(0, 3, 0) end
local function find(id, name) return W[id]:FindFirstChild(name, true) end
local function air(p, on) p.Character:SetAttribute("InAir", on or nil) end
local function tap(name)
	for _, b in gui:GetDescendants() do if b:IsA("TextButton") and b.Name == name then b.Activated:Fire() return end end
	error("no button called " .. name)
end
local function sparks() return tonumber(gui.Top.Frame.Sparks.Text:match("%d+")) end
ok(sparks() == 700, "700 to spend")
shot("arrive")

---------------------------------------------------------------- launch pads, both ways, to every island
local pads = {}
for _, p in W:GetDescendants() do if p:IsA("BasePart") and p:HasTag("Launch") then table.insert(pads, p) end end
ok(#pads == 18, "a pad to every island and one home from each: " .. #pads)
for id in World.ById do
	for _, p in pads do
		if p:GetAttribute("To") ~= id then continue end
		stand(ann, p.CFrame)
		Sim.run(1)
		ok(root(ann).CFrame.Position.Y > 40, "in the air to " .. id)
		Sim.run(1.4)
		ok((root(ann).CFrame.Position - find(id, "Arrive").CFrame.Position).Magnitude < 7, "the pad lands on " .. id)
		ok(ann.Character.Humanoid.PlatformStand == false, "and lets go")
		Sim.run(1)
	end
end
Sim.run(1)
for _, p in pads do if p:GetAttribute("To") == "plaza" and p:IsDescendantOf(W.lab) then stand(ann, p.CFrame) end end
Sim.run(3)
ok((root(ann).CFrame.Position - find("plaza", "Arrive").CFrame.Position).Magnitude < 7, "and home again")

---------------------------------------------------------------- double jump and gliding
air(ann, true)
root(ann).CFrame = roblox.CFrame.new(0, 60, 40)
root(ann).AssemblyLinearVelocity = V3.new(0, -20, 0)
Fly.press()
ok(root(ann).AssemblyLinearVelocity.Y > 50, "a second jump in the air")
root(ann).AssemblyLinearVelocity = V3.new(0, -60, 0)
Fly.press() Sim.run(1.5)
ok(Fly.gliding and ann:GetAttribute("Gliding") == true, "the third opens the glider")
local v = root(ann).AssemblyLinearVelocity
ok(v.Y > -14 and V3.new(v.X, 0, v.Z).Magnitude > 40, "gliding is slow down and fast along")
local wind
for _, p in W:GetDescendants() do if p:IsA("BasePart") and p:HasTag("Wind") then wind = p end end
root(ann).CFrame = roblox.CFrame.new(wind.CFrame.Position)
Sim.run(1)
ok(root(ann).AssemblyLinearVelocity.Y > 25, "wind lifts you")
air(ann, false) Sim.run(0.2)
ok(not Fly.gliding and ann:GetAttribute("Gliding") == false, "landing folds it")
air(ann, true) Fly.press() Fly.press() Sim.run(0.5) ok(Fly.gliding, "open again")
find("space", "Play").PlayPrompt.Triggered:Fire(ann) Sim.run(0.2)
ok(not Fly.gliding, "a game folds it") Fly.press() Fly.press() ok(not Fly.gliding, "and it stays shut in a game")
for _, b in gui.Goal:GetDescendants() do if b:IsA("TextButton") then b.Activated:Fire() end end
air(ann, false) Sim.run(4)

---------------------------------------------------------------- hidden cubes: every one can be reached and pays once
local before, n = sparks(), 0
for _, id in { "plaza", table.unpack(World.Order) } do
	for i = 1, World.CubesEach do
		n += 1
		local at = find(id, "Cube" .. i):GetPivot().Position
		air(ann, true) root(ann).CFrame = roblox.CFrame.new(at) Sim.run(0.7)
		ok(told.cube == id .. i, "found " .. id .. i)
	end
end
ok(n == 30 and sparks() >= before + 30 * World.CubePay, "thirty cubes paid")
local after = sparks()
root(ann).CFrame = roblox.CFrame.new(find("lab", "Cube1"):GetPivot().Position) Sim.run(1)
Do:FireServer("cube", "lab1") Do:FireServer("cube", "nope9") Do:FireServer("cube", 4) Sim.run(0.3)
ok(sparks() == after, "a cube pays once")
air(ann, false) stand(ann, find("plaza", "Arrive").CFrame) Sim.run(1)

---------------------------------------------------------------- the style stall
find("plaza", "Stall").ProximityPrompt.Triggered:Fire(ann) Sim.run(0.2)
ok(gui.Style.Visible, "the stall opens Style") shot("style")
local had = sparks()
tap("krill") Sim.run(0.3)
ok(sparks() == had - Looks.ById.krill.price and ann:GetAttribute("pet") == "krill", "bought and worn")
tap("krill") Sim.run(0.3) ok(ann:GetAttribute("pet") == "" and sparks() == had - Looks.ById.krill.price, "taken off, not paid twice")
tap("krill") tap("cube") Sim.run(0.3) ok(ann:GetAttribute("pet") == "cube", "all the cubes earn the golden one")
tap("crown") Do:FireServer("wear", "crown") Sim.run(0.3) ok(ann:GetAttribute("trail") ~= "crown", "the gold trail has to be won")
tap("Tab_trail") tap("rainbow") Sim.run(0.3) shot("trails")
ok(ann:GetAttribute("trail") == "rainbow", "a trail")
tap("Tab_glider") tap("kite") Sim.run(0.3) shot("gliders")
camera.CFrame = root(ann).CFrame Sim.run(0.5)
ok(game:GetService("Workspace"):FindFirstChild("Look_cube") ~= nil and root(ann):FindFirstChild("FreshTrail") ~= nil, "and they are drawn")
air(ann, true) Fly.press() Fly.press() Sim.run(0.4)
ok(game:GetService("Workspace"):FindFirstChild("Look_kite") ~= nil, "gliding on what you wear")
air(ann, false) Sim.run(0.4) ok(game:GetService("Workspace"):FindFirstChild("Look_kite") == nil, "folded away")
camera.CFrame = roblox.CFrame.new(0, 9000, 0)
tap("StyleButton") Sim.run(0.1)
local ben = Sim.join("Ben", 8) Sim.run(1)
Do.OnServerEvent:Fire(ben, "wear", "whale") Do.OnServerEvent:Fire(ben, "wear", "cube") Do.OnServerEvent:Fire(ben, "wear", "nope") Sim.run(0.2)
ok(ben:GetAttribute("pet") == "", "nobody wears what they cannot pay for")
Do.OnServerEvent:Fire(ben, "play", "lab", true) Sim.run(0.5)
ok(seeds.Ben.id == "lab" and not seeds.Ben.gold, "no gold round without three stars")
Do.OnServerEvent:Fire(ben, "leave") Sim.run(0.3)

---------------------------------------------------------------- gold rounds, each won once
local function gold(id)
	results.Ann = nil
	ok(find(id, "Play").GoldPrompt.Enabled, id .. ": the gold prompt is on")
	find(id, "Play").GoldPrompt.Triggered:Fire(ann) Sim.run(1)
	ok(seeds.Ann.gold == true, id .. ": a gold round")
	return seeds.Ann
end
local function crowned(id)
	local r = results.Ann
	ok(r and r.id == id and r.gold and r.crown and r.stars >= 2, id .. ": a crown, got " .. (r and (r.stars .. " " .. r.line) or "nothing"))
	Sim.run(1)
end
gold("space") Sim.run(5.5) shot("goldspace")
ok(gui.Goal.Visible, "warm and cold") for i = 1, 8 do stand(ann, find("space", "Find" .. i).CFrame) Sim.run(0.7) end crowned("space") shot("crown")
gold("planets") for i = 1, 8 do stand(ann, find("planets", "Planet" .. i).CFrame) Sim.run(0.7) end crowned("planets")
Sim.run(4) for i = 1, 8 do ok(find("planets", "Deck" .. i).CanCollide and find("planets", "Deck" .. i).Transparency == 0, "planet " .. i .. " is back") end
gold("planets") stand(ann, find("planets", "Planet1").CFrame) Sim.run(3) ok(not find("planets", "Deck1").CanCollide, "a planet melts") Sim.run(2) ok(find("planets", "Deck1").CanCollide, "and comes back")
Do:FireServer("leave") Sim.run(0.5)
local s = gold("lab")
for k = 1, 3 do
	local key = { UserInputType = E.UserInputType.Keyboard, KeyCode = E.KeyCode.Space }
	game:GetService("UserInputService").InputBegan:Fire(key, false) Sim.run(s.pours[k].turn / s.pours[k].rate + 0.02) game:GetService("UserInputService").InputEnded:Fire(key, false) Sim.run(2.5)
end
Sim.run(1) crowned("lab")
local Questions = Sim.require(Fresh.Questions)
local function truth(q) for _, t in Questions.TrueFalse do if t[2] == q then return t[3] end end end
s = gold("books") stand(ann, find("books", "Gate1"):FindFirstChild(if truth(s.ask[1][2]) then "False" else "True").CFrame - V3.new(0, 4, 0)) Sim.run(4)
ok(results.Ann and results.Ann.stars == 0, "books: one wrong door ends a gold climb") Sim.run(0.5)
s = gold("books") for i = 1, 5 do stand(ann, find("books", "Gate" .. i):FindFirstChild(if truth(s.ask[i][2]) then "True" else "False").CFrame - V3.new(0, 4, 0)) Sim.run(1) end
stand(ann, find("books", "Top").CFrame) Sim.run(1.5) crowned("books")
gold("code")
local NAMES = { F = "Go", L = "Left", R = "Right", O = "Repeat" }
local function say(text) for _, b in gui:GetDescendants() do if b:IsA("TextButton") and b.Text == text and b.Parent.Name == "Panel" then b.Activated:Fire() return end end error("no " .. text) end
for i, L in Rules.GoldLevels do for k = 1, #L.answer do say(NAMES[L.answer:sub(k, k)]) end if i == 2 then shot("goldcode") end say("Run") Sim.run(#L.answer * 0.9 + 9) end
crowned("code")
s = gold("chess")
local shut, at = {}, s.start
for _, q in s.shut do shut[q] = true end
Do:FireServer("step", s.shut[1]) Sim.run(0.3)
for _, t in s.targets do
	while at ~= t do
		for _, m in Rules.knightMoves(at) do
			if not shut[m] and (Rules.knightDistance(m, t, shut) or 99) < Rules.knightDistance(at, t, shut) then at = m Do:FireServer("step", m) Sim.run(0.9) break end
		end
	end
end
Sim.run(1.5) crowned("chess")
s = gold("primes")
for r = 1, 12 do for c = 1, 3 do if Rules.isPrime(s.rows[r][c]) then stand(ann, find("primes", ("Tile_%d_%d"):format(r, c)).Top.CFrame) Sim.run(0.6) end end end
stand(ann, find("primes", "End").CFrame) Sim.run(1) crowned("primes")
tap("crown") Sim.run(0.3) ok(ann:GetAttribute("trail") == "crown", "five crowns earn the gold trail")

---------------------------------------------------------------- star showers: all those stars charged the cube
stand(ann, find("plaza", "Arrive").CFrame) told.shower = nil
for _ = 1, 340 do if told.shower then break end Sim.run(1) end
ok(told.shower ~= nil, "a star shower comes")
local start, purse = Sim.now, sparks()
local stars = World.falling(told.shower)
for i, star in stars do
	if Sim.now - start < star.at then Sim.run(star.at - (Sim.now - start) + 0.05) end
	root(ann).CFrame = roblox.CFrame.new(star.x, 3, star.z) Sim.run(0.1)
	if i == 14 then shot("shower") end
end
Sim.run(1)
ok(sparks() >= purse + 25 * World.Shower.pay, "most of them can be caught: " .. sparks() - purse)
for i = 1, 36 do Do:FireServer("catch", i) end Sim.run(1.1) local got = sparks() for i = 1, 40 do Do:FireServer("catch", i) end Do:FireServer("catch", 1.5) Do:FireServer("catch", "x") Sim.run(0.3) ok(sparks() == got, "each pays once")
Sim.run(35) ok(game:GetService("Workspace"):FindFirstChild("Shower") == nil, "and it clears up")

---------------------------------------------------------------- today's quests
tap("DailyButton") Sim.run(0.2) ok(gui.Quests.Visible, "the quests open") shot("quests") tap("DailyButton")
for k = 1, 3 do Do:FireServer("wear", ("x"):rep(k)) end
Do:FireServer("air", true) Sim.run(48) Do:FireServer("air", false)
for id in World.ById do stand(ann, find(id, "Arrive").CFrame) Do:FireServer("launch", id) Sim.run(1.8) end
find("jam", "Play").PlayPrompt.Triggered:Fire(ann) Sim.run(1) Do:FireServer("leave") Sim.run(0.5)
Sim.quit(ben)
Sim.quit(ann) Sim.run(3)
local saved = Sim.store.FreshWorld1.p7
local quests, done = World.today(saved.day), 0
for i, q in quests do if saved.did[i] >= q.goal then done += 1 elseif q.kind ~= "island" then ok(false, "quest not done: " .. q.text .. " " .. saved.did[i]) end end
ok(done >= 2, "quests are kept: " .. done)
ok(saved.spent > 0 and saved.owned.krill and saved.wear.pet == "cube" and saved.cubes.lab2 and saved.gold.primes, "what was bought, found and won is saved")
-- coming back
local again = Sim.join("Ann", 7) Sim.run(1.5)
ok(again:GetAttribute("pet") == "cube", "and still worn next time")
Sim.quit(again) Sim.run(2)
ok(Sim.store.FreshWorld1.p7.spent == saved.spent and Sim.store.FreshWorld1.p7.points == saved.points, "nothing lost by a visit")

for _, e in Sim.errors do fails += 1 print("  ERROR " .. e) end
for _, w in Sim.warnings do fails += 1 print("  WARNING " .. w) end
print(("%d checks, %d failed"):format(checks, fails))
if fails > 0 then process.exit(1) end
