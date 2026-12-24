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

-- where each island's extras go (x, z on the island), clear of its game
local DRESS = {
	space = { falls = {}, bushes = {}, cubes = { { 33, 11.5, -20 }, { -48, 1.8, -24 } }, air = "f6d9b8" },
	planets = { falls = { 128 }, water = "a9b6f5", bushes = {}, cubes = { { 0, 33.5, -6 }, { -50, 1.8, 12 } }, air = "d6ccff", rate = 22 },
	krillion = { falls = { 140 }, bushes = { { -50, -6 }, { 50, 8 } }, leaf = "6fa35c", cubes = { { 0, 57, -50 }, { -47, 1.8, -26 } }, air = "b8fff6", rise = 0.8 },
	lab = { falls = { 215 }, bushes = { { 50, 20 }, { -50, 22 }, { 24, 46 } }, leaf = "8fc08a", cubes = { { -7, 57, -24 }, { -47, 1.8, -34 } }, air = "c8ffe0", rise = 0.6 },
	books = { falls = { 180 }, bushes = { { 30, 46 }, { -30, 46 }, { 56, 0 } }, leaf = "8fae62", cubes = { { 0, 69, -8 }, { -54, 1.8, 6 } }, air = "ffe3b8" },
	code = { falls = { 105 }, water = "8fc8ff", bushes = {}, cubes = { { 27, 50, -37 }, { -46, 1.8, -34 } }, air = "9fe8ff", rise = 1 },
	chess = { r = 62, leaf = "86a866", falls = { 90 }, bushes = { { -52, 20 }, { 50, 26 }, { -30, 50 } }, cubes = { { 1, 48, -52 }, { 53, 1.8, -28 } }, air = "ffeec4" },
	primes = { r = 54, falls = { 255 }, bushes = { { 40, 22 }, { -42, 16 }, { 22, 42 } }, leaf = "6fa08a", cubes = { { 0, 24.5, -32.5 }, { -46, 1.8, -10 } }, air = "ffe9a8" },
	jam = { falls = { 235 }, bushes = { { 50, 26 }, { -44, 30 }, { 24, 48 } }, leaf = "86b57c", cubes = { { 0, 45, -41 }, { -34, 1.8, -48 } }, air = "ffb8d0", rate = 24 },
}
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
	-- what every island has: water over the edge, glowing roots, bushes, a way home, two hidden cubes and one in the wind
	local d, R = DRESS[place.id], World.IsleRadius
	K.seed(500 + place.angle)
	for _, w in d.falls do b:waterfall(w, d.r or R, 8, 46, d.water) end
	b:roots(R, R * 0.95, place.colour, 7)
	if d.leaf then b:rim(place.id == "primes" and R - 6 or d.r or R, d.leaf, 54, d.flowers or { "f6bb83", "ee8f6b", "fffdf5", "c3b2ee" }) end
	for _, q in d.bushes do b:bush(q[1], 0, q[2], K.rand(1, 1.6), d.leaf) end
	b:launcher(16, 0, R - 20, "plaza", "e4eeb2")
	for i, q in d.cubes do b:cube(i, q[1], q[2], q[3]) end
	K.specks(b:box(0, 2, -4, R * 1.5, 22, R * 1.5, "ffffff", { t = 1, n = "Air" }), d.air or place.colour, { rate = d.rate or 14, life = 7, size = d.speck or 0.45, rise = d.rise or 0.15 })
	local wa, wr = math.rad(place.angle + 20), 172
	local wind = K.at(m, CFrame.new(-math.sin(wa) * wr, 0, -math.cos(wa) * wr))
	wind:cube(3, 0, 80, 0)
	local w = wind:cyl(0, -65, 0, 13, 170, "dff5ee", { t = 1, n = "Wind", tag = "Wind" })
	w.CanQuery = false
	K.specks(wind:box(0, -62, 0, 20, 1, 20, "ffffff", { t = 1 }), "f0fbf4", { rate = 16, life = 4.4, size = 1.1, speed = 40, slow = 30, spread = 2, see = 0.35, grow = 0.6 })
	for i = 0, 3 do
		local ring = wind:sub(0, -36 + i * 34, 0):group("WindRing")
		ring.p.PrimaryPart = ring:box(0, 0, 0, 0.2, 0.2, 0.2, "ffffff", { t = 1 })
		for k = 0, 8 do ring:sub(0, 0, 0, k * 40):box(0, 0, 12.4, 4.4, 0.25, 0.5, "f0fbf4", { m = "Neon", t = 0.45, shadow = false }) end
	end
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
for i = 1, 74 do
	local a, r = i * 2.39996, 50 + 88 * math.sqrt(i) -- spread evenly
	local x, z, y, s = math.cos(a) * r, math.sin(a) * r, -200 - K.rand(0, 22), K.rand(0.9, 1.6)
	local c = Color3.fromRGB(255, 214, 196):Lerp(Color3.fromRGB(176, 158, 206), K.rand(0, 0.75))
	sky:blob(x, y, z, 150 * s, 46 * s, 120 * s, c, { shadow = false, ry = K.rand(0, 180) })
	for k = 1, if i > 34 then 2 else 3 do
		local t = a + k * 2.1 + K.rand(-0.4, 0.4)
		sky:blob(x + math.cos(t) * 46 * s, y + K.rand(4, 17), z + math.sin(t) * 42 * s, K.rand(52, 84) * s, K.rand(26, 44) * s, K.rand(50, 74) * s, K.shade(c, K.rand(0, 0.25)), { shadow = false, ry = K.rand(0, 180) })
	end
