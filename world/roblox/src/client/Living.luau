-- The world moving gently: things that turn, bob, drift and blink. Only near the player, and only on their own screen.
local CollectionService = game:GetService("CollectionService")
local RunService = game:GetService("RunService")
local Living = {}
local FAR = 330

local function each(tag, f)
	local list = {}
	for _, thing in CollectionService:GetTagged(tag) do
		if thing:IsDescendantOf(workspace) then table.insert(list, { thing = thing, home = thing:GetPivot(), k = math.random() * 6 }) end
	end
	return function(t, eye)
		for _, x in list do
			if (x.home.Position - eye).Magnitude < FAR then f(x, t) end
		end
	end
end

function Living.start()
	local jobs = {
		each("Turn", function(x, t) x.thing:PivotTo(x.home * CFrame.Angles(0, math.rad(t * (x.thing:GetAttribute("Speed") or 16)), 0)) end),
		each("Bob", function(x, t) x.thing:PivotTo(x.home + Vector3.new(0, math.sin(t * 0.8 + x.k) * 1.3, 0)) end),
		each("Drift", function(x, t) x.thing:PivotTo(x.home * CFrame.new(math.sin(t * 0.05 + x.k) * 30, 0, 0)) end),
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

-- the nine lanterns on the plaza: lit once that game has a star
function Living.lanterns(stars, World)
	local plaza = workspace.World.plaza
	for _, place in World.Places do
		local lantern = plaza:FindFirstChild("Lantern_" .. place.id, true)
		local lit = (stars[place.id] or 0) > 0
		for _, p in lantern:GetChildren() do
			if p.Name ~= "Glow" then continue end
			p.Material = if lit then Enum.Material.Neon else Enum.Material.SmoothPlastic
			p.Color = if lit then place.colour else place.colour:Lerp(Color3.fromRGB(40, 50, 52), 0.75)
		end
	end
end
return Living
