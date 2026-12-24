-- Builds FreshWorld.rbxl, ready to open in Roblox Studio, from the islands here and the scripts in src/.
--   lune run build <folder>   writes FreshWorld.rbxl and world.json (the same parts, for the web preview) into that folder
local fs = require("@lune/fs")
local serde = require("@lune/serde")
local process = require("@lune/process")
local roblox = require("@lune/roblox")
local luau = require("@lune/luau")
local Instance, V3, CFrame, Color3, Enum, UDim2 = roblox.Instance, roblox.Vector3, roblox.CFrame, roblox.Color3, roblox.Enum, roblox.UDim2
local K = require("./kit")

local env = setmetatable({ Color3 = Color3 }, { __index = getfenv and getfenv() or _G })
local World = luau.load(luau.compile(fs.readFile("src/shared/World.luau")), { environment = env, debugName = "World" })()

local game = Instance.new("DataModel")
local function service(name) return game:GetService(name) end
local workspace = service("Workspace")
workspace.Gravity = 196.2
workspace.StreamingEnabled = false
workspace.FallenPartsDestroyHeight = -900

local world = Instance.new("Model")
world.Name, world.Parent = "World", workspace
local function folder(name, parent)
	local m = Instance.new("Model")
	m.Name, m.Parent = name, parent
	return m
end

---------------------------------------------------------------- the plaza and the islands
require("./isles/plaza")(K.at(folder("plaza", world)), World)
for _, place in World.Places do
	local a = math.rad(place.angle)
	-- its +z looks back at the plaza
	local at = CFrame.new(-math.sin(a) * World.Ring, place.height, -math.cos(a) * World.Ring) * CFrame.Angles(0, a, 0)
	local m = folder(place.id, world)
	local b = K.at(m, at)
	require("./isles/" .. place.id)(b, place, World.IsleRadius)
	b:gate(place, World.IsleRadius)
	b:playPad(place, 0, World.IsleRadius - 21 + (place.id == "chess" and 2 or place.id == "krillion" and 2.5 or 0))
	b:mark("Arrive", 0, 2, World.IsleRadius - 11)
	-- the bridge from the plaza: planks, posts, rope and lanterns
	local bridge = folder("Bridge", m)
	local p0, p1 = V3.new(-math.sin(a) * (World.PlazaRadius - 5), 0.05, -math.cos(a) * (World.PlazaRadius - 5)), (at * CFrame.new(0, 0.05, World.IsleRadius - 3)).Position
	local span, n = p1 - p0, 24
	local flat = CFrame.lookAt(p0, p1)
	local bb = K.at(bridge, CFrame.new())
	local function on(t, side, up) return p0 + span * t + V3.new(0, -math.sin(t * math.pi) * 2.4 + up, 0) + flat.RightVector * side end
	K.seed(300 + place.angle)
	for i = 0, n - 1 do
		local s, e = on(i / n, 0, -0.4), on((i + 1) / n, 0, -0.4)
		local plank = bb:box(0, 0, 0, 10, 0.8, (e - s).Magnitude + 0.05, K.vary(i % 2 == 0 and "9b7452" or "8a6547", 0.06), { solid = true })
		plank.CFrame = CFrame.lookAt((s + e) / 2, e)
	end
	for side = -1, 1, 2 do
		for i = 0, n, 3 do
			local q = on(i / n, side * 4.8, 0)
			bb:box(q.X, q.Y - 1, q.Z, 0.7, 4.6, 0.7, "5a4336", { solid = true })
			if i % 6 == 3 then
				local bulb = bb:box(q.X, q.Y + 3.6, q.Z, 1.1, 1.3, 1.1, "ffdf9e", { m = "Neon", shadow = false })
				if side == 1 and i % 12 == 3 then K.light(bulb, "ffcf86", 28, 1) end
			end
			if i < n then bb:bar(on(i / n, side * 4.8, 3), on((i + 3) / n, side * 4.8, 3), 0.3, "d9c490", { shadow = false }) end
		end
		-- an unseen rail, so nobody walks off by accident
		local rail = bb:bar(on(0, side * 5, 5) , on(1, side * 5, 5), 0.4, "ffffff", { t = 1, solid = true })
		rail.Size = V3.new(0.4, 16, rail.Size.Z)
	end
end

