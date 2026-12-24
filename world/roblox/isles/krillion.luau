-- Krillion: a sunken lagoon with four answer pads and an anglerfish the size of a bus.
local V3 = require("@lune/roblox").Vector3
local K = require("../kit")

return function(b, place, R)
	K.seed(41)
	b:island(R, { top = "Sand", grass = "d9c490", hole = 35, rock = { "a58a63", "4b6a70", "2c4a55" }, depth = 60, n = 15 })
	-- the pool
	b:cone(0, -15, 0, 27, 35.5, 14, 15, "3a7f8a", { th = 1.4, solid = true, vary = 0.1 })
	b:cyl(0, -16, 0, 28, 1.4, "1d5564", { solid = true })
	b:cyl(0, -2.4, 0, 34.6, 0.8, "4fc0c6", { m = "Glass", t = 0.45, n = "Water", shadow = false })
	K.light(b:ball(0, -9, 0, 1.6, "8ff0ec", { m = "Neon" }), "6fe6e6", 48, 2.2)
	for _ = 1, 16 do
		local a, r = K.rand(0, 6.28), K.rand(10, 27)
		local x, z = math.cos(a) * r, math.sin(a) * r
		local c = ({ "ee8f6b", "f0a8b8", "f6bb83", "a896e8" })[math.floor(K.rand(1, 4.99))]
		for _ = 1, 3 do b:cone(x + K.rand(-1.5, 1.5), -14.6, z + K.rand(-1.5, 1.5), 0.9, 0.4, K.rand(2, 6), 5, c, { shadow = false }) end
	end
	for i = 0, 15 do -- edge stones
		local s = b:sub(0, 0, 0, i * 22.5)
		s:box(0, -0.6, 35.6, K.rand(8, 11), 1.6, 3, K.vary("b9ad93", 0.08), { ry = K.rand(-5, 5), solid = true })
	end
	-- the middle, and four pads
	b:cyl(0, -14, 0, 3, 13, "2b5560", { solid = true })
	b:cyl(0, -1.2, 0, 8, 1.4, "e8dcb8", { solid = true })
	b:cyl(0, 0, 0, 7, 0.4, "f3ead0", { solid = true })
	for i, p in { { -17.5, 9, "f6bb83" }, { 17.5, 9, "a896e8" }, { -17.5, -11, "7fd6a4" }, { 17.5, -11, "f08096" } } do
		local g = b:sub(p[1], 0, p[2]):group("Pad" .. i)
		g.p.PrimaryPart = g:box(0, -1.4, 0, 13, 1.6, 13, p[3], { solid = true, n = "Top" })
		g:box(0, -2, 0, 14, 0.8, 14, "f3ead0", { solid = true })
		g:box(0, 0.1, 0, 11, 0.2, 11, K.shade(p[3], 0.3), { solid = true })
		local tag = g:box(0, 5.4, -6.4, 13, 4.4, 0.6, "12302a", { n = "Answer" })
		K.words(tag, "Back", { { ({ "A", "B", "C", "D" })[i], 0.1, 0.9, "fffdf5", name = "Text" } })
		g:box(-6, 0, -6.4, 0.5, 6, 0.5, "f3ead0") g:box(6, 0, -6.4, 0.5, 6, 0.5, "f3ead0")
	end
	-- the question screen
	b:box(-20, 0, -44, 2, 16, 2, "2b5560", { solid = true }) b:box(20, 0, -44, 2, 16, 2, "2b5560", { solid = true })
	b:box(0, 11, -44, 46, 16, 1.6, "2b5560", { solid = true })
	local q = b:box(0, 12, -43, 43, 14, 0.8, "0f3a44", { n = "Question" })
	K.words(q, "Back", { { "Deep Answer", 0.08, 0.5, "9ff0ec", name = "Text" }, { "The rarest right answer dives deepest", 0.56, 0.86, "f6efd8", font = "bold", name = "Sub" } })
	-- the anglerfish, over the screen
	local f = b:sub(0, 42, -50):group("Angler", { "Bob" })
	f:gem(0, 0, 0, 11, 11, "2f6b78", { rings = 7, bands = { "8fc6c0", "5ea6a8", "3d808a", "2f6b78", "2f6b78", "285c6a", "285c6a" } })
	f:cone(0, -5.4, 6.4, 6.4, 7, 3, 9, "174550", { th = 0.6 })
	for i = -4, 4 do
		f:tri(V3.new(i * 1.7 - 0.7, -1, 11.4 - math.abs(i) * 0.8), V3.new(i * 1.7 + 0.7, -1, 11.4 - math.abs(i) * 0.8), V3.new(i * 1.7, -4.2, 11.9 - math.abs(i) * 0.8), 0.4, "fffdf5")
		f:tri(V3.new(i * 1.7 - 0.6, -6.6, 11 - math.abs(i) * 0.8), V3.new(i * 1.7 + 0.6, -6.6, 11 - math.abs(i) * 0.8), V3.new(i * 1.7, -4, 11.8 - math.abs(i) * 0.8), 0.4, "fffdf5")
	end
	for s = -1, 1, 2 do
		f:ball(s * 5, 3.4, 8.6, 2.4, "fffdf5") f:ball(s * 5, 3.4, 10.2, 1.3, "12302a")
		f:tri(V3.new(s * 10, 2, 0), V3.new(s * 18, 6, -4), V3.new(s * 16, -5, -4), 0.7, "4b97a0")
	end
	f:tri(V3.new(0, 0, -10), V3.new(0, 10, -20), V3.new(0, -9, -20), 0.9, "4b97a0")
	f:tri(V3.new(0, 10, -4), V3.new(0, 17, -7), V3.new(0, 8, -9), 0.7, "4b97a0")
	f:bar(V3.new(0, 10, 3), V3.new(0, 18, 8), 0.6, "3d808a") f:bar(V3.new(0, 18, 8), V3.new(0, 15.6, 15), 0.6, "3d808a")
	K.light(f:ball(0, 14.4, 15.6, 1.8, "e4ffb0", { m = "Neon" }), "dfff9e", 44, 2)
	for i, j in { { -44, 20, 20, 1, "f0a8d8" }, { 46, 27, 12, 1.3, "8fe6f0" }, { -40, 30, -30, 1.5, "b8a4f8" }, { 20, 36, 34, 0.9, "ffd0a0" } } do b:jelly(j[1], j[2], j[3], j[4], j[5]) end
	-- depth pole
	b:box(38, 0, -20, 2.6, 30, 2.6, "0f3a44", { solid = true })
	for i, c in { "9ff0ec", "7fd6e0", "5eb4d6", "4a8fd0", "4a6cc4", "5c50b4", "7a44a6", "f6bb83" } do
		b:box(38, 30 - i * 3.6, -20, 3.4, 3, 3.4, c, { m = i == 8 and "Neon" or nil })
	end
	-- beach things
	local free = { { -26, 26, -60, -36 }, { 32, 44, -26, -14 } }
	b:scatter(6, 43, 53, free, function(x, z) -- palms
		local lean = K.rand(-10, 10)
		for k = 0, 5 do b:cyl(x + lean * 0.05 * k, k * 2.2, z, 0.9 - k * 0.07, 2.4, k % 2 == 0 and "9b7452" or "8a6547", { solid = k < 2 }) end
		for k = 0, 6 do
			local s = b:sub(x + lean * 0.3, 13, z, k * 51.4)
			s:tri(V3.new(0, 0.6, 0), V3.new(-1.5, 0.6, 4), V3.new(0, 1, 5), 0.3, K.vary("6fa35c", 0.1)) s:tri(V3.new(0, 0.6, 0), V3.new(1.5, 0.6, 4), V3.new(0, 1, 5), 0.3, K.vary("6fa35c", 0.1))
			s:tri(V3.new(-1.5, 0.6, 4), V3.new(1.5, 0.6, 4), V3.new(0, -2.6, 8.6), 0.3, K.vary("5f9450", 0.1))
		end
	end)
	b:scatter(8, 40, 55, free, function(x, z) b:rock(x, 0, z, K.rand(0.5, 1.2), "b9ad93") end)
	b:scatter(14, 39, 56, free, function(x, z) b:box(x, 0, z, 1.3, 0.4, 1.3, ({ "ee8f6b", "f0a8b8", "fffdf5" })[math.floor(K.rand(1, 3.99))], { ry = K.rand(0, 90), shadow = false }) end)
	b:mark("Start", 0, 2, 0)
	b:mark("Deck", 0, 2, 41)
end