end
for i = 1, 14 do
	local a, r = i * 0.62, K.rand(360, 640)
	local g = sky:sub(math.cos(a) * r, K.rand(70, 150), math.sin(a) * r, K.rand(0, 180)):group("Cloud", { "Drift" })
	local s = K.rand(0.8, 1.7)
	g.p.PrimaryPart = g:blob(0, 0, 0, 30 * s, 8 * s, 14 * s, "fff0e0", { shadow = false })
	for _, o in { { 6, 3, 1, 14, 10, 11 }, { -5, 2.4, -1, 15, 9, 11 }, { 13, 0.4, 0, 14, 6, 9 }, { -13, 0.2, 1, 15, 6, 9 }, { 0.5, 4.4, 0, 11, 9, 9 } } do g:blob(o[1] * s, o[2] * s, o[3] * s, o[4] * s, o[5] * s, o[6] * s, K.shade("fbe3cf", K.rand(0, 0.4)), { shadow = false }) end
end
-- the sky whale, who swims round the world all day
do
	local w = sky:sub(148, 64, 0):group("Whale", { "Orbit" })
	local back, belly = "5f8fc4", "e6f0f6"
	w.p.PrimaryPart = w:blob(0, 0, 0, 20, 17, 44, back)
	w:blob(0, -2.6, -3, 18.4, 14, 38, belly) w:blob(0, 1.2, 16, 13, 11, 30, back) w:blob(0, 2.6, 29, 7, 6, 20, back)
	for i = -3, 3 do w:blob(i * 2.1, -9.2 + math.abs(i) * 0.5, -8, 0.7, 1.2, 20, "b9cfdf", { shadow = false }) end
	for s = -1, 1, 2 do
		w:tri(V3.new(s * 1, 3, 35), V3.new(s * 13, 5, 44), V3.new(s * 2, 3.4, 42), 1.1, back)
		w:tri(V3.new(s * 1, 3, 35), V3.new(s * 13, 5, 44), V3.new(s * 9, 4, 36), 1.1, "527fb4")
		w:tri(V3.new(s * 8, -4, -8), V3.new(s * 24, -9, 4), V3.new(s * 8.4, -4.4, 1), 1.2, back)
		w:ball(s * 8.4, -0.4, -13.4, 1.3, "fffdf5") w:ball(s * 8.9, -0.4, -13.9, 0.85, "12302a")
		w:blob(s * 6.4, -4.4, -15.4, 3.4, 2, 2, "f0a8b8", { shadow = false })
	end
	w:tri(V3.new(0, 7, 8), V3.new(0, 11.4, 15), V3.new(0, 5.6, 17), 1, back)
	for _, q in { { -3, 7.7, -8, 1.6 }, { 2.4, 8, -2, 2.2 }, { -1.6, 8.1, 5, 1.8 }, { 4.6, 6.8, 6, 1.5 } } do w:blob(q[1], q[2], q[3], q[4], 0.7, q[4], "a9cdea", { m = "Neon", shadow = false }) end
	K.specks(w:box(0, 9, -9, 1, 1, 1, "ffffff", { t = 1 }), "dff5ff", { rate = 10, life = 2, size = 1, speed = 16, slow = 10, spread = 14, rise = -9 })
