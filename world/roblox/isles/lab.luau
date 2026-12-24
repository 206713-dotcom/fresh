-- Fresh Practical: a flask as tall as a house, under a tap.
local V3 = require("@lune/roblox").Vector3
local K = require("../kit")

return function(b, place, R)
	K.seed(51)
	b:island(R, { grass = "7fae7c", rock = { "7a6a5a", "55605c", "3b4a4b" } })
	-- tiled floor
	for x = -4, 4 do for z = -5, 3 do
		if math.abs(x) + math.abs(z + 1) < 8 then b:box(x * 8, 0, z * 8, 7.7, 0.3, 7.7, (x + z) % 2 == 0 and "e6ede2" or "c9dbcf", { solid = true, shadow = false }) end
	end end
	-- the stand
	b:box(0, 0.3, -20, 30, 1.6, 22, "3c4f4b", { solid = true })
	b:box(0, 1.9, -20, 27, 0.5, 19, "2b3b38", { solid = true })
	b:box(-15, 0.3, -28, 2, 62, 2, "aab6b2", { solid = true })
	b:box(-7, 53, -24, 17, 1.6, 1.6, "aab6b2", { ry = -28 })
	b:box(-15, 52, -28, 3.6, 3.6, 3.6, "ee8f6b")
	-- the flask: twelve slices of liquid inside glass (the player's own screen fills it)
	local f = b:sub(0, 2.4, -20):group("Flask")
	for i = 1, 12 do
		local r = 12.4 - (i - 1) * 0.72
		f:cyl(0, 0.4 + (i - 1) * 1.7, 0, r, 1.72, "e8f4ee", { m = "Glass", t = i <= 4 and 0.25 or 1, n = "Fill" .. i, shadow = false })
	end
	f:cone(0, 0, 0, 13.4, 4.2, 22, 14, "dff5ee", { m = "Glass", t = 0.72, flat = true, shadow = false, th = 0.35 })
	f:cone(0, 22, 0, 4.2, 4.2, 9, 14, "dff5ee", { m = "Glass", t = 0.68, flat = true, shadow = false, th = 0.35 })
	f:cone(0, 31, 0, 4.2, 5.4, 1.2, 14, "dff5ee", { m = "Glass", t = 0.4, flat = true, th = 0.5 })
	f:cyl(0, -0.1, 0, 13.5, 0.5, "cfeee4", { m = "Glass", t = 0.3 })
	for i = 1, 5 do f:box(-0.4, 2 + i * 3.2, 12.1 - i * 1.32, i % 2 == 0 and 3 or 5, 0.35, 0.3, "fffdf5", { rx = -23, m = "Neon", shadow = false }) end
	-- the burette and its tap
	local t = b:sub(0, 0, -20)
	t:cone(0, 41, 0, 2.2, 2.2, 23, 10, "dff5ee", { m = "Glass", t = 0.6, flat = true, shadow = false })
	t:cyl(0, 41.4, 0, 1.8, 18, "f59ac0", { t = 0.1, shadow = false })
	t:cone(0, 38.6, 0, 0.7, 2.2, 2.6, 10, "dff5ee", { m = "Glass", t = 0.4, flat = true })
	t:cyl(0, 37, 0, 0.9, 2, "3c4f4b") t:box(0, 37.6, 0, 5, 0.9, 0.9, "ee8f6b", { n = "Tap" })
	t:cyl(0, 4, 0, 0.45, 33, "f59ac0", { n = "Stream", t = 1, m = "Neon", shadow = false })
	-- benches with smaller glassware
	for s = -1, 1, 2 do
		local d = b:sub(s * 37, 0, -14, s * -90)
		d:box(0, 0, 0, 30, 5, 8, "f3efe2", { solid = true }) d:box(0, 5, 0, 31, 0.8, 9, "3c4f4b", { solid = true })
		for i = -1, 1 do d:box(i * 9.6, 1, 4.1, 8.4, 3.2, 0.3, "b9d9c8") d:box(i * 9.6, 3.2, 4.4, 2.4, 0.4, 0.4, "3c4f4b") end
		local cols = { "7fd3e0", "f6bb83", "a896e8", "f08096", "7fd6a4" }
		for i = 1, 5 do
			local x, c = -12.5 + i * 4.2, cols[i]
			if i % 2 == 1 then
				d:cone(x, 5.8, 0, 1.9, 0.7, 3.4, 8, "e6faf4", { m = "Glass", t = 0.6, flat = true, shadow = false }) d:cone(x, 5.9, 0, 1.7, 1.1, 1.8, 8, c, { flat = true }) d:cyl(x, 9.2, 0, 0.7, 1.6, "e6faf4", { m = "Glass", t = 0.5 })
			else
				d:cyl(x, 5.8, 0, 1.5, 3.6, "e6faf4", { m = "Glass", t = 0.6, shadow = false }) d:cyl(x, 5.9, 0, 1.3, 2.2, c)
			end
		end
		-- burner
		d:cyl(13, 5.8, 0, 1.2, 0.6, "3c4f4b") d:cyl(13, 6.4, 0, 0.45, 3, "aab6b2")
		local fl = d:cone(13, 9.4, 0, 0.7, 0, 3, 6, s == 1 and "7fb6ff" or "ffb45c", { m = "Neon", flat = true, shadow = false })
	end
	-- a strand of DNA as tall as the flask
	local dna = b:sub(-40, 0, 30):group("Strand", { "Turn" })
	dna.p:SetAttribute("Speed", 14)
	dna.p.PrimaryPart = dna:cyl(0, 0, 0, 5, 1, "3c4f4b", { solid = true })
	for i = 0, 20 do
		local a, y = i * 0.42, 2.6 + i * 1.7
		local p, q = V3.new(math.cos(a) * 4.2, y, math.sin(a) * 4.2), V3.new(-math.cos(a) * 4.2, y, -math.sin(a) * 4.2)
		dna:ball(p.X, p.Y, p.Z, 1.15, "7fd3e0") dna:ball(q.X, q.Y, q.Z, 1.15, "f08096")
		local pair = i % 2 == 0 and { "f6bb83", "a896e8" } or { "7fd6a4", "f6e07a" }
		dna:bar(p, V3.new(0, y, 0), 0.6, pair[1], { shadow = false }) dna:bar(V3.new(0, y, 0), q, 0.6, pair[2], { shadow = false })
	end
	-- periodic tiles along the back
	local E = { { "H", "f6bb83" }, { "Li", "f08096" }, { "C", "a7b5ad" }, { "N", "7fb6e8" }, { "O", "7fd3e0" }, { "Na", "f08096" }, { "Cl", "7fd6a4" }, { "Fe", "d8b45e" }, { "Cu", "ee8f6b" } }
	for i, e in E do
		local a = (i - 5) * 11
		local s = b:sub(0, 0, -4, a)
		local tile = s:box(0, 0, -47, 8, 8 + (i % 3) * 2, 2.4, e[2], { solid = true, ry = 0 })
		K.words(tile, "Back", { { e[1], 0.14, 0.84, "13241f" } })
	end
	b:scatter(8, 44, 54, { { -52, -30, 18, 42 }, { -44, 44, -60, -36 }, { -46, -30, -32, 4 }, { 30, 46, -32, 4 } }, function(x, z) b:tree(x, 0, z, K.rand(0.8, 1.1), "8fc08a") end)
	b:scatter(14, 40, 55, { { -46, -30, -32, 4 }, { 30, 46, -32, 4 } }, function(x, z) b:tuft(x, 0, z) end)
	b:mark("Start", 0, 2.4, 12)
end
