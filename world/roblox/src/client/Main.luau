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
local Games = script:WaitForChild("Games")
local playing = nil -- { id, game, tidy }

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
	stop()
	Hud.close()
	local place = World.ById[info.id]
	local now = { id = info.id, tidy = {} }
	playing = now
	local ctx = {
		World = World, Rules = Rules, Hud = Hud, place = place, model = world[info.id], player = me, root = root, point = point, camera = camera, controls = controls,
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
	Hud.goal(place.game, place.how)
	now.game = require(Games:WaitForChild(info.id))(ctx, info)
end

Tell.OnClientEvent:Connect(function(what, a, ...)
	if what == "state" then
		Hud.state(a)
		Living.lanterns(a.stars, World)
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
Hud.onPlay = function(id) Do:FireServer("play", id) end
Hud.onGo = function(id)
	Hud.fade(true, 0.2)
	Do:FireServer("go", id)
	task.wait(0.35)
	Hud.fade(false, 0.4)
end
UserInputService.InputBegan:Connect(function(input, used)
	if used then return end
	if input.KeyCode == Enum.KeyCode.M or input.KeyCode == Enum.KeyCode.ButtonY then Hud.toggleMap() end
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

Living.start()
Do:FireServer("ready")
task.delay(1.2, function() if not playing then Hud.shout("Fresh World", "Pick an island and play its game", World.Colours.lime, 3.2) end end)
