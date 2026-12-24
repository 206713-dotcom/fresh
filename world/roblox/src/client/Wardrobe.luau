-- Friends, trails and gliders, drawn on this screen for everyone nearby from what each player wears.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Looks = require(ReplicatedStorage:WaitForChild("Fresh"):WaitForChild("Looks"))
local Wardrobe = {}
local FAR = 220

local function colour(hex) return Color3.fromRGB(tonumber(string.sub(hex, 1, 2), 16), tonumber(string.sub(hex, 3, 4), 16), tonumber(string.sub(hex, 5, 6), 16)) end
Wardrobe.colour = colour

-- a look as a model, standing at the middle of the world
function Wardrobe.model(id, anchored)
	local m = Instance.new("Model")
	m.Name = "Look_" .. id
	local middle = Instance.new("Part")
	middle.Name, middle.Size, middle.Transparency, middle.CFrame = "Middle", Vector3.new(0.2, 0.2, 0.2), 1, CFrame.new()
	middle.Parent = m
	m.PrimaryPart = middle
	for _, b in Looks.ById[id].bits do
		local p = Instance.new(if b[1] == "Wedge" then "WedgePart" else "Part")
		if b[1] == "Ball" then p.Shape = Enum.PartType.Ball elseif b[1] == "Cylinder" then p.Shape = Enum.PartType.Cylinder end
		p.Size = Vector3.new(b[5], b[6], b[7])
		p.CFrame = CFrame.new(b[2], b[3], b[4]) * CFrame.Angles(math.rad(b[10] or 0), math.rad(b[11] or 0), math.rad(b[12] or 0))
		p.Color, p.Material = colour(b[8]), if b[9] then Enum.Material.Neon else Enum.Material.SmoothPlastic
		p.Parent = m
	end
	for _, p in m:GetChildren() do
		p.Anchored, p.CanCollide, p.CanTouch, p.CanQuery, p.Massless, p.CastShadow = anchored, false, false, false, true, false
		if not anchored and p ~= middle then
			local w = Instance.new("WeldConstraint")
			w.Part0, w.Part1, w.Parent = middle, p, p
		end
	end
	return m
end

local worn = {} -- [player] = { pet, petId, trail, trailId, glider, root, at }
local function drop(x, key)
	if x[key] then x[key]:Destroy() end
	x[key] = nil
end
local function trail(id, root)
	local folder = Instance.new("Folder")
	folder.Name = "FreshTrail"
	local a, b = Instance.new("Attachment"), Instance.new("Attachment")
	a.Position, b.Position = Vector3.new(0, 1.1, 0.4), Vector3.new(0, -1.1, 0.4)
	a.Parent, b.Parent = root, root
	local t, keys = Instance.new("Trail"), {}
	local list = Looks.ById[id].colours
	for i, c in list do keys[i] = ColorSequenceKeypoint.new((i - 1) / (#list - 1), colour(c)) end
	t.Color = ColorSequence.new(keys)
	t.Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 0.15), NumberSequenceKeypoint.new(1, 1) })
	t.WidthScale = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(1, 0.2) })
	t.Lifetime, t.LightEmission, t.LightInfluence, t.FaceCamera, t.MinLength = 0.7, 0.5, 0.2, true, 0.1
	t.Attachment0, t.Attachment1 = a, b
	t.Parent = folder
	folder.Parent = root
	folder.Destroying:Connect(function() a:Destroy() b:Destroy() end)
	return folder
end

local function look(player, eye, t, dt)
	local x = worn[player]
	if not x then
		x = {}
		worn[player] = x
	end
	local root = player.Character and player.Character:FindFirstChild("HumanoidRootPart")
	if x.root ~= root then
		drop(x, "pet") drop(x, "trail") drop(x, "glider")
		x.root, x.petId, x.trailId, x.at = root, nil, nil, nil
	end
	if not root then return end
	local near = (root.Position - eye).Magnitude < FAR
	-- the friend
	local pet = player:GetAttribute("pet") or ""
	if not near then pet = "" end
	if x.petId ~= pet then
		drop(x, "pet")
		x.petId, x.at = pet, nil
		if Looks.ById[pet] then
			x.pet = Wardrobe.model(pet, true)
			x.pet.Parent = workspace
		end
	end
	if x.pet then
		local home = root.CFrame * CFrame.new(3.2, 1.8 + math.sin(t * 2.4) * 0.35, 2.4)
		x.at = if x.at and (x.at.Position - home.Position).Magnitude < 40 then x.at:Lerp(home, math.min(1, dt * 6)) else home
		x.pet:PivotTo(x.at * CFrame.Angles(math.sin(t * 2.4 + 1) * 0.08, 0, math.sin(t * 1.7) * 0.1))
	end
	-- the trail
	local tr = player:GetAttribute("trail") or ""
	if x.trailId ~= tr then
		drop(x, "trail")
		x.trailId = tr
		if Looks.ById[tr] then x.trail = trail(tr, root) end
	end
	-- the glider, only while it is open
	local wings = player:GetAttribute("Gliding") and near
	if wings and not x.glider then
		local id = player:GetAttribute("glider") or "leaf"
		local g = Wardrobe.model(if Looks.ById[id] then id else "leaf", false)
		g:PivotTo(root.CFrame * CFrame.new(0, 3.4, 0.2))
		local w = Instance.new("WeldConstraint")
		w.Part0, w.Part1, w.Parent = root, g.PrimaryPart, g.PrimaryPart
		g.Parent = workspace
		x.glider = g
	elseif not wings and x.glider then
		drop(x, "glider")
	end
end

function Wardrobe.start()
	local t = 0
	RunService.Heartbeat:Connect(function(dt)
		t += dt
		local eye = workspace.CurrentCamera.CFrame.Position
		for _, player in Players:GetPlayers() do look(player, eye, t, dt) end
	end)
	Players.PlayerRemoving:Connect(function(player)
		local x = worn[player]
		if not x then return end
		drop(x, "pet") drop(x, "trail") drop(x, "glider")
		worn[player] = nil
	end)
end
return Wardrobe
