-- A pretend Roblox, just big enough to run Fresh World's real scripts with pretend players: a clock the test controls, remotes,
-- signals, tweens, a data store and characters without physics. Lune's own Instance knows every real property, so a misspelt
-- one stops the test, as it would stop the game.
local fs = require("@lune/fs")
local luau = require("@lune/luau")
local roblox = require("@lune/roblox")
local Instance, V3, CFrame = roblox.Instance, roblox.Vector3, roblox.CFrame

local Sim = { now = 0, errors = {}, warnings = {}, store = {}, storeDown = false, sent = {} }

---------------------------------------------------------------- the clock and task library
local queue, order = {}, 0
local function oops(thread, err)
	local all = tostring(err) .. "\n" .. debug.traceback(thread)
	if #Sim.errors < 12 and not table.find(Sim.errors, all) then table.insert(Sim.errors, all) end
end
local dead = {}
local function resume(thread, ...)
	if dead[thread] or coroutine.status(thread) ~= "suspended" then return end
	local ok, err = coroutine.resume(thread, ...)
	if not ok then oops(thread, err) end
end
local function later(seconds, thread, ...)
	order += 1
	table.insert(queue, { at = Sim.now + math.max(seconds, 1 / 60), n = order, thread = thread, args = table.pack(...) })
end
local function thread(f) return if type(f) == "thread" then f else coroutine.create(f) end
local task = {}
function task.wait(s) local t = Sim.now later(s or 0, coroutine.running()) coroutine.yield() return Sim.now - t end
function task.spawn(f, ...) local t = thread(f) resume(t, ...) return t end
function task.defer(f, ...) local t = thread(f) later(0, t, ...) return t end
function task.delay(s, f, ...) local t = thread(f) later(s, t, ...) return t end
function task.cancel(t) dead[t] = true end

local function signal()
	local s = { list = {}, waiting = {} }
	function s:Connect(f)
		local c = { Connected = true, f = f }
		function c:Disconnect() c.Connected = false local i = table.find(s.list, c) if i then table.remove(s.list, i) end end
		table.insert(s.list, c)
		return c
	end
	function s:Once(f) local c c = s:Connect(function(...) c:Disconnect() f(...) end) return c end
	function s:Wait() table.insert(s.waiting, coroutine.running()) return coroutine.yield() end
	function s:Fire(...)
		for _, c in table.clone(s.list) do if c.Connected then task.spawn(c.f, ...) end end
		local w = s.waiting
		s.waiting = {}
		for _, t in w do resume(t, ...) end
	end
	return s
end
Sim.signal = signal
local heartbeat = signal()
function Sim.run(seconds)
	local stop = Sim.now + seconds
	while Sim.now < stop - 1e-6 do
		Sim.now += 1 / 30
		heartbeat:Fire(1 / 30)
		local due, rest = {}, {}
		for _, q in queue do table.insert(if q.at <= Sim.now + 1e-9 then due else rest, q) end
		queue = rest
		table.sort(due, function(a, b) return if a.at == b.at then a.n < b.n else a.at < b.at end)
		for _, q in due do resume(q.thread, table.unpack(q.args, 1, q.args.n)) end
	end
end

---------------------------------------------------------------- extra members on instances
local slots = {} -- values the file format does not know
local function store(i) -- each instance that has some carries its number (an Instance cannot be a table key here)
	local id = i:GetAttribute("SimId")
	if not id then
		id = #slots + 1
		slots[id] = {}
		i:SetAttribute("SimId", id)
	end
	return slots[id]
end
local function event(class, name)
	roblox.implementProperty(class, name, function(self)
		local v = store(self)
		v[name] = v[name] or signal()
		return v[name]
	end)
end
local function field(class, name, default)
	roblox.implementProperty(class, name, function(self)
		local v = store(self)[name]
		if v == nil then return if type(default) == "function" then default(self) else default end
		return v
	end, function(self, value) store(self)[name] = value end)
end
Sim.store_ = store
roblox.implementMethod("Instance", "WaitForChild", function(self, name)
	local got = self:FindFirstChild(name)
	if not got then error(("%s has no child called %s"):format(self:GetFullName(), name), 2) end
	return got
end)
roblox.implementMethod("Instance", "GetPropertyChangedSignal", function() return signal() end)
local function pivot(self)
	if self:IsA("BasePart") then return self.CFrame end
	if self.PrimaryPart then return self.PrimaryPart.CFrame end
	error("no PrimaryPart: " .. self:GetFullName())
