-- Fresh World, the player's side: talks to the server, runs the screen and whichever game is being played.
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local StarterGui = game:GetService("StarterGui")
local UserInputService = game:GetService("UserInputService")
local TweenService = game:GetService("TweenService")

local me = Players.LocalPlayer
local Fresh = ReplicatedStorage:WaitForChild("Fresh")
local World = require(Fresh:WaitForChild("World"))
local Rules = require(Fresh:WaitForChild("Rules"))
local Do, Tell = Fresh:WaitForChild("Do"), Fresh:WaitForChild("Tell")
local world = workspace:WaitForChild("World")
local Hud = require(script:WaitForChild("Hud"))
local Living = require(script:WaitForChild("Living"))
local Fly = require(script:WaitForChild("Fly"))
local Sky = require(script:WaitForChild("Sky"))
local Wardrobe = require(script:WaitForChild("Wardrobe"))
local Games = script:WaitForChild("Games")
local playing = nil -- { id, game, tidy }
local opening = false -- the first look round

pcall(function() StarterGui:SetCoreGuiEnabled(Enum.CoreGuiType.PlayerList, false) end) -- the plaza board does this job

---------------------------------------------------------------- walking on and off
local function controls(on)
	pcall(function()
		local c = require(me.PlayerScripts:WaitForChild("PlayerModule", 3)):GetControls()
		if on then c:Enable() else c:Disable() end
	end)
end
local function camera(cf)
	local cam = workspace.CurrentCamera
	if cf then
		cam.CameraType = Enum.CameraType.Scriptable
		TweenService:Create(cam, TweenInfo.new(0.7, Enum.EasingStyle.Quad, Enum.EasingDirection.Out), { CFrame = cf }):Play()
	else
		cam.CameraType = Enum.CameraType.Custom
		local human = me.Character and me.Character:FindFirstChildOfClass("Humanoid")
		if human then cam.CameraSubject = human end
	end
end

---------------------------------------------------------------- the arrow that shows where to go
local arrow = Hud.make("Part", { Name = "FreshArrow", Anchored = true, CanCollide = false, CanQuery = false, CanTouch = false, CastShadow = false, Material = Enum.Material.Neon, Transparency = 1, Size = Vector3.new(1.4, 60, 1.4), Color = World.Colours.lime, Parent = workspace })
local bill = Hud.make("BillboardGui", { Size = UDim2.fromOffset(170, 58), AlwaysOnTop = true, Enabled = false, LightInfluence = 0, MaxDistance = 1000, Parent = arrow })
local billText = Hud.text({ Font = Enum.Font.FredokaOne, TextSize = 20, TextStrokeTransparency = 0.3, TextStrokeColor3 = World.Colours.night, TextColor3 = World.Colours.lime, Size = UDim2.fromScale(1, 1), Text = "", Parent = bill })
local pointing = nil
local function point(position, label)
	pointing = position and { at = position, label = label } or nil
	arrow.Transparency = if position then 0.62 else 1
	bill.Enabled = position ~= nil
	if position then
		arrow.CFrame = CFrame.new(position + Vector3.new(0, 33, 0))
		bill.StudsOffsetWorldSpace = Vector3.new(0, -23, 0)
	end
end

---------------------------------------------------------------- one game at a time
local function root() return me.Character and me.Character:FindFirstChild("HumanoidRootPart") end
local function stop()
	local was = playing
	playing = nil
	point(nil)
	Hud.noGoal()
	if was then
		for i = #was.tidy, 1, -1 do
			local job = was.tidy[i]
			local ok, err = pcall(function()
				if type(job) == "function" then job() else job:Disconnect() end
			end)
			if not ok then warn(err) end
		end
	end
	controls(true)
	camera(nil)
end
local function start(info)
	opening = false
	stop()
	Hud.close()
	local place = table.clone(World.ById[info.id])
	if info.gold then place.game, place.how, place.limit = "Gold round", place.gold, place.goldLimit end
	Fly.stop()
	local now = { id = info.id, tidy = {} }
	playing = now
	local ctx = {
		World = World, Rules = Rules, Hud = Hud, place = place, model = world[info.id], gold = info.gold == true, player = me, root = root, point = point, camera = camera, controls = controls,
		send = function(...) Do:FireServer("step", ...) end,
		live = function() return playing == now end,
	}
	function ctx.after(job) table.insert(now.tidy, job) end
	function ctx.every(f) -- each frame while the game lasts
		ctx.after(RunService.Heartbeat:Connect(f))
	end
	local found = {} -- games ask for the same parts every frame
	function ctx.find(name)
		found[name] = found[name] or ctx.model:FindFirstChild(name, true)
		return found[name]
	end
	Hud.goal(place.game, place.how, if info.gold then Color3.fromRGB(255, 205, 84) else nil)
	now.game = require(Games:WaitForChild(info.id))(ctx, info)
end

-- the gold round's own prompt shows once an island has three stars
local function goldPrompts(data)
	for _, place in World.Places do
		local pad = world[place.id]:FindFirstChild("Play", true)
		local prompt = pad and pad:FindFirstChild("GoldPrompt")
		if prompt then prompt.Enabled = data.stars[place.id] == 3 end
	end
