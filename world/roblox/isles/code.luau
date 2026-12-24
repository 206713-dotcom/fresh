-- PyQuest: a computer you can walk up to, its keys as stepping stones, and the robot's board.
local V3 = require("@lune/roblox").Vector3
local K = require("../kit")

return function(b, place, R)
	K.seed(71)
	b:island(R, { top = "Concrete", grass = "6b86a8", rock = { "5a5f7c", "474a66", "33354f" } })
	-- glowing tracks in the ground, like a circuit board
	for i = 0, 11 do
		local s = b:sub(0, 0, -4, i * 30 + 15)
		s:box(0, 0, 40, 0.7, 0.16, 22, "7fe0f0", { m = "Neon", shadow = false }) s:cyl(0, 0, 51, 1.3, 0.2, "7fe0f0", { m = "Neon", shadow = false })
	end
	-- the monitor
	b:box(0, 0, -40, 22, 1.6, 12, "e6e0cf", { solid = true }) b:box(0, 1.6, -41, 8, 5, 5, "d3ccb8", { solid = true })
	b:box(0, 6, -41, 48, 34, 9, "e6e0cf", { solid = true }) b:box(0, 7.6, -46, 38, 29, 7, "d3ccb8", { solid = true })
	b:box(0, 9.4, -36.3, 42, 27, 0.8, "3a4152") 
	local scr = b:box(0, 10.4, -36, 40, 25, 0.8, "10203f", { n = "Screen" })
	K.words(scr, "Back", {
		{ "robot.py", 0.03, 0.12, "8fb0ff", font = "code", align = "Left", name = "File" },
		{ "robot.forward()\nrobot.forward()\nrobot.right()\nrobot.forward()", 0.17, 0.72, "b7f5c0", font = "code", align = "Left", name = "Code" },
		{ "Give the robot its steps", 0.8, 0.94, "ffd98a", font = "bold", align = "Left", name = "Note" },
	})
	b:box(20, 7.2, -36.2, 2, 1, 0.6, "7fe08c", { m = "Neon" })
	K.light(scr, "8fb0ff", 50, 1.2)
	b:box(-19, 40, -41, 5, 3, 5, "e39a68", { ry = 20 }) b:tuft(-19, 43, -41, "7fd68c") b:tuft(-18, 43, -41, "7fd68c") b:tuft(-20, 43, -40, "7fd68c")
	-- a snake made of blocks climbs the side, in Python's blue and yellow
	for i = 0, 15 do
		local a = i * 0.62
		b:box(28 + math.sin(a) * 2.6, 1 + i * 2.5, -40 + math.cos(a) * 3.4, 4.4, 3.4, 4.4, i % 2 == 0 and "4b7fc4" or "f0c65a", { ry = math.deg(a) })
	end
	b:box(27, 41.5, -36, 6.4, 4.4, 7.4, "4b7fc4") b:box(24.8, 44.6, -33.4, 1.4, 1.4, 1.4, "fffdf5") b:box(29.2, 44.6, -33.4, 1.4, 1.4, 1.4, "fffdf5")
	b:box(24.8, 44.9, -32.6, 0.8, 0.8, 0.5, "12203f") b:box(29.2, 44.9, -32.6, 0.8, 0.8, 0.5, "12203f") b:box(27, 42, -31.6, 1, 0.4, 2.4, "f08096")
	-- the robot's board: 6 by 6
	b:box(0, 0, -4, 48, 1, 48, "2c3553", { solid = true })
	b:box(0, 0.2, -4, 45.4, 1, 45.4, "3c4870", { solid = true })
	for x = 1, 6 do for y = 1, 6 do
		b:box(-26.25 + x * 7.5, 0.6, -4 + 26.25 - y * 7.5, 7, 0.9, 7, (x + y) % 2 == 0 and "aebde4" or "93a5d4", { solid = true, n = ("Tile_%d_%d"):format(x, y) })
	end end
	-- the robot itself: its middle is where its feet are
	local r = b:sub(-26.25 + 2 * 7.5, 1.5, -4 + 26.25 - 7.5):group("Robot")
	r.p.PrimaryPart = r:box(0, 0, 0, 1, 0.2, 1, "3a4152", { t = 1, n = "Feet" })
	r:cyl(-1.6, 0, 0, 1, 1.4, "3a4152", {}) r:cyl(1.6, 0, 0, 1, 1.4, "3a4152", {})
	r:box(0, 1.2, 0, 4.6, 3.4, 3.8, "f6efd8") r:box(0, 2, -2, 2.6, 1.6, 0.3, "ee8f6b", { m = "Neon" })
	r:box(0, 4.8, 0, 1.2, 0.6, 1.2, "3a4152") r:box(0, 5.3, 0, 4, 2.8, 3.4, "f6efd8") r:box(0, 5.8, -1.75, 3.2, 1.7, 0.3, "12203f")
	r:box(-0.8, 6.3, -1.95, 0.7, 0.8, 0.2, "7fe0f0", { m = "Neon" }) r:box(0.8, 6.3, -1.95, 0.7, 0.8, 0.2, "7fe0f0", { m = "Neon" })
	r:box(0, 8.1, 0, 0.25, 1.4, 0.25, "3a4152") r:ball(0, 9.8, 0, 0.5, "ee8f6b", { m = "Neon" })
	r:box(-2.8, 1.8, 0, 0.9, 2.6, 1.2, "93a5d4") r:box(2.8, 1.8, 0, 0.9, 2.6, 1.2, "93a5d4")
	-- the battery it is looking for
	local g = b:sub(-26.25 + 2 * 7.5, 1.5, -4 + 26.25 - 4 * 7.5):group("Battery")
	g.p.PrimaryPart = g:box(0, 0, 0, 1, 0.2, 1, "3a4152", { t = 1, n = "Feet" })
	g:cyl(0, 1, 0, 1.7, 3.6, "7fe08c", { m = "Neon" }) g:cyl(0, 0.6, 0, 1.8, 0.8, "3a4152") g:cyl(0, 4.4, 0, 1.8, 0.6, "3a4152") g:cyl(0, 5, 0, 0.7, 0.7, "d8d2bf")
	for i = 1, 6 do -- walls, moved into place by each level
		local w = b:sub(0, -60, 0):group("Wall" .. i)
		w.p.PrimaryPart = w:box(0, 0, 0, 1, 0.2, 1, "3a4152", { t = 1, n = "Feet" })
		w:box(0, 0, 0, 5.8, 4.4, 5.8, "ee8f6b") w:box(0, 4.4, 0, 6.2, 0.6, 6.2, "c96a48")
	end
	-- key caps
	for i, k in { { -34, 20, "{ }", "f6bb83", 20 }, { 35, 22, "#", "7fe08c", -24 }, { -38, -12, "if", "a896e8", 60 }, { 40, -6, "for", "f08096", -70 } } do
		local s = b:sub(k[1], 0, k[2], k[5])
		s:box(0, 0, 0, 8.6, 5, 8.6, K.shade(k[4], -0.25), { solid = true }) 
		local top = s:box(0, 5, 0, 7.4, 1.2, 7.4, k[4], { solid = true })
		local face = s:box(0, 0.8, 4.35, 7, 3.6, 0.2, k[4]) K.words(face, "Back", { { k[3], 0.05, 0.95, "13241f", font = "code" } })
	end
	b:scatter(7, 48, 55, { { -30, 40, -60, -30 } }, function(x, z) b:pine(x, 0, z, K.rand(0.7, 1), "5f8fb0") end)
	b:mark("Start", 0, 2.4, 25)
end