end
roblox.implementMethod("PVInstance", "GetPivot", pivot)
roblox.implementMethod("PVInstance", "PivotTo", function(self, cf)
	assert(cf.X == cf.X and math.abs(cf.X) < 5000 and math.abs(cf.Y) < 5000, "moved somewhere impossible: " .. self:GetFullName())
	if self:IsA("BasePart") then self.CFrame = cf return end
	local by = cf * pivot(self):Inverse()
	for _, p in self:GetDescendants() do if p:IsA("BasePart") then p.CFrame = by * p.CFrame end end
end)
event("ProximityPrompt", "Triggered") event("RemoteEvent", "OnServerEvent") event("RemoteEvent", "OnClientEvent")
event("Players", "PlayerAdded") event("Players", "PlayerRemoving") event("Player", "CharacterAdded")
event("GuiButton", "Activated") event("GuiObject", "InputBegan") event("UserInputService", "InputBegan") event("UserInputService", "InputEnded") event("UserInputService", "JumpRequest")
field("Player", "Character") field("Players", "LocalPlayer") field("Player", "DisplayName", "Player")
roblox.implementProperty("Player", "UserId", function(self) return store(self).UserId or 1 end, function(self, v) store(self).UserId = v end)
roblox.implementProperty("RunService", "Heartbeat", function() return heartbeat end)
field("ProximityPromptService", "Enabled", true)
field("Humanoid", "PlatformStand", false)
field("ViewportFrame", "CurrentCamera") field("Workspace", "DistributedGameTime", 0)
roblox.implementMethod("Workspace", "GetServerTimeNow", function() return 1000 + Sim.now end)
local changed = {}
roblox.implementMethod("Instance", "GetAttributeChangedSignal", function(self, name)
	local s = signal()
	table.insert(changed, { i = self, name = name, s = s, was = self:GetAttribute(name) })
	return s
end)
heartbeat:Connect(function()
	for _, c in changed do
		local now = c.i:GetAttribute(c.name)
		if now ~= c.was then c.was = now c.s:Fire() end
	end
end)
event("Instance", "Destroying")
roblox.implementMethod("RemoteEvent", "FireClient", function(self, player, ...)
	table.insert(Sim.sent, { player = player, args = table.pack(...) })
	if Sim.client == player then self.OnClientEvent:Fire(...) end
	if Sim.listen then Sim.listen(player, ...) end
end)
roblox.implementMethod("RemoteEvent", "FireServer", function(self, ...) self.OnServerEvent:Fire(Sim.client, ...) end)
roblox.implementMethod("Players", "GetPlayers", function(self)
	local out = {}
	for _, p in self:GetChildren() do if p.ClassName == "Player" then table.insert(out, p) end end
	return out
end)
roblox.implementMethod("Players", "GetNameFromUserIdAsync", function(_, id) return "Someone" .. id end)
roblox.implementMethod("Sound", "Play", function() end)
roblox.implementMethod("StarterGui", "SetCoreGuiEnabled", function() end)
roblox.implementMethod("CollectionService", "GetTagged", function(self, tag)
	local out = {}
	for _, i in Sim.game:GetDescendants() do if i:HasTag(tag) then table.insert(out, i) end end
	return out
end)
roblox.implementMethod("TweenService", "Create", function(_, thing, info, goals)
	local t = { Completed = signal() }
	function t:Play() task.delay(info.time, function() for k, v in goals do if thing.Parent then thing[k] = v end end t.Completed:Fire() end) end
	return t
end)
roblox.implementMethod("Workspace", "Raycast", function(_, _, _, look) return Sim.tapped and { Instance = Sim.tapped, Position = Sim.tapped.CFrame.Position, look = look } end)
roblox.implementMethod("Camera", "ScreenPointToRay", function() return { Origin = V3.zero, Direction = V3.new(0, -1, 0) } end)
local SCREEN = roblox.Vector2.new(1180, 820) field("Camera", "CameraSubject") field("Workspace", "CurrentCamera")

local function dataStore(name)
	Sim.store[name] = Sim.store[name] or {}
	local s, d = Sim.store[name], {}
	local function up() if Sim.storeDown then error("the store is down") end task.wait(0.05) end
	function d:GetAsync(k) up() return s[k] end
	function d:SetAsync(k, v) up() s[k] = v end
	function d:UpdateAsync(k, f) up() s[k] = f(s[k]) return s[k] end
	function d:GetSortedAsync(_, n)
		up()
		local list = {}
		for k, v in s do table.insert(list, { key = k, value = v }) end
		table.sort(list, function(a, b) return a.value > b.value end)
		return { GetCurrentPage = function() return { table.unpack(list, 1, n) } end }
	end
	return d
end
roblox.implementMethod("DataStoreService", "GetDataStore", function(_, n) return dataStore(n) end)
roblox.implementMethod("DataStoreService", "GetOrderedDataStore", function(_, n) return dataStore("ordered:" .. n) end)

---------------------------------------------------------------- the world the scripts see
local Random = {}
function Random.new(seed)
	local s, r = (math.floor(seed or 12345 + Sim.now * 1000) % 2147483646) + 1, {}
	local function roll() s = (s * 16807) % 2147483647 return s / 2147483647 end
	function r:NextInteger(a, b) return a + math.floor(roll() * (b - a + 1)) end
	function r:NextNumber(a, b) return (a or 0) + roll() * ((b or 1) - (a or 0)) end
	return r
