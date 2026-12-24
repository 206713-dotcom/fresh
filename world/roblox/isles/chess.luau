-- Chess Club: a full board to stand on and pieces taller than you.
local V3 = require("@lune/roblox").Vector3
local K = require("../kit")
local LIGHT, DARK = "f3e4c2", "6d4a37"

local P = {}
local function base(b, c) b:cone(0, 0, 0, 4, 3.6, 1.4, 9, c, { solid = true, vary = 0.03, th = 0.8 }) b:cyl(0, 1.2, 0, 3.7, 0.4, c) b:cone(0, 1.6, 0, 3.2, 2.3, 1.4, 9, c, { vary = 0.03 }) end
function P.pawn(b, c) base(b, c) b:cone(0, 3, 0, 2.2, 1.2, 4.4, 8, c, { vary = 0.04 }) b:cyl(0, 7.2, 0, 1.9, 0.6, c) b:gem(0, 9.4, 0, 2.1, 8, c, { rings = 4, vary = 0.04 }) end
function P.rook(b, c) base(b, c) b:cone(0, 3, 0, 2.4, 2, 6.4, 8, c, { vary = 0.04 }) b:cone(0, 9.4, 0, 2, 3, 1.2, 8, c, { vary = 0.04 }) b:cyl(0, 10.4, 0, 2.9, 1.2, c)
	for i = 0, 5 do b:sub(0, 0, 0, i * 60):box(0, 11.6, 2.4, 1.6, 1.4, 1.1, c) end end
function P.bishop(b, c) base(b, c) b:cone(0, 3, 0, 2.2, 1.2, 6.6, 8, c, { vary = 0.04 }) b:cyl(0, 9.4, 0, 2.1, 0.6, c) b:gem(0, 12, 0, 2.1, 8, c, { rings = 4, vary = 0.04 }) b:cone(0, 13.4, 0, 1.6, 0, 2.6, 9, c, { vary = 0.04 }) b:ball(0, 16.2, 0, 0.5, c) end
function P.queen(b, c) base(b, c) b:cone(0, 3, 0, 2.4, 1.3, 9, 8, c, { vary = 0.04 }) b:cyl(0, 11.8, 0, 2.2, 0.7, c) b:cone(0, 12.4, 0, 1.4, 2.6, 3, 8, c, { vary = 0.05 })
	for i = 0, 7 do b:sub(0, 0, 0, i * 45):ball(0, 15.8, 2.4, 0.5, "f0c65a", { m = "Neon" }) end b:ball(0, 16, 0, 1, c) end