end
local cubes = Living.cubes(World, root, function(name) Do:FireServer("cube", name) end)

Tell.OnClientEvent:Connect(function(what, a, ...)
	if what == "state" then
		Hud.state(a)
		Living.lanterns(a.stars, a.gold, World)
		cubes(a.cubes)
		goldPrompts(a)
	elseif what == "quest" then
		Hud.tip(("%s  +%d %s"):format(a, (...), World.PointsName), 4.5, World.Colours.lime)
		Hud.tune({ 1.2, 1.5, 1.8, 2.2 })
	elseif what == "cube" then
		local found, all, paid = ...
		Hud.shout(("Cube %d of %d"):format(found, all), if found == all then "You found every one! The golden cube is yours: see Style." else ("+%d %s"):format(paid, World.PointsName), World.Colours.peach, 2.4)
		Hud.tune({ 1.3, 1.6, 2 })
	elseif what == "bought" then
		Hud.confetti(26, { World.Colours.lime, World.Colours.peach, World.Colours.cream })
		Hud.tune({ 1, 1.3, 1.7 })
	elseif what == "shower" then
		Sky.shower(a, (...), { World = World, Hud = Hud, root = root, busy = function() return playing ~= nil end, send = function(...) Do:FireServer(...) end })
	elseif what == "caught" then
		if Sky.caught then Sky.caught(a) end
	elseif what == "start" then
		start(a)
	elseif what == "step" or what == "room" then
		local f = playing and playing.game and playing.game[a]
		if f then f(...) end
	elseif what == "stop" then
		stop()
	elseif what == "result" then
		stop()
		Hud.result(a)
	end
end)
Hud.onStop = function() Do:FireServer("leave") end
Hud.onPlay = function(id, gold) Do:FireServer("play", id, gold == true) end
Hud.onWear = function(id)
	if Hud.canBuy(id) then Do:FireServer("wear", id) else Hud.sound("bad") end
end
Hud.onMusic = function()
	Sky.quiet = not Sky.quiet
	return not Sky.quiet
end
Hud.onGo = function(id)
	opening = false
	Fly.stop()
	Hud.fade(true, 0.2)
	Do:FireServer("go", id)
	task.wait(0.35)
	Hud.fade(false, 0.4)
end
UserInputService.InputBegan:Connect(function(input, used)
	if used then return end
	if input.KeyCode == Enum.KeyCode.M or input.KeyCode == Enum.KeyCode.ButtonY then Hud.toggleMap() end
	if input.KeyCode == Enum.KeyCode.Q and not playing then Hud.toggleQuests() end
	if input.KeyCode == Enum.KeyCode.C and not playing then Hud.toggleStyle() end
end)

-- the prompts are not needed while playing
task.spawn(function()
	local service = game:GetService("ProximityPromptService")
	while true do
		task.wait(0.25)
		service.Enabled = playing == nil
		if pointing and root() then billText.Text = ("%s\n%d m"):format(pointing.label or "", math.floor((pointing.at - root().Position).Magnitude / 3)) end
	end
end)

-- arriving: one slow sweep over the islands and down to where you stand. Any touch, key or game ends it.
local function sweep()
	opening = true
	local cam = workspace.CurrentCamera
	cam.CameraType = Enum.CameraType.Scriptable
	Hud.shout("Fresh World", "Nine islands, nine games. All yours.", World.Colours.lime, 4.6)
	local skip = UserInputService.InputBegan:Connect(function(_, used) if not used then opening = false end end)
	local t, long = 0, 6.5
	local r = root()
	local home = if r then r.CFrame else CFrame.new(0, 5, 52)
	local last = home * CFrame.new(0, 5, 13)
	while opening and t < long do
		t += task.wait()
		local k = math.clamp(t / long, 0, 1)
		k = k * k * (3 - 2 * k)
		local a = math.rad(150) * (1 - k)
		local away = 330 * (1 - k) + 60 * k
		local from = CFrame.lookAt(Vector3.new(math.sin(a) * away, 175 * (1 - k) + 22 * k, math.cos(a) * away), Vector3.new(0, 18, 0))
		cam.CFrame = from:Lerp(CFrame.lookAt(last.Position, home.Position + Vector3.new(0, 2, 0)), math.clamp((k - 0.75) / 0.25, 0, 1))
	end
	skip:Disconnect()
	opening = false
	if not playing then camera(nil) end
end

Living.start()
Living.charge()
world.plaza:FindFirstChild("Stall", true).ProximityPrompt.Triggered:Connect(function() Hud.toggleStyle() end)
Wardrobe.start()
Sky.start(world)
Fly.start({ me = me, Hud = Hud, World = World, busy = function() return playing ~= nil or opening end, send = function(...) Do:FireServer(...) end })
Do:FireServer("ready")
task.spawn(sweep)
task.delay(8, function() if not playing then Hud.tip("Step on a glowing ring to fly to an island", 6) end end)
