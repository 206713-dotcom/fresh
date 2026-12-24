-- The plaza in the middle: the Fresh cube, nine lanterns (one for each game), the boards and the way to every island.
local roblox = require("@lune/roblox")
local V3, CFrame, Instance = roblox.Vector3, roblox.CFrame, roblox.Instance
local K = require("../kit")

return function(b, World)
	local R = World.PlazaRadius
	K.seed(11)
	b:island(R, { grass = "6f9660", n = 18, depth = 62, loose = 7 })
	-- paving: a round floor, and a path out to every island
	b:cyl(0, 0, 0, 40, 0.3, "c9c0a4", { solid = true })
	b:cyl(0, 0.05, 0, 37.5, 0.35, "e2d8ba", { solid = true })
	b:cyl(0, 0.1, 0, 25, 0.4, "d3c8a8", { solid = true })
	for i = 0, 35 do
		local a = i / 36 * math.pi * 2
		b:box(math.sin(a) * 31.5, 0.12, math.cos(a) * 31.5, 3.6, 0.36, 9, K.vary("d8cdb0", 0.05), { ry = math.deg(a), solid = true, shadow = false })
	end
	for _, place in World.Places do
		local s = b:sub(0, 0, 0, place.angle)
		for k = 0, 8 do
			s:box(K.rand(-0.3, 0.3), -0.02, -41 - k * 4.2, 10 + K.rand(-0.6, 0.6), 0.3, 3.9, K.vary("cfc4a6", 0.05), { solid = true, ry = K.rand(-2, 2), shadow = false })
		end
		-- its lantern: dark until its game has been finished once (the player's own screen lights it)
		local l = s:group("Lantern_" .. place.id)
		l:cyl(0, 0.4, -27, 2.6, 1, "2b3f39", { solid = true })
		l:cyl(0, 1.4, -27, 1.7, 3.4, "3a5149", { solid = true })
		l:cyl(0, 4.8, -27, 2.2, 0.5, "2b3f39", { solid = true })
		l:gem(0, 7.6, -27, 1.9, 6, place.colour, { n = "Glow", rings = 3, flat = true, shadow = false })
		local plate = l:box(0, 1.9, -25.1, 5.6, 2.2, 0.4, K.shade(place.colour, -0.6))
		K.words(plate, "Back", { { place.name, 0.12, 0.88, "fffdf5" } })
		-- signpost to the island, at the edge
		s:box(8.4, 0, -R + 9, 0.7, 7.4, 0.7, "5a4336", { solid = true })
		local sign = s:box(8.4, 5.4, -R + 9.2, 11, 3.4, 0.6, place.colour, { ry = -12 })
		K.words(sign, "Back", { { place.name, 0.08, 0.56, "13241f" }, { place.game, 0.58, 0.92, "13241f", font = "bold" } })
	end
	-- the fountain
	b:cone(0, 0.4, 0, 13, 14, 2.6, 12, "8fa79a", { th = 1.4, solid = true, vary = 0.04 })
	b:cyl(0, 0.5, 0, 12.6, 1.9, "58b7bd", { m = "Glass", t = 0.25, n = "Water" })
	b:cyl(0, 0.4, 0, 12.6, 0.5, "1f6f78")
	b:cone(0, 0.4, 0, 5, 3, 6.6, 8, "9db5a7", { th = 1 })
	b:cyl(0, 7, 0, 4.6, 0.8, "b4c8ba")
	-- the Fresh cube, turning above it. The three shapes are the ones in fresh.svg.
	local cube = b:sub(0, 23, 0, 0):group("FreshCube", { "Turn" })
	local pivot = cube:box(0, -0.5, 0, 1, 1, 1, "203e32", { n = "Middle" })
	cube.p.PrimaryPart = pivot
	cube:box(0, -9, 0, 18, 18, 18, "203e32", { n = "Body" })
	for _, e in { { 9, 9 }, { -9, 9 }, { 9, -9 }, { -9, -9 } } do
		cube:box(e[1], -9.2, e[2], 0.7, 18.4, 0.7, "486e57")
		cube:bar(V3.new(e[1], e[2], -9.2), V3.new(e[1], e[2], 9.2), 0.7, "486e57")
		cube:bar(V3.new(-9.2, e[1], e[2]), V3.new(9.2, e[1], e[2]), 0.7, "486e57")
	end
	local function shape(face, points, colour)
		-- a flat shape on one side, from the points of the logo (64 by 64)
		local function p(q) return V3.new((q[1] - 34) / 64 * 25, -(q[2] - 33) / 64 * 25, 9.3) end
		for i = 2, #points - 1 do face:tri(p(points[1]), p(points[i]), p(points[i + 1]), 0.5, colour, { m = "Neon", shadow = false }) end
	end
	for s = 0, 3 do
		local face = cube:sub(0, 0, 0, s * 90)
		shape(face, { { 16, 18 }, { 47, 18 }, { 41, 26 }, { 25, 26 } }, "d9d0b4")
		shape(face, { { 16, 18 }, { 25, 26 }, { 25, 50 }, { 16, 50 } }, "d9d0b4")
		shape(face, { { 25, 34 }, { 38, 34 }, { 32, 42 }, { 25, 42 } }, "d9d0b4")
		shape(face, { { 37, 35 }, { 49, 35 }, { 41, 48 }, { 29, 48 } }, "c6d67e")
		shape(face, { { 46, 15 }, { 53, 15 }, { 49, 21 }, { 42, 21 } }, "f0a366")
	end
	K.light(pivot, "e4eeb2", 48, 1.6)
	-- how it works, and the best players (World scripts fill the names in)
	local function board(x, z, ry, w, h, name)
		local s = b:sub(x, 0, z, ry)
		s:box(-w / 2 - 0.6, 0, 0, 1.2, h + 5, 1.2, "5a4336", { solid = true })
		s:box(w / 2 + 0.6, 0, 0, 1.2, h + 5, 1.2, "5a4336", { solid = true })
		s:box(0, 3.4, 0, w + 1.6, h + 1.6, 0.8, "5a4336", { solid = true })
		s:box(0, h + 5, 0, w + 5, 0.9, 3, "f6bb83")
		return s:box(0, 4.2, 0.5, w, h, 0.4, "12302a", { n = name })
	end
	local how = board(-31, 32, 48, 21, 13, "HowBoard")
	K.words(how, "Back", {
		{ "Welcome to Fresh World", 0.05, 0.25, "e4eeb2" },
		{ "Every island is something students built.", 0.27, 0.38, "f6efd8", font = "bold", max = 27 },
		{ "1. Follow a path to an island", 0.45, 0.58, "fffdf5", font = "bold", align = "Left", max = 23 },
		{ "2. Walk onto its glowing pad and press Play", 0.6, 0.73, "fffdf5", font = "bold", align = "Left", max = 23 },
		{ "3. Win stars and light all nine lanterns", 0.75, 0.88, "fffdf5", font = "bold", align = "Left", max = 23 },
	})
	local top = board(31, 32, -48, 21, 13, "TopBoard")
	local rows = { { "Most " .. World.PointsName, 0.04, 0.2, "f6bb83" } }
	for i = 1, 8 do table.insert(rows, { if i == 1 then "Play a game to get on the board" else "", 0.22 + (i - 1) * 0.094, 0.3 + (i - 1) * 0.094, "f6efd8", font = "bold", name = "Row" .. i, align = "Left", max = 25 }) end
	K.words(top, "Back", rows)
	-- green edges, benches and lamps
	local function clearOfPaths(x, z)
		for _, place in World.Places do
			local a = math.rad(place.angle)
			local along = -x * math.sin(a) - z * math.cos(a)
			local across = math.abs(x * math.cos(a) - z * math.sin(a))
			if along > 0 and across < 9.5 then return false end
		end
		return not (z > 18 and math.abs(x) < 46)
	end
	local function ring(n, r0, r1, f)
		local done, tries = 0, 0
		while done < n and tries < 600 do
			tries += 1
			local a, r = K.rand(0, 6.283), K.rand(r0, r1)
			local x, z = math.sin(a) * r, math.cos(a) * r
			if clearOfPaths(x, z) then f(x, z) done += 1 end
		end
	end
	ring(11, 52, 68, function(x, z) b:tree(x, 0, z, K.rand(0.9, 1.35), K.rand() < 0.35 and "e39a68" or (K.rand() < 0.5 and "8fae62" or "6f9660")) end)
	ring(8, 60, 72, function(x, z) b:pine(x, 0, z, K.rand(0.8, 1.25)) end)
	ring(9, 46, 72, function(x, z) b:rock(x, 0, z, K.rand(0.6, 1.2)) end)
	ring(46, 43, 73, function(x, z) b:tuft(x, 0, z) end)
	ring(34, 43, 72, function(x, z) b:flower(x, 0, z, ({ "f6bb83", "ee8f6b", "fffdf5", "c3b2ee" })[math.floor(K.rand(1, 4.99))]) end)
	for i = 0, 8 do
		local s = b:sub(0, 0, 0, 20 + i * 40)
		if i ~= 4 and i ~= 3 and i ~= 5 then s:lamp(0, 0.2, -38.5) end
		if i % 2 == 0 and i ~= 4 then
			s:box(0, 1.6, -34, 8, 0.6, 2.4, "8a5f45", { solid = true })
			s:box(0, 2.2, -35.3, 8, 2.2, 0.5, "8a5f45", { solid = true })
			s:box(-3, 0.3, -34, 0.7, 1.4, 2, "2b3f39")
			s:box(3, 0.3, -34, 0.7, 1.4, 2, "2b3f39")
		end
	end
	-- where everyone arrives, looking at the cube
	local spawn = Instance.new("SpawnLocation")
	spawn.Name, spawn.Anchored, spawn.Size = "Arrive", true, V3.new(16, 0.4, 8)
	spawn.CFrame = CFrame.lookAt(V3.new(0, 0.5, 52), V3.new(0, 0.5, 0))
	spawn.Transparency, spawn.CanCollide, spawn.Duration, spawn.Neutral = 1, false, 0, true
	spawn.Parent = b.p
end
