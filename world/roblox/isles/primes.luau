-- Fresh Beyond: a bridge of numbers out to an observatory.
local V3 = require("@lune/roblox").Vector3
local K = require("../kit")

return function(b, place, R)
	K.seed(91)
	b:island(R - 6, { grass = "6c8f78", rock = { "6f6a78", "565165", "3b3850" } })
	b:cyl(0, 0, -4, 28, 0.3, "d9d2bf", { solid = true })
	-- the Fibonacci squares set in the floor (1, 1, 2, 3, 5, 8, 13), each on the long side of the ones before
	local k, x0, z0, x1, z1 = 2.05, 0, 0, 1, 1
	local squares, side = { { 0, 0, 1 } }, { 1, 2, 3, 5, 8, 13 }
	for i, n in side do
		local turn = i % 4
		if turn == 1 then table.insert(squares, { x1, z0, n }) x1 += n
		elseif turn == 2 then table.insert(squares, { x0, z1, n }) z1 += n
		elseif turn == 3 then table.insert(squares, { x0 - n, z0, n }) x0 -= n
		else table.insert(squares, { x0, z0 - n, n }) z0 -= n end
	end
	local tints = { "f3e4b8", "efd9a0", "e9cfe0", "cfc3ee", "b9c8ee", "bfe0d6", "f0c9a8" }
	for i, q in squares do
		local cx, cz = (q[1] + q[3] / 2 - (x0 + x1) / 2) * k, (q[2] + q[3] / 2 - (z0 + z1) / 2) * k - 4
		b:box(cx, 0.24, cz, q[3] * k, 0.12, q[3] * k, "8f6f34", { shadow = false })
		b:box(cx, 0.28, cz, q[3] * k - 0.5, 0.14, q[3] * k - 0.5, tints[i], { shadow = false })
	end
	-- a knot of light over it: the trefoil, the simplest knot that cannot be undone
	local knot = b:sub(0, 27, -4):group("Knot", { "Turn" })
	knot.p:SetAttribute("Speed", 12)
	knot.p.PrimaryPart = knot:box(0, 0, 0, 0.2, 0.2, 0.2, "ffffff", { t = 1 })
	local function at(t) return V3.new((math.sin(t) + 2 * math.sin(2 * t)) * 4.1, (math.cos(t) - 2 * math.cos(2 * t)) * 4.1, -math.sin(3 * t) * 4.1) end
	for i = 0, 59 do
		local t = i / 60 * math.pi * 2
		knot:bar(at(t), at(t + math.pi / 28), 1.5, K.shade("ffc94f", 0.25 + 0.25 * math.sin(t * 3)), { m = i % 2 == 0 and "Neon" or "Foil" })
	end
	K.light(knot.p.PrimaryPart, "ffd36b", 50, 2)
	-- pillars with symbols
	for i, s in { { -30, 20, "π" }, { 30, 20, "∞" }, { -38, -6, "Σ" }, { 38, -6, "∫" }, { -28, -32, "ζ" }, { 28, -32, "√" } } do
		local p = b:sub(s[1], 0, s[2], math.deg(math.atan2(s[1], s[2])) + 180)
		p:box(0, 0, 0, 7, 1.4, 7, "d9d2bf", { solid = true }) p:cone(0, 1.4, 0, 2.6, 2.2, 13, 8, "f3efe2", { solid = true, vary = 0.04 }) p:box(0, 14.4, 0, 7, 1.2, 7, "d9d2bf")
		local cube = p:box(0, 15.6, 0, 6, 6, 6, "2f2c4c") 
		for _, f in { "Front", "Back", "Left", "Right" } do K.words(cube, f, { { s[3], 0.08, 0.92, "f6d98a", font = "say" } }) end
	end
	-- the bridge: twelve rows of three
	for r = 1, 12 do
		for c = 1, 3 do
			local x, z = (c - 2) * 11, -R - 4 - (r - 1) * 10.5
			local tile = b:sub(x, 1 + r * 0.6, z):group(("Tile_%d_%d"):format(r, c))
			local top = tile:box(0, -1.4, 0, 9, 1.4, 7.6, c == 2 and "cfc3ee" or "bdb0e2", { solid = true, n = "Top" })
			tile.p.PrimaryPart = top
			tile:box(0, -2, 0, 7.4, 0.7, 6, "6b5fa0")
			K.words(top, "Top", { { "?", 0.06, 0.94, "2a2350", name = "Text" } }, { pps = 30 })
		end
	end
	for r = 0, 11 do for s = -1, 1, 2 do
		if r % 2 == 0 then
			local g = b:gem(s * 21, 7 + r * 0.6, -R - 4 - r * 10.5, 1.5, 6, "ffe39e", { rings = 3, m = "Neon", flat = true, shadow = false })
			K.light(b:ball(s * 21, 7 + r * 0.6, -R - 4 - r * 10.5, 0.7, "ffe39e", { m = "Neon" }), "ffdf9e", 24, 1)
		end
	end end
	b:box(0, -0.4, -R + 3, 34, 1.4, 6, "b8954a", { solid = true })
	-- the observatory on its own island
	local far = -R - 4 - 11 * 10.5 - 38
	local o = b:sub(0, 8, far)
	o:island(34, { grass = "7c7a9c", rock = { "6f6a78", "565165", "3b3850" }, n = 11 })
	o:cone(0, 0, -8, 18, 17, 11, 12, "f3efe2", { th = 1.2, solid = true, vary = 0.03 }) o:cyl(0, 10.6, -8, 18.4, 1.2, "b8954a", { solid = true })
	o:cone(0, 11.6, -8, 17, 14.4, 7, 12, "5f5a96", { th = 0.8, vary = 0.06 }) o:cone(0, 18.6, -8, 14.4, 8.4, 5.4, 12, "6a65a4", { th = 0.8, vary = 0.06 }) o:cone(0, 24, -8, 8.4, 0, 2.6, 12, "7671b2", { th = 0.8, vary = 0.06 })
	o:box(0, 12, 6.4, 5, 10, 3, "1b1936", { rx = -24 })
	o:bar(V3.new(0, 15, -8), V3.new(0, 27, 14), 3.2, "f3efe2") o:bar(V3.new(0, 26.4, 13), V3.new(0, 29, 17.4), 4.2, "d8b45e")
	o:box(0, 0, 9, 7, 8.4, 3, "b8954a", { solid = true }) o:box(0, 0, 9.6, 5, 7.4, 2.8, "1b1936")
	for s = -1, 1, 2 do o:lamp(s * 9, 0, 16) o:box(s * 9, 4, 8.6, 3, 4, 0.8, "ffdf9e", { m = "Neon", ry = s * 28 }) o:pine(s * 24, 0, -4, 0.9, "4f6f78") o:pine(s * 21, 0, 12, 0.7, "4f6f78") end
	b:mark("End", 0, 11, far + 24, 24, 8, 12)
	b:scatter(8, 40, 50, { { -18, 18, -60, -40 } }, function(x, z) b:pine(x, 0, z, K.rand(0.7, 1.1), "4f7f70") end)
	b:scatter(12, 34, 50, { { -18, 18, -60, -36 } }, function(x, z) b:flower(x, 0, z, K.rand() < 0.5 and "c3b2ee" or "ffe39e") end)
	b:mark("Start", 0, 2, -R + 12)
end
