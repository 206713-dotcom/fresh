-- Since 1958: a rocket on its pad, and the Moon above it, where the game is.
local V3 = require("@lune/roblox").Vector3
local K = require("../kit")

local FINDS = {
	{ "Apollo 11 lander", "Its lower half has stood here since July 1969.", -34, -18 },
	{ "Surveyor 3", "Landed in 1967. Apollo 12's crew walked over to visit it.", 30, -30 },
	{ "Moon buggy", "Apollo 15 drove the first one here in 1971.", 38, 10 },
	{ "Laser mirror", "Scientists on Earth still bounce lasers off it.", -8, -42 },
	{ "Ranger 7", "Sent back close-up photos in 1964, then crashed as planned.", -42, 14 },
	{ "Two golf balls", "Alan Shepard hit them during Apollo 14.", 12, 34 },
	{ "Moonquake detector", "It listened for the Moon shaking.", -20, 36 },
	{ "LCROSS", "Crashed on purpose in 2009 to look for water. It found some!", 8, -12 },
}

return function(b, place, R)
	K.seed(21)
	b:island(R, { top = "Slate", grass = "8f8a78", rock = { "7d6a5c", "5d5450", "423f45" } })
	-- launch pad
	b:cyl(0, 0, -14, 25, 0.6, "6d7274", { solid = true })
	b:cyl(0, 0.1, -14, 23, 0.6, "82888a", { solid = true })
	for i = 0, 11 do
		local s = b:sub(0, 0, -14, i * 30)
		s:box(0, 0.5, 20, 5, 0.3, 1.6, i % 2 == 0 and "f0b24a" or "2f3436")
	end
	for _, s in { { 1, 1 }, { -1, 1 }, { 1, -1 }, { -1, -1 } } do b:box(s[1] * 5.5, 0.6, -14 + s[2] * 5.5, 2, 5, 2, "4d5557", { solid = true }) end
	-- the rocket
	local r = b:sub(0, 4, -14):group("Rocket")
	r:cone(0, 0, 0, 4.6, 3.2, 3.4, 10, "3c4246", { th = 0.6 })
	r:cone(0, 3.4, 0, 6.2, 6.2, 18, 12, "f3efe2", { th = 0.6, vary = 0.03, solid = true })
	r:cone(0, 21.4, 0, 6.3, 6.3, 1.6, 12, "ee8f6b", { th = 0.6, flat = true })
	r:cone(0, 23, 0, 6.2, 5.4, 12, 12, "f3efe2", { th = 0.6, vary = 0.03 })
	r:cone(0, 35, 0, 5.5, 5.5, 1.2, 12, "2f3b44", { flat = true, th = 0.6 })
	r:cone(0, 36.2, 0, 5.4, 3.4, 6, 12, "ee8f6b", { vary = 0.05 })
	r:cone(0, 42.2, 0, 3.4, 0, 6.5, 12, "ee8f6b", { vary = 0.05 })
	r:box(0, 48, 0, 0.4, 5, 0.4, "f3efe2")
	for i = 0, 3 do
		local f = r:sub(0, 0, 0, i * 90 + 45)
		f:tri(V3.new(0, 14, 5.6), V3.new(0, 2, 5.6), V3.new(0, -2, 13), 0.9, "ee8f6b")
		f:tri(V3.new(0, 2, 5.6), V3.new(0, -2, 13), V3.new(0, -2, 8), 0.9, "d3744f")
	end
	r:cyl(0, 27.5, 5.2, 2, 0.8, "2f3b44", { rx = 90 })
	r:cyl(0, 27.5, 5.45, 1.5, 0.8, "9fe3ea", { rx = 90, m = "Neon" })
	r:cyl(0, 12, 5.8, 1.4, 0.8, "2f3b44", { rx = 90 })
	-- searchlights on the rocket
	for _, q in { { -30, 8 }, { 28, 6 }, { -26, -40 }, { 26, -42 } } do
		b:box(q[1], 0, q[2], 3, 2, 3, "2f3b44", { solid = true }) b:ball(q[1], 2.6, q[2], 1.4, "fff2cf", { m = "Neon" })
		local from, to = V3.new(q[1], 2.6, q[2]), V3.new(q[1] * 0.12, 62, -14 + (q[2] + 14) * 0.12)
		for i = 0, 6 do
			local p, r = i * math.pi * 2 / 7, 5
			local function rim(a) return to + V3.new(math.cos(a) * r, 0, math.sin(a) * r) end
			b:tri(rim(p), rim(p + math.pi * 2 / 7), from, 0.1, "fff2cf", { m = "Neon", t = 0.93, shadow = false })
		end
	end
	K.specks(b:box(0, 1, -14, 14, 1, 14, "ffffff", { t = 1 }), "ffffff", { tex = "smoke_main", rate = 7, life = 5, size = 7, speed = 4, slow = 1, see = 0.8, glow = 0.2, grow = 1.7, rise = 0.5 })
	-- tower with an arm
	for _, x in { -13, -9 } do for _, z in { -16, -12 } do b:box(x, 0.6, z, 0.7, 42, 0.7, "c9583e", { solid = true }) end end
	for y = 4, 40, 6 do
		b:box(-11, y, -14, 4.8, 0.5, 4.8, "c9583e")
		b:bar(V3.new(-13, y, -12), V3.new(-9, y + 6, -12), 0.4, "e9ddc4", { shadow = false })
		b:bar(V3.new(-13, y + 6, -16), V3.new(-9, y, -16), 0.4, "e9ddc4", { shadow = false })
	end
	b:box(-7.6, 30, -14, 4, 1.4, 2.4, "e9ddc4")
	K.light(b:ball(-11, 44.4, -14, 0.9, "ff6a55", { m = "Neon", tag = "Blink" }), "ff6a55", 20, 1.5)
	-- a dish, a hut, tanks
	b:box(33, 0, -20, 14, 8, 11, "d9d2bf", { solid = true, ry = -30 })
	b:box(33, 8, -20, 15.4, 1, 12.4, "ee8f6b", { ry = -30 })
	b:box(28.6, 2.6, -15.8, 8, 3, 0.6, "9fe3ea", { ry = -30, m = "Neon" })
	for i = 0, 2 do
		b:cyl(-34, 0, -28 + i * 9, 3.6, 9, "e9ddc4", { solid = true })
		b:ball(-34, 9, -28 + i * 9, 3.6, "f3efe2")
	end
	local d = b:sub(30, 0, 18, -40)
	d:box(0, 0, 0, 4, 6, 4, "5b6568", { solid = true })
	d:tilt(-40, 0, 0):cone(0, 7, -4, 1, 8.5, 4, 12, "f3efe2", { th = 0.4, vary = 0.03 })
	d:bar(V3.new(0, 7, 0), V3.new(0, 15, 6), 0.4, "5b6568")
	d:ball(0, 15, 6, 0.8, "ee8f6b", { m = "Neon" })
	b:scatter(9, 40, 54, { { 22, 46, -34, 28 }, { -42, -26, -36, -4 } }, function(x, z) b:rock(x, 0, z, K.rand(0.8, 1.6), "8d8778") end)
	b:scatter(5, 44, 53, { { 22, 46, -34, 28 }, { -42, -26, -36, -4 } }, function(x, z) b:pine(x, 0, z, K.rand(0.7, 1), "5d7a62") end)

	-- the Moon
	local M = b:sub(0, 165, -70)
	local moon = M:group("Moon")
	moon:island(64, { top = "Sand", grass = "c9c7bd", rock = { "aaa79f", "8d8b88", "72727a" }, n = 16, depth = 58, loose = 8 })
	for _, c in { { 18, 14, 9 }, { -24, 4, 7 }, { -12, -26, 11 }, { 44, -14, 6 }, { -36, -36, 7 }, { 26, 48, 7 }, { -50, 0, 5 }, { 2, 14, 5 } } do
		moon:cone(c[1], -0.2, c[2], c[3] + 1.6, c[3], 1.7, 11, "d8d6cd", { th = 1.4, solid = true, vary = 0.05 })
		moon:cyl(c[1], 0, c[2], c[3], 0.15, "a9a69d", { shadow = false })
	end
	for _, h in { { 38, 10, 9, 7 }, { -8, -42, 10, 9 }, { -42, 14, 8, 5 } } do -- hills with something on top
		moon:cone(h[1], 0, h[2], h[3] + 5, h[3] - 2, h[4], 9, "bab8ae", { th = 2, solid = true, vary = 0.07 })
		moon:cyl(h[1], h[4] - 1, h[2], h[3] - 1.6, 1.2, "c9c7bd", { solid = true })
	end
	moon:scatter(16, 12, 58, {}, function(x, z) moon:rock(x, 0, z, K.rand(0.5, 1.3), "aeaba2") end)
	-- what is left there
	local lift = { [3] = 7.2, [4] = 9.2, [5] = 5.2 }
	local function thing(i, y)
		local f = FINDS[i]
		return moon:sub(f[3], y or lift[i] or 0, f[4], i * 47)
	end
	local t = thing(1) -- lander
	t:cone(0, 3, 0, 5, 5, 3.4, 8, "d9a441", { vary = 0.14, solid = true })
	t:cyl(0, 6.2, 0, 4.8, 0.4, "4a4a4c")
	for i = 0, 3 do local l = t:sub(0, 0, 0, i * 90 + 45) l:bar(V3.new(0, 5.6, 4.6), V3.new(0, 0.3, 8.4), 0.5, "d9a441") l:cyl(0, 0, 8.4, 1.2, 0.3, "d9d2bf") end
	t:box(9, 0, 3, 0.25, 8, 0.25, "f3efe2") t:box(11, 5.4, 3, 4, 2.6, 0.15, "ee8f6b")
	t = thing(2)
	t:bar(V3.new(-3, 0, -2), V3.new(0, 5, 0), 0.35, "f3efe2") t:bar(V3.new(3, 0, -2), V3.new(0, 5, 0), 0.35, "f3efe2") t:bar(V3.new(0, 0, 3), V3.new(0, 5, 0), 0.35, "f3efe2")
	t:box(0, 5, 0, 0.4, 4, 0.4, "f3efe2") t:box(0, 8.4, 0, 5, 0.3, 3, "3e5a86", { rx = 24 }) t:box(0.8, 3, 0, 1.6, 2, 1.6, "d9d2bf")
	t = thing(3)
	t:box(0, 1.4, 0, 4, 0.5, 7, "8d9499") t:box(-1, 1.9, 0.6, 1.5, 1.6, 1.5, "e9ddc4") t:box(1, 1.9, 0.6, 1.5, 1.6, 1.5, "e9ddc4")
	for _, w in { { 2.4, 2.4 }, { -2.4, 2.4 }, { 2.4, -2.4 }, { -2.4, -2.4 } } do t:cyl(w[1], 0.7, w[2], 1.3, 0.7, "4a4a4c", { rz = 90 }) end
	t:box(0, 1.9, -3, 0.2, 4, 0.2, "8d9499") t:cone(0, 5.8, -3, 0.3, 1.8, 0.9, 8, "e9ddc4", { th = 0.2 })
	t = thing(4)
	t:box(0, 0.4, 0, 4, 0.6, 4, "8d9499", { rx = 18 })
	for i = 0, 8 do t:box(-1.2 + (i % 3) * 1.2, 1.1 - (i // 3 - 1) * -0.38, -1.2 + (i // 3) * 1.2, 0.8, 0.4, 0.8, "9fe3ea", { rx = 18, m = "Neon" }) end
	t = thing(5)
	t:cone(0, 0.3, 0, 2, 0.6, 5, 6, "d9d2bf", { vary = 0.1 }) t:box(3, 2, 0, 4, 0.2, 2, "3e5a86", { rz = 14 }) t:box(-3, 2, 0, 4, 0.2, 2, "3e5a86", { rz = -14 })
	t = thing(6)
	t:ball(0.8, 0.6, 0, 0.6, "ffffff") t:ball(-1, 0.6, 0.9, 0.6, "ffffff") t:bar(V3.new(2, 0, -1), V3.new(3, 5, -1), 0.25, "8d9499")
	t = thing(7)
	t:cyl(0, 0.2, 0, 2.2, 1.2, "d9a441") t:box(0, 1.4, 0, 0.3, 2.4, 0.3, "f3efe2") t:box(2.6, 0.6, 0, 3, 0.2, 2.4, "3e5a86", { rz = 20 }) t:box(-2.6, 0.6, 0, 3, 0.2, 2.4, "3e5a86", { rz = -20 })
	t = thing(8)
	t:cyl(0, 0.2, 0, 3.4, 0.2, "8d8b88") t:cone(0, 0.2, 0, 1.6, 1.2, 3, 6, "d9d2bf", { vary = 0.12, spin = 0.4 }) t:box(1.6, 0.4, 1.4, 1.6, 1, 1, "9fe3ea", { ry = 30, m = "Neon" })
	for i, f in FINDS do
		moon:mark("Find" .. i, f[3], (lift[i] or 0) + 2, f[4], 4, 4, 4, { Title = f[1], Fact = f[2] })
	end
	moon:mark("Start", 0, 1.5, 24)
	-- Earth, hanging in the sky beyond
	local e = M:sub(90, 60, -190):group("Earth", { "Turn" })
	e.p.PrimaryPart = e:ball(0, 0, 0, 25.4, "3f7fa8")
	for _ = 1, 15 do
		local a, h = K.rand(0, 6.28), K.rand(-0.85, 0.85)
		local r2 = math.sqrt(1 - h * h) * 25
		e:gem(math.cos(a) * r2, h * 25, math.sin(a) * r2, K.rand(3.4, 7), 6, K.rand() < 0.7 and "6f9660" or "f3efe2", { rings = 3, shadow = false })
	end
end