end
Sim.Random = Random
local loaded = {}
local env = {}
-- Lune cannot read a part's Position (the file format keeps only its CFrame), so here every `thing.Position` becomes __at(thing)
function env.__at(x) return if typeof(x) == "Instance" and x:IsA("BasePart") then x.CFrame.Position else x.Position end
-- nor a Humanoid's FloorMaterial: a pretend player stands on the ground unless its body says it is in the air
function env.__floor(human) return if human.Parent:GetAttribute("InAir") then roblox.Enum.Material.Air else roblox.Enum.Material.Grass end
local function readable(source)
	source = source:gsub("human%.FloorMaterial", "__floor(human)"):gsub("human%.MoveDirection", "Vector3.zero")
	local from = 1
	while true do
		local dot, last = source:find("%.Position%f[%W]", from)
		if not dot then return source end
		if source:find("^%s*=[^=]", last + 1) or source:find("^%s*,[^\n]-[^=~<>]=[^=]", last + 1) and source:sub(1, dot):match("\n%s*[%w_%.]+$") then -- being set, not read
			from = last + 1
			continue
		end
		local i, depth = dot - 1, 0
		while i > 0 do
			local c = source:sub(i, i)
			if c == ")" or c == "]" then depth += 1
			elseif c == "(" or c == "[" then if depth == 0 then break end depth -= 1
			elseif depth == 0 and not c:match("[%w_%.:]") then break end
			i -= 1
		end
		local changed = source:sub(1, i) .. "__at(" .. source:sub(i + 1, dot - 1) .. ")"
		from = #changed + 1
		source = changed .. source:sub(last + 1)
	end
end
local function run(scriptInstance)
	local mine = table.clone(env)
	mine.script = scriptInstance
	local f = luau.load(luau.compile(readable(scriptInstance.Source)), {
		debugName = scriptInstance:GetFullName(),
		environment = mine,
	})
	return f()
end
Sim.exec = run
local function requireModule(m)
	for _, l in loaded do if l.m == m then return l.v end end
	local v = run(m)
	table.insert(loaded, { m = m, v = v })
	return v
end
for k, v in { math = math, string = string, table = table, os = setmetatable({ clock = function() return Sim.now end }, { __index = os }), coroutine = coroutine, type = type, typeof = typeof, tostring = tostring, tonumber = tonumber, pairs = pairs, ipairs = ipairs, next = next, pcall = pcall, error = error, assert = assert, select = select, setmetatable = setmetatable, print = print, task = task, require = requireModule, Random = Random } do env[k] = v end
env.pcall = pcall
env.warn = function(...) table.insert(Sim.warnings, table.concat({ ... }, " ")) end
for _, k in { "Instance", "Vector3", "Vector2", "CFrame", "Color3", "UDim", "UDim2", "Enum", "ColorSequence", "ColorSequenceKeypoint", "NumberSequence", "NumberSequenceKeypoint", "NumberRange" } do env[k] = roblox[k] end
env.TweenInfo = { new = function(t) return { time = t or 1 } end }
env.RaycastParams = { new = function() return {} end }

function Sim.open(path)
	local game = roblox.deserializePlace(fs.readFile(path))
	Sim.game = game
	Sim.close = nil
	roblox.implementMethod("DataModel", "BindToClose", function(_, f) Sim.close = f end)
	env.game, env.workspace = game, game:GetService("Workspace")
	local cam = Instance.new("Camera")
	cam.ViewportSize = SCREEN
	cam.Parent = env.workspace
	env.workspace.CurrentCamera = cam
	return game
end
function Sim.body(player)
	local old = player.Character
	if old then old:Destroy() end
	local m = Instance.new("Model")
	m.Name = player.Name
	local root = Instance.new("Part")
	root.Name, root.Size, root.CFrame, root.Parent = "HumanoidRootPart", V3.new(2, 2, 1), CFrame.new(0, 5, 52), m
	m.PrimaryPart = root
	root.AssemblyMass, root.AssemblyLinearVelocity = 12, V3.zero
	Instance.new("Humanoid").Parent = m
	m.Parent = env.workspace
	player.Character = m
	player.CharacterAdded:Fire(m)
end
function Sim.join(name, id)
	local players = Sim.game:GetService("Players")
	local p = Instance.new("Player")
	p.Name = name
	p.UserId, p.DisplayName = id, name
	Instance.new("PlayerGui").Parent = p
	p.Parent = players
	Sim.body(p)
	players.PlayerAdded:Fire(p)
	return p
end
function Sim.quit(player)
	Sim.game:GetService("Players").PlayerRemoving:Fire(player)
	player.Parent = nil
end
Sim.env, Sim.task, Sim.require = env, task, requireModule
return Sim
