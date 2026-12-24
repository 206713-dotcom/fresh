-- Fresh Jam: a stage, a dance floor that vanishes, and an empty plot for the next build.
local V3 = require("@lune/roblox").Vector3
local K = require("../kit")
local COLS = { "ee6f5c", "f6c25a", "7fd66c", "58b4ee", "a67fee", "f68fc0" }

return function(b, place, R)
	K.seed(101)
	b:island(R, { grass = "7fae7c", rock = { "7d5a5e", "5d4754", "3f3547" } })
	-- the floor, up on legs
	b:box(0, 0, -4, 52, 0.4, 52, "2a2440", { solid = true })
	for _, x in { -26, 0, 26 } do for _, z in { -30, -4, 22 } do b:box(x, 0, z, 2, 9, 2, "3f3660", { solid = true }) end end
	for s = -1, 1, 2 do
		b:box(s * 25.6, 8.4, -4, 1.4, 1.6, 52.6, "3f3660", { solid = true }) b:box(0, 8.4, -4 + s * 25.6, 52.6, 1.6, 1.4, "3f3660", { solid = true })
		b:box(s * 26.4, 9, -4, 0.3, 0.5, 52, "f68fc0", { m = "Neon", shadow = false }) b:box(0, 9, -4 + s * 26.4, 52, 0.5, 0.3, "7fe0f0", { m = "Neon", shadow = false })
	end
	for x = 1, 6 do for z = 1, 6 do
		b:box(-28.7 + x * 8.2, 8.6, -4 - 28.7 + z * 8.2, 8, 1, 8, COLS[(x + z * 2) % 6 + 1], { solid = true, n = ("Floor_%d_%d"):format(x, z) })
	end end
	-- stairs up the front
	for k = 0, 4 do b:box(0, 0, 33 - k * 1.9, 12, 1.8 * (k + 1) - 0.2, 2, "5a4f86", { solid = true }) end
	-- the stage
	b:box(0, 0, -44, 58, 8, 16, "3f3660", { solid = true }) b:box(0, 8, -44, 58, 0.8, 16, "8a5f45", { solid = true })
	b:box(0, 2, -35.8, 56, 0.6, 0.4, "7fe0f0", { m = "Neon", shadow = false }) b:box(0, 6, -35.8, 56, 0.6, 0.4, "f68fc0", { m = "Neon", shadow = false })
	local big = b:box(0, 13, -51, 40, 20, 1.2, "1b1732", { n = "Call" })
	K.words(big, "Back", { { "Fresh Jam", 0.1, 0.62, "fffdf5", name = "Text" }, { "Build something in a weekend", 0.66, 0.88, "f6bb83", font = "bold", name = "Sub" } })
	b:box(0, 12, -51.8, 43, 22, 1.2, "3f3660", { solid = true })
	for s = -1, 1, 2 do -- truss towers and speakers
		for _, d in { { -1.6, -1.6 }, { 1.6, -1.6 }, { -1.6, 1.6 }, { 1.6, 1.6 } } do b:box(s * 27 + d[1], 8.8, -41 + d[2], 0.5, 32, 0.5, "c9d2cc") end
		for y = 0, 7 do b:bar(V3.new(s * 27 - 1.6, 8.8 + y * 4, -39.4), V3.new(s * 27 + 1.6, 12.8 + y * 4, -39.4), 0.3, "c9d2cc", { shadow = false }) end
		b:box(s * 21, 8.8, -40, 6, 9, 5, "221d3a", { solid = true })
		b:cyl(s * 21, 10.6, -37.4, 1.9, 0.5, "4b4470", { rx = 90 }) b:cyl(s * 21, 14.8, -37.4, 1.4, 0.5, "4b4470", { rx = 90 })
	end
	b:box(0, 40, -41, 58, 1, 1, "c9d2cc") b:box(0, 42.4, -41, 58, 0.6, 0.6, "c9d2cc")
	for i = -3, 3 do
		local c = COLS[i + 4] or "fffdf5"
		b:cyl(i * 7.6, 37.4, -40, 1.2, 2.6, "221d3a", { rx = 24 })
		b:ball(i * 7.6, 37.2, -39.4, 1, c, { m = "Neon", n = "Spot" })
		b:cone(i * 7.6, 9, -22 + math.abs(i) * 1.5, 5.4, 0.6, 28.4, 8, c, { t = 0.93, m = "Neon", flat = true, shadow = false, n = "Beam" })
	end
	K.light(b:ball(0, 34, -36, 0.6, "f68fc0", { m = "Neon" }), "f6a8c8", 60, 2) K.light(b:ball(0, 14, -30, 0.5, "7fe0f0", { m = "Neon" }), "7fe0f0", 40, 1.4)
	-- the empty plot: an outline of a house nobody has built yet
	local e = b:sub(43, 0, 4, -60)
	e:box(0, 0, 0, 17, 0.4, 15, "d9c490", { solid = true })
	local function edge(a, z) e:bar(a, z, 0.45, "ffe39e", { m = "Neon", shadow = false }) end
	local w, h, d = 6.4, 8, 5.4
	for sx = -1, 1, 2 do
		for sz = -1, 1, 2 do edge(V3.new(sx * w, 0.4, sz * d), V3.new(sx * w, h, sz * d)) edge(V3.new(sx * w, h, sz * d), V3.new(0, h + 5, sz * d)) end
		edge(V3.new(sx * w, h, -d), V3.new(sx * w, h, d)) edge(V3.new(-w, h, sx * d), V3.new(w, h, sx * d))
	end
	edge(V3.new(0, h + 5, -d), V3.new(0, h + 5, d))
	e:box(-10, 0, 7, 0.8, 6, 0.8, "5a4336") local sg = e:box(-10, 5, 7.3, 9, 4.6, 0.6, "f6bb83") K.words(sg, "Back", { { "Your build goes here", 0.12, 0.88, "13241f" } })
	-- a crane bringing the next idea
	local c = b:sub(-44, 0, 2, 20)
	c:box(0, 0, 0, 8, 1.4, 8, "4b4470", { solid = true }) c:box(0, 1.4, 0, 2.6, 34, 2.6, "f0c65a", { solid = true }) c:box(0, 35.4, 0, 5, 4, 4, "ee8f6b")
	c:box(8, 39.4, 0, 34, 1.6, 1.8, "f0c65a") c:box(-9, 36.4, 0, 5, 4, 3, "4b4470") c:bar(V3.new(0, 44, 0), V3.new(22, 41, 0), 0.4, "f0c65a") c:bar(V3.new(0, 44, 0), V3.new(-9, 41, 0), 0.4, "f0c65a") c:box(0, 39, 0, 1, 5.6, 1, "f0c65a")
	c:bar(V3.new(20, 39.4, 0), V3.new(20, 26, 0), 0.25, "221d3a")
	local load = c:sub(20, 20, 0):group("Load", { "Bob" })
	load:box(0, 0, 0, 5.6, 5.6, 5.6, "7fd3e0") load:box(0, -0.1, 0, 6, 0.7, 6, "fffdf5") load:box(0, 5.2, 0, 6, 0.7, 6, "fffdf5") load:box(0, 0, 0, 0.9, 5.9, 5.9, "fffdf5")
	-- bunting and trees
	b:scatter(6, 46, 55, { { 28, 60, -14, 22 }, { -60, -28, -14, 22 }, { -34, 34, -60, -34 } }, function(x, z) b:tree(x, 0, z, K.rand(0.8, 1.1), "e39a68") end)
	b:scatter(16, 38, 56, { { 28, 60, -14, 22 }, { -34, 34, -60, 30 } }, function(x, z) b:flower(x, 0, z, COLS[math.floor(K.rand(1, 6.99))]) end)
	b:mark("Start", 0, 12, -4)
end
