-- The plaza in the middle: the Fresh cube, nine lanterns (one for each game), the boards and the way to every island.
local roblox = require("@lune/roblox")
local V3, CFrame, Instance = roblox.Vector3, roblox.CFrame, roblox.Instance
local K = require("../kit")

return function(b, World)
	local R = World.PlazaRadius
	K.seed(11)
	b:island(R, { grass = "74a85a", n = 18, depth = 62, loose = 7 })
	-- paving: a round floor, and a path out to every island
	b:cyl(0, 0, 0, 40, 0.3, "c9c0a4", { solid = true, m = "Limestone" })
	b:cyl(0, 0.05, 0, 37.5, 0.35, "e2d8ba", { solid = true, m = "Limestone" })
	b:cyl(0, 0.1, 0, 25, 0.4, "d3c8a8", { solid = true, m = "Limestone" })
	for i = 0, 35 do
		local a = i / 36 * math.pi * 2
		b:box(math.sin(a) * 31.5, 0.12, math.cos(a) * 31.5, 3.6, 0.36, 9, K.vary("d8cdb0", 0.05), { m = "Limestone", ry = math.deg(a), solid = true, shadow = false })
	end
	-- streams that run off the edge, blossom trees, and strings of light between them
	for _, a in { 20, 140, 300 } do b:waterfall(a + 180, R, 9, 52) end
	b:roots(R, 62, "7fe0c4", 9)
	local posts, bulbs = {}, { "ffdf9e", "f6bb83", "e4eeb2", "ffdf9e", "f0a8b8" }
	for i = 0, 8 do
		if i >= 3 and i <= 5 then continue end -- open towards where everyone arrives
		local s = b:sub(0, 0, 0, 20 + i * 40)
		s:box(0, 0, -44, 0.7, 13, 0.7, "2b3f39", { solid = true })
		s:ball(0, 13.4, -44, 0.8, "ffdf9e", { m = "Neon" })
		local a = math.rad(20 + i * 40)
		posts[i] = V3.new(-math.sin(a) * 44, 13, -math.cos(a) * 44)
	end
	for _, i in { 6, 7, 8, 0, 1 } do b:string(posts[i], posts[(i + 1) % 9], 3.2, 8, bulbs) end
	for _, t in { { 60, 57 }, { 220, 57 }, { 340, 59 }, { 260, 56 } } do
		local s = b:sub(0, 0, 0, t[1])
		s:tree(0, 0, -t[2], 2, "f2a9b4")
		K.specks(s:box(0, 14, -t[2], 14, 6, 14, "ffffff", { t = 1 }), "f7c0c8", { rate = 5, life = 8, size = 0.7, rise = -1, speed = 1.2, glow = 0.4 })
	end
	-- the ring round the cube: it fills as stars are won, and then the stars fall
	for i = 1, 12 do
		b:sub(0, 0, 0, i * 30):gem(0, 11.6, -14.6, 0.9, 4, "ffd36b", { rings = 2, n = "Charge" .. i, flat = true, shadow = false })
	end
	-- the stall where Sparks are spent
	local st = b:sub(0, 0, 0, 100):sub(0, 0, -54, 0)
	st:box(0, 0, 0, 15, 0.6, 9, "8a5f45", { solid = true })
	for _, q in { { -6.8, 3.8 }, { 6.8, 3.8 }, { -6.8, -3.8 }, { 6.8, -3.8 } } do st:box(q[1], 0.6, q[2], 0.8, 11, 0.8, "5a4336", { solid = true }) end
	st:box(0, 0.6, 2.6, 13, 3.6, 2.4, "9b7452", { solid = true }) st:box(0, 4.2, 2.6, 14, 0.5, 3.2, "f3efe2", { solid = true })
	for i = 0, 6 do
		local c = i % 2 == 0 and "a896e8" or "f6efd8"
		st:wedge(-6.9 + i * 2.3, 11.4, 2.8, 2.3, 3.4, 5.8, c, { ry = 180 }) st:wedge(-6.9 + i * 2.3, 11.4, -2.8, 2.3, 3.4, 5.8, c)
		st:ball(-6.9 + i * 2.3, 11.3, 5.8, 1.15, c, { shadow = false })
	end
	local board = st:box(0, 8.2, 4.4, 10, 2.6, 0.4, "3a2f63")
	K.words(board, "Back", { { "Style stall", 0.12, 0.88, "fffdf5" } })
	st:ball(-4, 5.6, 2.6, 0.9, "f59a78") st:gem(0, 5.8, 2.6, 1.1, 6, "7fd3e0", { rings = 3 }) st:ball(4, 5.6, 2.6, 0.9, "e6cf9b") st:cyl(4, 5.5, 2.6, 1.6, 0.12, "cbb07c", { rz = 14 })
	K.light(st:ball(0, 10.4, 0, 0.6, "ffdf9e", { m = "Neon" }), "ffdf9e", 24, 1.4)
	local at = st:box(0, 1, 7, 10, 5, 4, "ffffff", { t = 1, n = "Stall" })
	local prompt = Instance.new("ProximityPrompt")
	prompt.ActionText, prompt.ObjectText, prompt.HoldDuration, prompt.MaxActivationDistance, prompt.RequiresLineOfSight = "Look", "Style stall", 0, 11, false
	prompt.Parent = at
	b:cube(1, 0, 35.5, 0) b:cube(2, 38.5, 2, 38) b:cube(3, 66, 2, 12)
	for _, place in World.Places do
		local s = b:sub(0, 0, 0, place.angle)
		s:launcher(-10.5, 0, -56, place.id, place.colour)
		for k = 0, 8 do
			s:box(K.rand(-0.3, 0.3), -0.02, -41 - k * 4.2, 10 + K.rand(-0.6, 0.6), 0.3, 3.9, K.vary("cfc4a6", 0.05), { m = "Limestone", solid = true, ry = K.rand(-2, 2), shadow = false })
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
		s:box(8.4, 0, -R + 9, 0.7, 5.5, 0.7, "5a4336", { solid = true })
		local sign = s:box(8.4, 5.4, -R + 9.2, 11, 3.4, 0.6, place.colour, { ry = -12 })
		K.words(sign, "Back", { { place.name, 0.08, 0.56, "13241f" }, { place.game, 0.58, 0.92, "13241f", font = "bold" } })
		K.words(sign, "Front", { { "Plaza", 0.2, 0.8, "13241f" } })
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
		{ "1. Step on a glowing ring to fly to an island", 0.45, 0.58, "fffdf5", font = "bold", align = "Left", max = 23 },
		{ "2. Walk into its column of light and press Play", 0.6, 0.73, "fffdf5", font = "bold", align = "Left", max = 23 },
		{ "3. Win stars, then spend your Sparks at the stall", 0.75, 0.88, "fffdf5", font = "bold", align = "Left", max = 23 },
	})
	local top = board(31, 32, -48, 21, 13, "TopBoard")
	local rows = { { "Most " .. World.PointsName, 0.04, 0.2, "f6bb83" } }
	for i = 1, 8 do table.insert(rows, { if i == 1 then "Play a game to get on the board" else "", 0.22 + (i - 1) * 0.094, 0.3 + (i - 1) * 0.094, "f6efd8", font = "bold", name = "Row" .. i, align = "Left", max = 25 }) end
	K.words(top, "Back", rows)
	-- green edges, benches and lamps
	b:rim(R, "6f9f5c", 72, { "f6bb83", "ee8f6b", "fffdf5", "c3b2ee", "f0a8b8" })
	local function clearOfPaths(x, z)
		for _, place in World.Places do
			local a = math.rad(place.angle)
			local along = -x * math.sin(a) - z * math.cos(a)
			local across = math.abs(x * math.cos(a) - z * math.sin(a))
			if along > 0 and across < 9.5 then return false end
			if along > 48 and along < 64 and math.abs(x * math.cos(a) - z * math.sin(a) + 10.5) < 8 then return false end -- its launch pad
		end
		for _, q in { { 100, 54, 13 }, { 20, 66, 9 }, { 140, 66, 9 }, { 300, 66, 9 }, { 60, 57, 10 }, { 220, 57, 10 }, { 340, 59, 10 }, { 260, 56, 10 } } do
			local a = math.rad(q[1])
			if (V3.new(x, 0, z) - V3.new(-math.sin(a) * q[2], 0, -math.cos(a) * q[2])).Magnitude < q[3] then return false end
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
	ring(16, 50, 70, function(x, z) b:bush(x, 0, z, K.rand(0.8, 1.4), K.rand() < 0.5 and "7fae7c" or "6f9660") end)
	ring(7, 52, 68, function(x, z) b:tree(x, 0, z, K.rand(0.9, 1.35), K.rand() < 0.35 and "e39a68" or (K.rand() < 0.5 and "8fae62" or "6f9660")) end)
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