function P.king(b, c) base(b, c) b:cone(0, 3, 0, 2.5, 1.5, 10, 8, c, { vary = 0.04 }) b:cyl(0, 12.8, 0, 2.4, 0.7, c) b:cone(0, 13.4, 0, 1.6, 2.4, 3, 8, c, { vary = 0.05 }) b:cone(0, 16.4, 0, 2.4, 0.4, 1.4, 8, c) b:box(0, 17.4, 0, 0.7, 3.4, 0.7, "f0c65a") b:box(0, 18.8, 0, 2.4, 0.7, 0.7, "f0c65a") end
-- the knight, facing -x: a flat outline with thickness, so the head reads from far away
function P.knight(b, c)
	base(b, c)
	local pts = { { 2.4, 3 }, { -2.2, 3 }, { -1.6, 6 }, { 0.2, 8.2 }, { -2.8, 7.6 }, { -4, 8.8 }, { -3.6, 10.4 }, { -1.4, 12.6 }, { -0.6, 15 }, { 0.8, 13.2 }, { 2.6, 11.4 }, { 3.4, 8.2 }, { 3, 5 } }
	-- filled as a fan from a point inside the neck
	local mid = { 1.2, 9.2 }
	for i = 1, #pts do
		local p, q = pts[i], pts[i % #pts + 1]
		b:tri(V3.new(mid[1], mid[2], 0), V3.new(p[1], p[2], 0), V3.new(q[1], q[2], 0), 2.8, K.vary(c, 0.04))
	end
	b:tri(V3.new(0.6, 8, 0), V3.new(0, 11.8, 0), V3.new(2.6, 9, 0), 3.4, K.shade(c, -0.12)) -- cheek
	for i = 0, 4 do b:box(2.2 + math.sin(i) * 0.2 + (i < 3 and i * 0.3 or 0.9), 12.4 - i * 1.9, 0, 1.7, 1.6, 1.2, K.shade(c, -0.25), { rz = -30 }) end -- mane
	b:box(-1.4, 10.6, 0, 0.8, 0.8, 3.1, "12302a") b:box(-3.4, 8.6, 0, 0.5, 0.5, 2.9, "12302a")
end

return function(b, place, R)
	K.seed(81)
	b:island(R + 2, { grass = "7f9e66", rock = { "8a6a50", "664d40", "473a37" } })
	b:box(0, 0, -8, 69, 1, 69, "4a3228", { solid = true })
	b:box(0, 0.2, -8, 66.6, 1, 66.6, "d8b45e", { solid = true })
	for s = 1, 64 do
		local x, y = (s - 1) % 8, (s - 1) // 8
		b:box(-28 + x * 8, 0.6, 20 - y * 8, 7.9, 0.9, 7.9, (x + y) % 2 == 0 and DARK or LIGHT, { solid = true, n = "Sq" .. s, shadow = false })
	end
	-- pieces round the edge
	local function put(kind, x, z, ry, s, c)
		local g = b:sub(x, 0, z, ry)
		P[kind](g, c)
	end
	put("rook", -30, -49, 0, 1, DARK) put("queen", -12, -52, 0, 1, DARK) put("king", 12, -52, 0, 1, DARK) put("bishop", 30, -49, 0, 1, DARK)
	put("pawn", -42, -34, 0, 1, DARK) put("pawn", 42, -34, 0, 1, DARK) put("pawn", -43, 8, 0, 1, LIGHT) put("pawn", 43, 8, 0, 1, LIGHT) put("bishop", 44, -12, 0, 1, LIGHT) put("rook", -44, -12, 0, 1, LIGHT)
	put("knight", -26, 38, -40, 1, LIGHT) put("knight", 26, 38, 220, 1, DARK)
	-- the great knight behind them all
	local big = b:sub(0, 0, -46)
	big:cyl(0, 0, -6, 9, 2, "4a3228", { solid = true })
	local k = require("@lune/roblox").Instance.new("Model")
	k.Name, k.Parent = "GreatKnight", b.p
	local foot = big.cf * require("@lune/roblox").CFrame.new(0, 2, -6)
	P.knight(K.at(k, foot), "f6e7c4")
	K.grow(k, foot, 2.6)
	-- chess clock by the way in
	local c = b:sub(-40, 0, 26, 40)
	c:box(0, 0, 0, 14, 8, 5, "8a5f45", { solid = true })
	for s = -1, 1, 2 do c:cyl(s * 3.4, 1.2, 2.4, 2.7, 0.4, "fffdf5", { rx = 90 }) c:box(s * 3.4, 3.8, 2.8, 0.3, 2, 0.2, "12302a") c:box(s * 3.4 + 0.6, 3.7, 2.8, 1.4, 0.3, 0.2, "12302a") c:cyl(s * 3.4, 8, 0, 0.9, s == 1 and 0.6 or 1.2, "ee8f6b") end
	b:scatter(5, 50, 57, { { -50, 50, -60, 14 }, { -30, 30, 0, 60 } }, function(x, z) b:tree(x, 0, z, K.rand(0.8, 1.1)) end)
	b:scatter(18, 46, 58, { { -40, 40, -48, 30 } }, function(x, z) b:tuft(x, 0, z) end)
	b:lamp(-13, 0, 42) b:lamp(13, 0, 42)
	-- the star to reach
	local star = b:sub(0, 9, -8):group("Star", { "Turn" })
	star.p.PrimaryPart = star:ball(0, 0, 0, 1, "ffe39e", { m = "Neon" })
	star:cone(0, 0, 0, 2, 0, 3, 4, "ffd98a", { m = "Neon", flat = true, shadow = false }) star:cone(0, -3, 0, 0.1, 2, 3, 4, "ffd98a", { m = "Neon", flat = true, shadow = false })
	b:mark("Start", 0, 4, 20)
end