---------------------------------------------------------------- a sea of low-poly cloud far below, and a few drifting past
local sky = K.at(folder("Sky", world))
K.seed(77)
for i = 1, 60 do
	local a, r = i * 2.39996, 60 + 90 * math.sqrt(i) -- spread evenly
	local x, z, y, s = math.cos(a) * r, math.sin(a) * r, -205 - K.rand(0, 24), K.rand(0.9, 1.7)
	local c = Color3.fromRGB(246, 200, 164):Lerp(Color3.fromRGB(176, 144, 156), K.rand(0, 0.8))
	sky:ball(x, y, z, 46 * s, c, { shadow = false })
	for k = 1, 3 do
		local t = a + k * 2.1
		sky:ball(x + math.cos(t) * 44 * s, y - 8, z + math.sin(t) * 44 * s, K.rand(26, 38) * s, K.shade(c, K.rand(-0.06, 0.14)), { shadow = false })
	end
end
for i = 1, 11 do
	local a, r = i * 0.62, K.rand(150, 460)
	local g = sky:sub(math.cos(a) * r, K.rand(62, 130), math.sin(a) * r, K.rand(0, 180)):group("Cloud", { "Drift" })
	local s = K.rand(0.8, 1.5)
	g.p.PrimaryPart = g:ball(0, 0, 0, 7 * s, "fbe3ca", { shadow = false })
	for _, o in { { 8, -1.4, 1, 5.4 }, { -8, -1, -1, 5.8 }, { 14.5, -2.6, 0, 3.6 }, { -14.6, -2.4, 1, 3.9 }, { 2, -2, 4.6, 5 } } do g:ball(o[1] * s, o[2] * s, o[3] * s, o[4] * s, K.shade("f6d3b4", K.rand(0, 0.3)), { shadow = false }) end
end

-- anything that moves needs a part to move by
for _, m in world:GetDescendants() do
	if m:IsA("Model") and not m.PrimaryPart then m.PrimaryPart = m:FindFirstChildWhichIsA("BasePart") end
end

---------------------------------------------------------------- the light: just after sunset
local L = service("Lighting")
L.ClockTime, L.GeographicLatitude = 17.72, 12
L.Brightness, L.ExposureCompensation = 2.4, 0.15
L.Ambient, L.OutdoorAmbient = Color3.fromRGB(74, 78, 98), Color3.fromRGB(126, 120, 142)
L.ColorShift_Top, L.ColorShift_Bottom = Color3.fromRGB(255, 196, 140), Color3.fromRGB(60, 80, 90)
L.EnvironmentDiffuseScale, L.EnvironmentSpecularScale, L.GlobalShadows, L.ShadowSoftness = 0.6, 0.6, true, 0.3
L.LightingStyle = Enum.LightingStyle.Realistic
L.PrioritizeLightingQuality = true
local function fx(class, props)
	local i = Instance.new(class)
	for k, v in props do i[k] = v end
	i.Parent = L
end
fx("Atmosphere", { Density = 0.28, Offset = 0.2, Color = Color3.fromRGB(246, 187, 131), Decay = Color3.fromRGB(70, 84, 110), Glare = 0.3, Haze = 1.9 })
fx("Sky", { StarCount = 4000, SunAngularSize = 14, MoonAngularSize = 9, CelestialBodiesShown = true })
fx("BloomEffect", { Intensity = 0.55, Size = 28, Threshold = 1.3 })
fx("ColorCorrectionEffect", { Saturation = 0.12, Contrast = 0.06, TintColor = Color3.fromRGB(255, 247, 236) })
fx("SunRaysEffect", { Intensity = 0.06, Spread = 0.7 })

---------------------------------------------------------------- the scripts
local function script(class, name, path, parent)
	local s = Instance.new(class)
	s.Name, s.Source, s.Parent = name, fs.readFile(path), parent
	return s
end
local function holder(name, parent)
	local f = Instance.new("Folder")
	f.Name, f.Parent = name, parent
	return f
