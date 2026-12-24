-- Celestial Atlas: a brass orrery, and a path of planets climbing round it.
local V3 = require("@lune/roblox").Vector3
local K = require("../kit")

local PLANETS = {
	{ "Mercury", "Closest to the Sun, and the smallest.", 5.5, { "9b8f86", "b3a79c", "8a7f78", "a2968c" } },
	{ "Venus", "The hottest planet, under thick cloud.", 7, { "d9a35e", "e8c384", "e2b26c", "d19650" } },
	{ "Earth", "You live here.", 7.4, { "f3efe2", "4b8fb4", "6f9660", "f3efe2" } },
	{ "Mars", "Red because its dust is rusty.", 6, { "e8d4c0", "c1583a", "b14e34", "cf6d49" } },
	{ "Jupiter", "The biggest. Its red spot is a storm.", 12, { "b98d6c", "e8d2b0", "c98f68", "f0dfc3" } },
	{ "Saturn", "Its rings are mostly ice.", 10, { "cbb07c", "e6cf9b", "d9bd83", "efdeb4" } },
	{ "Uranus", "It spins on its side.", 8.4, { "8fd0d3", "a8e0e0", "9ad8da", "b9e8e6" } },
	{ "Neptune", "The windiest planet, and the furthest out.", 8.4, { "3f5fb0", "5478cc", "476abd", "6a8edb" } },
}

return function(b, place, R)
	K.seed(31)
	b:island(R, { grass = "5d6b8c", rock = { "565273", "433f60", "322f4c" } })
	-- a dark star floor
	b:cyl(0, 0, -6, 33, 0.4, "3b3a63", { solid = true })
	b:cyl(0, 0.1, -6, 31, 0.4, "2a2950", { solid = true })
	for i, r in { 14, 20, 26 } do
		for k = 0, 23 do
			local s = b:sub(0, 0, -6, k * 15 + i * 5)
			s:box(0, 0.42, r, r * 0.17, 0.14, 0.35, "d8b45e", { shadow = false })
		end
	end
	for _ = 1, 40 do
		local a, r = K.rand(0, 6.28), K.rand(8, 30)
		b:box(math.cos(a) * r, 0.42, -6 + math.sin(a) * r, 0.5, 0.14, 0.5, "f6efd8", { m = "Neon", ry = 45, shadow = false })
	end
	-- orrery: pedestal, Sun, turning arms
	b:cone(0, 0.4, -6, 7, 3, 5, 8, "b8954a", { th = 0.8, solid = true })
	b:cyl(0, 5, -6, 1.2, 13, "d8b45e", { solid = true })
	local sun = b:gem(0, 24, -6, 7.4, 10, "ffc861", { rings = 6, m = "Neon", vary = 0.1 })
	K.light(b:ball(0, 24, -6, 6.6, "ffb347", { m = "Neon" }), "ffc070", 60, 2.4)
	for i, o in { { 12, 1.2, "c1583a" }, { 17, 1.8, "4b8fb4" }, { 23, 2.6, "e6cf9b" } } do
		local arm = b:sub(0, 0, -6, i * 120):group("Arm" .. i, { "Turn" })
		arm.p.PrimaryPart = arm:cyl(0, 8 + i * 2.2, 0, 1.8, 0.8, "b8954a")
		arm:box(o[1] / 2, 8.2 + i * 2.2, 0, o[1], 0.4, 0.6, "d8b45e")
		arm:box(o[1], 8.2 + i * 2.2, 0, 0.4, 3.4, 0.4, "d8b45e")
		arm:gem(o[1], 11.6 + i * 2.2 + o[2], 0, o[2], 8, o[3])
		arm.p:SetAttribute("Speed", 34 / i)
	end
	-- telescopes and crystals
	for _, s in { { 40, 6, -50 }, { -40, 6, 50 } } do
		local t = b:sub(s[1], 0, s[2], s[3])
		t:bar(V3.new(-2, 0, 2), V3.new(0, 5, 0), 0.4, "5a4336") t:bar(V3.new(2, 0, 2), V3.new(0, 5, 0), 0.4, "5a4336") t:bar(V3.new(0, 0, -3), V3.new(0, 5, 0), 0.4, "5a4336")
		t:cyl(0, 2.4, 0, 1.1, 8, "d8b45e", { rx = 60 }) t:cyl(0, 6.2, 5.2, 1.5, 1.6, "f3efe2", { rx = 60 })
	end
	b:scatter(12, 38, 54, { { 30, 48, -4, 16 }, { -48, -30, -4, 16 }, { 8, 40, -60, -30 } }, function(x, z)
		local h, c = K.rand(4, 11), ({ "a896e8", "7fd3e0", "d6a4e6" })[math.floor(K.rand(1, 3.99))]
		b:cone(x, 0, z, 1.4, 1.1, h, 5, c, { m = "Glass", vary = 0.15 })
		b:cone(x, h, z, 1.1, 0, 2.4, 5, c, { m = "Glass", vary = 0.15 })
		b:cone(x + 1.8, 0, z + 0.8, 0.8, 0, h * 0.5, 5, c, { m = "Glass", vary = 0.15 })
	end)
	-- the climb: planets with stepping stones between, round the Sun and up
	local angle, y, way = math.rad(-62), 3, 47
	local function spot() return math.cos(angle) * way, -6 + math.sin(angle) * way end
	local function go(d) angle -= d / way end
	local first = true
	for i, p in PLANETS do
		local r = p[3]
		local flat = r * 0.62 -- the flat top you land on
		if not first then
			go(6 + 2.6) y += 3
			for _ = 1, 2 do
				local x, z = spot()
				b:gem(x, y - 1.7, z, 3.4, 6, "77728f", { rings = 3, vary = 0.12 })
				b:cyl(x, y - 0.6, z, 2.7, 0.6, "8f8aa8", { solid = true })
				go(2.6 + 6 + 2.6) y += 3
			end
			go(flat - 2.6)
		end
		first = false
		local x, z = spot()
		local cy = y - r * 0.78
		b:gem(x, cy, z, r, 10, p[4][2], { rings = 7, vary = 0.05, bands = { p[4][1], p[4][2], p[4][3], p[4][4], p[4][3], p[4][2], p[4][1] } })
		b:cyl(x, y - 0.8, z, flat, 0.8, p[4][2], { solid = true })
		b:cyl(x, y - 0.7, z, flat * 0.8, 0.75, K.shade(p[4][2], 0.25), { solid = true })
		if i == 5 then b:gem(x + 6, cy - 1, z + 8.6, 2.6, 7, "c1583a", { rings = 3 }) end
		if i == 6 then
			for k = 0, 27 do
				local s = b:sub(x, cy, z, k * 360 / 28)
				s:box(0, -0.2, r + 4.4, 3.4, 0.4, 5, K.vary("e8d8b0", 0.1), { t = 0.15, shadow = false })
			end
		end
		b:mark("Planet" .. i, x, y, z, 2, 2, 2, { Title = p[1], Fact = p[2], Radius = flat })
		go(flat)
	end
	b:mark("Start", 14, 2, 22)
	b:mark("Way", 24, 1, -30)
end
