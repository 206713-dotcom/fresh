-- Fresh World, server side: who is here, what they are playing, and what they have won.
-- The server decides every star. A player's screen can only say "I did this step", and each game here checks it.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Fresh = ReplicatedStorage:WaitForChild("Fresh")
local World = require(Fresh:WaitForChild("World"))
local Rules = require(Fresh:WaitForChild("Rules"))
local Questions = require(Fresh:WaitForChild("Questions"))
local Looks = require(Fresh:WaitForChild("Looks"))
local Do, Tell = Fresh:WaitForChild("Do"), Fresh:WaitForChild("Tell")
local Save = require(script:WaitForChild("Save"))
local TopBoard = require(script:WaitForChild("TopBoard"))
local world = workspace:WaitForChild("World")
workspace:SetAttribute("Dusk", workspace:GetServerTimeNow()) -- every server opens at sunset; see client/Sky

local here = {} -- [player] = { save, run, place, asks }
local games, Extras = {}, nil

---------------------------------------------------------------- what every game can use
local Host = { World = World, Rules = Rules, Questions = Questions, Looks = Looks, world = world }

function Host.tell(player, ...)
	if player.Parent == Players then Tell:FireClient(player, ...) end
end
function Host.root(player)
	return player.Character and player.Character:FindFirstChild("HumanoidRootPart")
end
function Host.put(player, cf)
	local character, root = player.Character, Host.root(player)
	if not character or not root then return end
	root.AssemblyLinearVelocity = Vector3.zero
	character:PivotTo(cf + Vector3.new(0, 3, 0))
end
function Host.near(player, position, distance)
	local root = Host.root(player)
	return root ~= nil and (root.Position - position).Magnitude <= distance
end
local spots = {}
function Host.spot(id, name)
	local key = id .. "/" .. name
	spots[key] = spots[key] or world[id]:FindFirstChild(name, true)
	return spots[key]
end
-- low gravity on the Moon; 0 takes it off
function Host.float(player, share)
	local root = Host.root(player)
	if not root then return end
	local old = root:FindFirstChild("FreshFloat")
	if old then old:Destroy() end
	if share <= 0 then return end
	local force = Instance.new("VectorForce")
	force.Name = "FreshFloat"
	force.RelativeTo = Enum.ActuatorRelativeTo.World
	force.ApplyAtCenterOfMass = true
	force.Attachment0 = root:FindFirstChild("RootAttachment") or Instance.new("Attachment", root)
	force.Force = Vector3.new(0, root.AssemblyMass * workspace.Gravity * share, 0)
	force.Parent = root
end

local function state(player)
	local me = here[player]
	if me then Host.tell(player, "state", Extras.view(me)) end
end
local function pay(player, n)
	local me = here[player]
	if not me or n <= 0 then return end
	me.save.data.points += n
	me.save.dirty = true
	TopBoard.set(player, me.save.data.points)
end
Extras = require(script:WaitForChild("Extras"))(Host, here, pay, state)

-- ends a game: works out the pay, saves, and shows the result
function Host.finish(player, id, stars, line)
	local me = here[player]
	if not me then return end
	local run = me.run
	me.run = nil
	if run and games[id].clean then games[id].clean(run) end
	local data = me.save.data
	local before = data.stars[id] or 0
	local gold = run ~= nil and run.gold == true
	local crown = gold and stars >= 2 and not data.gold[id]
	local paid = if stars > 0 then World.pay(stars, if gold then 3 else before) + (if crown then World.CrownPay else 0) else 0
	if crown then data.gold[id] = true end
	if not gold then data.stars[id] = math.max(before, stars) end
	data.plays += 1
	me.save.dirty = true
	pay(player, paid)
	if stars > 0 then
		Extras.did(player, "win", 1)
		Extras.did(player, "stars", stars)
		Extras.did(player, "island", 1, id)
		Extras.charge(stars)
	end
	Host.put(player, Host.spot(id, "Arrive").CFrame)
	state(player)
	Host.tell(player, "result", { id = id, stars = stars, line = line, paid = paid, best = data.stars[id] or 0, record = not gold and stars > before, gold = gold, crown = crown, won = gold and stars >= 2 })
end

---------------------------------------------------------------- playing
local function leave(player, quiet)
	local me = here[player]
	if not me or not me.run then return end
	local run = me.run
	me.run = nil
	local g = games[run.id]
	if g.clean then g.clean(run) end
	if g.leave then g.leave(player) end
	if not quiet then
		Host.put(player, Host.spot(run.id, "Arrive").CFrame)
		Host.tell(player, "stop")
	end
end