end
if fs.isFile("src/server/Main.luau") then
	local shared = holder("Fresh", service("ReplicatedStorage"))
	for _, n in fs.readDir("src/shared") do script("ModuleScript", (n:gsub("%.luau$", "")), "src/shared/" .. n, shared) end
	for _, r in { "Do", "Tell" } do local e = Instance.new("RemoteEvent") e.Name, e.Parent = r, shared end
	local server = script("Script", "FreshWorld", "src/server/Main.luau", service("ServerScriptService"))
	for _, n in fs.readDir("src/server") do if n:match("%.luau$") and n ~= "Main.luau" then script("ModuleScript", (n:gsub("%.luau$", "")), "src/server/" .. n, server) end end
	local games = holder("Games", server)
	for _, n in fs.readDir("src/server/games") do script("ModuleScript", (n:gsub("%.luau$", "")), "src/server/games/" .. n, games) end
	local sp = Instance.new("StarterPlayerScripts") sp.Parent = service("StarterPlayer")
	local client = script("LocalScript", "FreshWorld", "src/client/Main.luau", sp)
	for _, n in fs.readDir("src/client") do if n:match("%.luau$") and n ~= "Main.luau" then script("ModuleScript", (n:gsub("%.luau$", "")), "src/client/" .. n, client) end end
	games = holder("Games", client)
	for _, n in fs.readDir("src/client/games") do script("ModuleScript", (n:gsub("%.luau$", "")), "src/client/games/" .. n, games) end
end
service("StarterGui").ScreenOrientation = Enum.ScreenOrientation.LandscapeSensor -- phones play sideways
local SP = service("StarterPlayer")
SP.CharacterWalkSpeed, SP.CameraMaxZoomDistance = World.WalkSpeed, 60
service("Players").RespawnTime = 1.5

---------------------------------------------------------------- write it, and list the parts for the web preview
local out = process.args[1] or "out"
if not fs.isDir(out) then fs.writeDir(out) end
fs.writeFile(out .. "/FreshWorld.rbxl", roblox.serializePlace(game))
local parts, count, by = {}, 0, {}
local function r3(n) return math.floor(n * 1000 + 0.5) / 1000 end
local function hex(c) return ("%02x%02x%02x"):format(math.round(c.R * 255), math.round(c.G * 255), math.round(c.B * 255)) end
for _, m in world:GetChildren() do
	for _, p in m:GetDescendants() do
		if not p:IsA("BasePart") then continue end
		count += 1
		by[m.Name] = (by[m.Name] or 0) + 1
		if p.Transparency >= 1 then continue end
		local c = { p.CFrame:GetComponents() }
		for i, v in c do c[i] = r3(v) end
		local shape = p.ClassName == "WedgePart" and 1 or p.ClassName == "Part" and (p.Shape == Enum.PartType.Ball and 2 or p.Shape == Enum.PartType.Cylinder and 3) or 0
		local row = { shape, { r3(p.Size.X), r3(p.Size.Y), r3(p.Size.Z) }, c, hex(p.Color), p.Material == Enum.Material.Neon and 1 or p.Material == Enum.Material.Glass and 2 or 0, r3(p.Transparency), p.CastShadow and 1 or 0 }
		local spin = p.Parent
		row[8] = m.Name
		row[9] = spin and spin:HasTag("Turn") and spin:GetFullName() or 0
		for _, g in p:GetChildren() do
			if not g:IsA("SurfaceGui") then continue end
			local w = {}
			for _, t in g:GetChildren() do
				if t:IsA("TextLabel") and t.Text ~= "" then
					local cap = t:FindFirstChildOfClass("UITextSizeConstraint")
					table.insert(w, { t.Text, r3(t.Position.X.Scale), r3(t.Position.Y.Scale), r3(t.Size.X.Scale), r3(t.Size.Y.Scale), hex(t.TextColor3), t.FontFace.Family:match("([%w]+)%.json"), t.TextXAlignment.Name, cap and r3(cap.MaxTextSize / g.PixelsPerStud) or 0 })
				end
			end
			row[10] = row[10] or {}
			table.insert(row[10], { g.Face.Name, w })
		end
		table.insert(parts, row)
	end
end
fs.writeFile(out .. "/world.json", serde.encode("json", parts))
print("parts", count)
for k, v in by do print("  " .. k, v) end

-- the names and rules, so the web page always says what the game says
local list = {}
for _, p in World.Places do table.insert(list, { id = p.id, name = p.name, about = p.about, game = p.game, how = p.how, colour = "#" .. hex(p.colour), angle = p.angle, height = p.height }) end
fs.writeFile(out .. "/places.js", "// Written by roblox/build.luau from roblox/src/shared/World.luau: change the words there.\nexport const PLACES = " .. serde.encode("json", list, true) .. ";\n")