end
-- balloons a long way off
for i, q in { { 40, 430, 96, "ee8f6b", "f6efd8" }, { 170, 400, 120, "7fb6e8", "fffdf5" }, { 265, 450, 84, "a896e8", "f6bb83" } } do
	local a = math.rad(q[1])
	local g = sky:sub(math.cos(a) * q[2], q[3], math.sin(a) * q[2]):group("Balloon", { "Bob" })
	g:gem(0, 0, 0, 17, 10, q[4], { rings = 6, bands = { q[4], q[5], q[4], q[5], q[4], q[4] }, vary = 0.03 })
	g:box(0, -26, 0, 6, 5, 6, "9b7452")
	for _, e in { { -2.6, -2.6 }, { 2.6, -2.6 }, { -2.6, 2.6 }, { 2.6, 2.6 } } do g:bar(V3.new(e[1], -21, e[2]), V3.new(e[1] * 2, -15, e[2] * 2), 0.3, "5a4336") end
	g:ball(0, -19, 0, 1.2, "ffb347", { m = "Neon" })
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
fx("SunRaysEffect", { Intensity = 0.09, Spread = 0.8 })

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
local GRAIN = { Grass = 3, LeafyGrass = 3, Sand = 3, Slate = 4, Limestone = 4, Concrete = 4, Rock = 4, Wood = 5, WoodPlanks = 5 }
local function r3(n) return math.floor(n * 1000 + 0.5) / 1000 end
local function hex(c) return ("%02x%02x%02x"):format(math.round(c.R * 255), math.round(c.G * 255), math.round(c.B * 255)) end
for _, m in world:GetChildren() do
	for _, p in m:GetDescendants() do
		if not p:IsA("BasePart") then continue end
		count += 1
		by[m.Name] = (by[m.Name] or 0) + 1
		if p.Transparency >= 1 or p.Parent.Name:match("^Cube%d$") then continue end -- the hidden cubes stay a secret
		local c = { p.CFrame:GetComponents() }
		for i, v in c do c[i] = r3(v) end
		local shape = p.ClassName == "WedgePart" and 1 or p:FindFirstChildOfClass("SpecialMesh") and 2 or p.ClassName == "Part" and (p.Shape == Enum.PartType.Ball and 2 or p.Shape == Enum.PartType.Cylinder and 3) or 0
		local row = { shape, { r3(p.Size.X), r3(p.Size.Y), r3(p.Size.Z) }, c, hex(p.Color), p.Material == Enum.Material.Neon and 1 or p.Material == Enum.Material.Glass and 2 or GRAIN[p.Material.Name] or 0, r3(p.Transparency), p.CastShadow and 1 or 0 }
		local spin = p.Parent
		row[8] = m.Name
		-- what turns on the web page too
		row[9] = spin and (spin:HasTag("Orbit") and "Orbit" or spin:HasTag("Turn") and spin:GetFullName()) or 0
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