local function play(player, id, gold)
	local me, place = here[player], World.ById[id]
	if not me or not place or not games[id] or not Host.root(player) then return end
	if me.run then
		if me.run.id == id and place.shared then return end
		leave(player, true)
		Host.tell(player, "stop")
	end
	me.place = id
	-- the gold round opens with three stars
	gold = gold == true and place.gold ~= nil and me.save.data.stars[id] == 3
	local run = { id = id, player = player, gold = gold, seed = math.random(1, 2 ^ 30), t0 = os.clock(), limit = if gold then place.goldLimit else place.limit }
	me.run = run
	if place.shared then
		games[id].join(player)
		return
	end
	local info = games[id].begin(run) or {}
	info.id, info.limit, info.gold = id, run.limit, gold
	if run.start ~= false then Host.put(player, run.start or Host.spot(id, "Start").CFrame) end
	Host.tell(player, "start", info)
end
function Host.elapsed(run)
	return os.clock() - run.t0
end
function Host.playing(player, id)
	local me = here[player]
	return me ~= nil and me.run ~= nil and me.run.id == id
end

for _, module in script:WaitForChild("Games"):GetChildren() do
	games[module.Name] = require(module)(Host)
end
for id in World.ById do
	local pad = Host.spot(id, "Play")
	pad.PlayPrompt.Triggered:Connect(function(player) play(player, id) end)
	if pad:FindFirstChild("GoldPrompt") then pad.GoldPrompt.Triggered:Connect(function(player) play(player, id, true) end) end
end

Do.OnServerEvent:Connect(function(player, what, a, b, c)
	local me = here[player]
	if not me or type(what) ~= "string" then return end
	-- nobody needs more than 30 messages a second
	local now = os.clock()
	if now - me.asks.t > 1 then me.asks = { t = now, n = 0 } end
	me.asks.n += 1
	if me.asks.n > 30 then return end

	if what == "ready" then
		state(player)
		Extras.join(player)
	elseif what == "play" and type(a) == "string" then
		play(player, a, b)
	elseif what == "wear" and type(a) == "string" then
		Extras.wear(player, a)
	elseif what == "cube" then
		Extras.cube(player, a)
	elseif what == "catch" then
		Extras.catch(player, a)
	elseif what == "air" then
		Extras.air(player, a)
	elseif what == "launch" and type(a) == "string" then
		Extras.launch(player, a)
	elseif what == "leave" then
		leave(player)
	elseif what == "go" and type(a) == "string" then
		if a ~= "plaza" and not World.ById[a] then return end
		leave(player)
		me.place = a
		Host.put(player, Host.spot(a, "Arrive").CFrame)
	elseif what == "step" and me.run then
		local g = games[me.run.id]
		if g.step then g.step(me.run, a, b, c) end
	end
end)

---------------------------------------------------------------- arriving and leaving
local function arrive(player)
	if here[player] then return end
	here[player] = { save = Save.load(player), place = "plaza", asks = { t = 0, n = 0 } }
	TopBoard.set(player, here[player].save.data.points)
	Extras.dress(player)
	state(player)
	player.CharacterAdded:Connect(function(character)
		leave(player, true) -- a new body starts fresh
		Host.tell(player, "stop")
		local me = here[player]
		if me and me.place ~= "plaza" then
			character:WaitForChild("HumanoidRootPart", 5)
			task.wait(0.1)
			Host.put(player, Host.spot(me.place, "Arrive").CFrame)
		end
	end)
end
Players.PlayerAdded:Connect(arrive)
for _, player in Players:GetPlayers() do task.spawn(arrive, player) end
Players.PlayerRemoving:Connect(function(player)
	leave(player, true)
	local me = here[player]
	here[player] = nil
	TopBoard.drop(player)
	if me then Save.write(player, me.save) end
end)
game:BindToClose(function()
	local left = 0
	for player, me in here do
		left += 1
		task.spawn(function()
			Save.write(player, me.save)
			left -= 1
		end)
	end
	local t = os.clock()
	while left > 0 and os.clock() - t < 20 do task.wait() end
end)

---------------------------------------------------------------- time limits, falling, and saving now and then
task.spawn(function()
	while true do
		Extras.tick(task.wait(0.25))
		for player, me in here do
			local root, run = Host.root(player), me.run
			if not root then continue end
			local g = run and games[run.id]
			if run and not g.join and run.limit and Host.elapsed(run) > run.limit then
				if g.timeout then g.timeout(run) else Host.finish(player, run.id, 0, "Time is up. Have another go!") end
				continue
			end
			local floor = g and g.floor and g.floor(run) or -70
			if root.Position.Y < floor then
				if g and g.fell then
					g.fell(run)
				else
					Host.put(player, Host.spot(me.place, "Arrive").CFrame)
				end
			end
		end
	end
end)
task.spawn(function()
	while true do
		task.wait(90)
		for player, me in here do
			if me.save.dirty then task.spawn(Save.write, player, me.save) end
		end
	end
end)
