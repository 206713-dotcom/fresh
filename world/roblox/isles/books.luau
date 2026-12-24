-- The Subject Sites: a town of giant books with a tower in the middle.
local V3 = require("@lune/roblox").Vector3
local K = require("../kit")
local COLS = { "ee8f6b", "7fb6e8", "7fd6a4", "f6bb83", "a896e8", "f08096", "e8d28a", "6fb7b0" }

-- a closed book lying flat: covers, pages, and a rounded spine on its -x side
local function book(b, x, y, z, w, h, d, c, ry, o)
	local s = b:sub(x, y, z, ry or 0)
	o = o or {}
	local cov = math.min(0.9, h * 0.16)
	s:box(0, 0, 0, w, cov, d, c, { solid = o.solid ~= false })
	s:box(0, h - cov, 0, w, cov, d, c, { solid = o.solid ~= false })
	s:box(0.3, cov, 0, w - 1.6, h - cov * 2, d - 1.4, "f3ead0", { solid = o.solid ~= false })
	s:box(-w / 2 + 0.5, 0.02, 0, 1.2, h - 0.04, d, K.shade(c, -0.14), { solid = o.solid ~= false })
	return s
end

return function(b, place, R)
	K.seed(61)
	b:island(R, { grass = "8fae62" })
	b:cyl(0, 0, -6, 37, 0.3, "e2d8ba", { solid = true })
	-- the tower: ten books, each turned a little
	local T = b:sub(0, 0, -8)
	for i = 0, 9 do book(T, 0, i * 5, 0, 30, 5, 30, COLS[i % 8 + 1], 90 * (i % 4)) end
	-- its stairs go round it: five corners, five gates, a flight of steps after each
	local C = { { 21, 21 }, { 21, -21 }, { -21, -21 }, { -21, 21 }, { 21, 21 }, { 21, -21 } }
	for i = 1, 6 do
		local y = (i - 1) * 10
		local c = C[i]
		if i > 1 then
			T:box(c[1], y - 1, c[2], 13, 1, 13, COLS[i], { solid = true })
			T:box(c[1], y - 1.8, c[2], 12, 0.8, 12, "f3ead0", { solid = true })
			if i < 5 then T:box(c[1], 0, c[2], 3, y - 1.8, 3, "8a5f45", { solid = true }) end
		end
		if i == 6 then break end
		local n = C[i + 1]
		local dx, dz = (n[1] - c[1]) / 42, (n[2] - c[2]) / 42
		local ry = math.deg(math.atan2(-dx, -dz)) -- the way up is this space's -z
		local s = T:sub(c[1], y, c[2], ry)
		-- the gate: a wall with two doors, T and F
		local g = s:sub(0, 0, -5.6):group("Gate" .. i)
		g:box(0, 0, 0, 1, 9, 1.2, "5a4336", { solid = true })
		g:box(-6.2, 0, 0, 1, 9, 1.2, "5a4336", { solid = true }) g:box(6.2, 0, 0, 1, 9, 1.2, "5a4336", { solid = true })
		for _, d in { { -3.1, "True", "7fd68c" }, { 3.1, "False", "f06e60" } } do
			local door = g:box(d[1], 0, 0, 5.2, 8.8, 0.7, d[3], { solid = true, n = d[2] })
			K.words(door, "Back", { { d[2], 0.34, 0.6, "13241f", name = "Text" } })
		end
		local sign = g:box(0, 9, 0, 13.4, 6, 1.2, "12302a", { n = "Board", solid = true })
		K.words(sign, "Back", { { "Gate " .. i, 0.05, 0.27, "f6bb83", name = "Subject", font = "bold" }, { "True or false?", 0.28, 0.95, "fffdf5", name = "Text", font = "bold" } }, { pps = 40 })
		g:box(0, 15, 0, 14, 0.7, 2, "f6bb83")
		-- the steps
		for k = 0, 5 do
			local h = (k + 1) * 10 / 6
			s:box(0, h - 1.7, -9 - k * 4.6, 11, 1.7, 4.7, COLS[(k + i) % 8 + 1], { solid = true })
			s:box(0.3, h - 1.35, -9 - k * 4.6 + 0.1, 10, 1, 4.7, "f3ead0")
		end
	end
	-- the top: a reading lamp and an open book
	T:box(8, 49, -21, 14, 1, 13, COLS[6], { solid = true })
	local open = T:sub(0, 50, 0, 0)
	open:box(-5.2, 0, 0, 10, 1, 13, "fffdf5", { rz = 7, solid = true }) open:box(5.2, 0, 0, 10, 1, 13, "fffdf5", { rz = -7, solid = true })
	for k = 0, 4 do open:box(-5.2, 1.35 - 0, -4.4 + k * 2.2, 7, 0.12, 0.5, "a9b8ae", { rz = 7, shadow = false }) open:box(5.2, 1.35, -4.4 + k * 2.2, 7, 0.12, 0.5, "a9b8ae", { rz = -7, shadow = false }) end
	local star = open:sub(0, 11, 0):group("Beacon", { "Turn" })
	star.p.PrimaryPart = star:ball(0, 0, 0, 1.4, "ffe39e", { m = "Neon" })
	star:cone(0, 0, 0, 3, 0, 4.4, 4, "ffd98a", { m = "Neon", flat = true, shadow = false }) star:cone(0, -4.4, 0, 0.1, 3, 4.4, 4, "ffd98a", { m = "Neon", flat = true, shadow = false })
	K.light(star.p.PrimaryPart, "ffdf9e", 50, 2)
	b:mark("Top", 0, 52, -8, 10, 4, 10)
	-- books that got away, circling the tower
	local flock = T:sub(0, 38, 0):group("Flock", { "Turn" })
	flock.p:SetAttribute("Speed", 9)
	flock.p.PrimaryPart = flock:box(0, 0, 0, 0.2, 0.2, 0.2, "ffffff", { t = 1 })
	for i = 0, 8 do
		local q = flock:sub(0, 0, 0, i * 40):sub(0, math.sin(i * 1.7) * 13, 48 + (i % 3) * 6, 90):tilt(0, 0, K.rand(-14, 14))
		local up = 12 + (i % 3) * 9
		for s = -1, 1, 2 do q:box(s * 2.3, 0, 0, 4.7, 0.3, 6.4, COLS[i % 8 + 1], { rz = s * up }) q:box(s * 2.2, 0.35, 0, 4.3, 0.4, 5.8, "fffdf5", { rz = s * up, shadow = false }) end
	end
	-- book houses
	for i, h in { { 45, 8, -70 }, { 47, -18, -100 }, { -45, 8, 70 }, { -47, -18, 100 }, { -26, -47, 150 }, { 26, -47, -150 } } do
		local s = b:sub(h[1], 0, h[2], h[3])
		local c = COLS[(i * 3) % 8 + 1]
		s:box(0, 0, 0, 10, 11, 9, "f3ead0", { solid = true })
		local lid = K.shade(c, -0.05) -- an open book for a roof
		s:tri(V3.new(-7, 10.4, 6), V3.new(-7, 10.4, -6), V3.new(0, 16.6, 6), 0.9, c) s:tri(V3.new(0, 16.6, 6), V3.new(-7, 10.4, -6), V3.new(0, 16.6, -6), 0.9, c)
		s:tri(V3.new(7, 10.4, 6), V3.new(7, 10.4, -6), V3.new(0, 16.6, 6), 0.9, lid) s:tri(V3.new(0, 16.6, 6), V3.new(7, 10.4, -6), V3.new(0, 16.6, -6), 0.9, lid)
		s:tri(V3.new(-5, 11, 4.4), V3.new(5, 11, 4.4), V3.new(0, 15.6, 4.4), 0.4, "f3ead0")
		s:box(0, 0, 4.6, 3, 5.4, 0.4, K.shade(c, -0.35)) s:box(-3.2, 5.6, 4.6, 2, 2.4, 0.3, "ffdf9e", { m = "Neon" }) s:box(3.2, 5.6, 4.6, 2, 2.4, 0.3, "ffdf9e", { m = "Neon" })
	end
	-- a pencil lamp-post or two, and small piles of books
	for s = -1, 1, 2 do
		local p = b:sub(s * 29, 0, 27)
		p:cyl(0, 0, 0, 1.5, 2, "f08096", { solid = true }) p:cyl(0, 2, 0, 1.55, 1, "c9d2cc") p:cone(0, 3, 0, 1.5, 1.5, 12, 6, "f0c65a", { solid = true }) p:cone(0, 15, 0, 1.5, 0.4, 3, 6, "f3dcb4", { flat = true })
		K.light(p:ball(0, 18.6, 0, 0.9, "ffdf9e", { m = "Neon" }), "ffdf9e", 26, 1.2)
	end
	for _, p in { { -36, 30 }, { 38, 28 }, { -14, 40 }, { 30, 38 } } do
		for k = 0, 2 do book(b, p[1], k * 1.4, p[2], 6 - k * 0.6, 1.4, 4.6, COLS[(k * 3 + p[2]) % 8 + 1], K.rand(0, 180)) end
	end
	b:scatter(6, 50, 56, { { 36, 60, -30, 20 }, { -60, -36, -30, 20 }, { -36, 36, -60, -36 } }, function(x, z) b:tree(x, 0, z, K.rand(0.7, 1), "7fa05e") end)
	b:scatter(16, 40, 55, {}, function(x, z) b:flower(x, 0, z, COLS[math.floor(K.rand(1, 8.99))]) end)
	b:mark("Start", 21, 2, 17)
end
