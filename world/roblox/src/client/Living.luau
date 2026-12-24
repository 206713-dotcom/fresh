-- The world moving gently: things that turn, bob, drift and blink. Only near the player, and only on their own screen.
local CollectionService = game:GetService("CollectionService")
local RunService = game:GetService("RunService")
local Living = {}
local FAR = 240

local function each(tag, f, far)
	local list = {}
	for _, thing in CollectionService:GetTagged(tag) do
		if thing:IsDescendantOf(workspace) then table.insert(list, { thing = thing, home = thing:GetPivot(), k = math.random() * 6 }) end
	end
	return function(t, eye)
		for _, x in list do
			if (x.home.Position - eye).Magnitude < (far or FAR) then f(x, t) end
		end
	end
end

function Living.start()
	local jobs = {
		each("Turn", function(x, t) x.thing:PivotTo(x.home * CFrame.Angles(0, math.rad(t * (x.thing:GetAttribute("Speed") or 16)), 0)) end),
		each("Bob", function(x, t) x.thing:PivotTo(x.home + Vector3.new(0, math.sin(t * 0.8 + x.k) * 1.3, 0)) end),
		each("Drift", function(x, t) x.thing:PivotTo(x.home * CFrame.new(math.sin(t * 0.05 + x.k) * 30, 0, 0)) end),
		-- foam sliding down a waterfall, and the whale that swims round the whole world
		each("Foam", function(x, t)
			local k = (t * 0.22 + (x.thing:GetAttribute("K") or 0)) % 1
			local drop = x.thing:GetAttribute("Drop") or 40
			x.thing.CFrame = x.home * CFrame.new(0, -k * k * drop, k * 5)
			x.thing.Transparency = 0.25 + k * 0.7
		end),
		each("Orbit", function(x, t)
			local a = t * 0.035
			x.thing:PivotTo(CFrame.Angles(0, a, 0) * (x.home - Vector3.new(0, x.home.Y, 0)) + Vector3.new(0, x.home.Y + math.sin(t * 0.3) * 7, 0))
		end, 2000),
		each("Blink", function(x, t) x.thing.Transparency = if (t + x.k) % 1.6 < 0.8 then 0 else 0.8 end),
	}
	local clock, wait = 0, 0
	RunService.Heartbeat:Connect(function(dt)
		clock += dt
		wait += dt
		if wait < 1 / 30 then return end
		wait = 0
		local eye = workspace.CurrentCamera.CFrame.Position
		for _, job in jobs do job(clock, eye) end
	end)
end

-- the nine lanterns on the plaza: lit once that game has a star, gold once its gold round is won
function Living.lanterns(stars, gold, World)
	local plaza = workspace.World.plaza
	for _, place in World.Places do
		local lantern = plaza:FindFirstChild("Lantern_" .. place.id, true)
		local lit = (stars[place.id] or 0) > 0
		local colour = if gold[place.id] then Color3.fromRGB(255, 205, 84) else place.colour
		for _, p in lantern:GetChildren() do
			if p.Name ~= "Glow" then continue end
			p.Material = if lit then Enum.Material.Neon else Enum.Material.SmoothPlastic
			p.Color = if lit then colour else colour:Lerp(Color3.fromRGB(40, 50, 52), 0.75)
		end
	end
end

-- the ring round the big cube fills as everyone wins stars
function Living.charge()
	local plaza = workspace.World.plaza
	local function draw()
		local full = math.floor((workspace:GetAttribute("Charge") or 0) * 12 + 0.01)
		for i = 1, 12 do
			for _, p in Living.ring[i] do
				p.Material = if i <= full then Enum.Material.Neon else Enum.Material.SmoothPlastic
				p.Color = if i <= full then Color3.fromRGB(255, 211, 107) else Color3.fromRGB(72, 92, 82)
			end
		end
	end
	Living.ring = {}
	for i = 1, 12 do Living.ring[i] = {} end
	for _, p in plaza:GetDescendants() do
		local i = tonumber(string.match(p.Name, "^Charge(%d+)$"))
		if i then table.insert(Living.ring[i], p) end
	end
	draw()
	workspace:GetAttributeChangedSignal("Charge"):Connect(draw)
end

-- the hidden cubes: they turn until you find them. ask(name) tells the server you are touching one.
function Living.cubes(World, root, ask)
	local list, asked = {}, 0
	for _, id in { "plaza", table.unpack(World.Order) } do
		for n = 1, World.CubesEach do
			local cube = workspace.World[id]:FindFirstChild("Cube" .. n, true)
			table.insert(list, { name = id .. n, cube = cube, at = cube:GetPivot().Position })
		end
	end
	task.spawn(function()
		while true do
			task.wait(0.15)
			local r = root()
			if not r or os.clock() - asked < 0.4 then continue end
			for _, x in list do
				if not x.got and (x.at - r.Position).Magnitude < 7 then
					asked = os.clock()
					ask(x.name)
				end
			end
		end
	end)
	return function(have)
		for _, x in list do
			if have[x.name] and not x.got then
				x.got = true
				for _, p in x.cube:GetDescendants() do
					if p:IsA("BasePart") then p.Transparency = 1 elseif p:IsA("PointLight") or p:IsA("ParticleEmitter") then p.Enabled = false end
				end
			end
		end
	end
end
return Living
