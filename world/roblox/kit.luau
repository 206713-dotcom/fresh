-- The building kit: draws Fresh World out of plain Roblox parts, so nothing has to be uploaded.
-- Runs outside Roblox (see build.luau). Every builder works in its own place's space: y is up, +z faces the plaza.
local roblox = require("@lune/roblox")
local Instance, Vector3, CFrame, Color3, Enum, UDim2, Vector2 =
	roblox.Instance, roblox.Vector3, roblox.CFrame, roblox.Color3, roblox.Enum, roblox.UDim2, roblox.Vector2
local NumberSequence, NumberSequenceKeypoint, NumberRange, ColorSequence = roblox.NumberSequence, roblox.NumberSequenceKeypoint, roblox.NumberRange, roblox.ColorSequence

local Kit = {}
local seed = 7
function Kit.seed(n) seed = n end
local function rand(a, b)
	seed = (seed * 16807) % 2147483647
	return (a or 0) + ((b or 1) - (a or 0)) * (seed / 2147483647)
end
Kit.rand = rand

function Kit.rgb(hex)
	return Color3.fromRGB(tonumber(hex:sub(1, 2), 16), tonumber(hex:sub(3, 4), 16), tonumber(hex:sub(5, 6), 16))
end
local function hue(c) return type(c) == "string" and Kit.rgb(c) or c end
function Kit.shade(c, by) -- by: -1 (black) to 1 (white)
	c = hue(c)
	return c:Lerp(by < 0 and Color3.new(0, 0, 0) or Color3.new(1, 1, 1), math.abs(by))
end
function Kit.vary(c, by) return Kit.shade(c, rand(-by, by)) end

local B = {}
B.__index = B
function Kit.at(parent, cf) return setmetatable({ p = parent, cf = cf or CFrame.new() }, B) end
function B:sub(x, y, z, ry) return Kit.at(self.p, self.cf * CFrame.new(x, y, z) * CFrame.Angles(0, math.rad(ry or 0), 0)) end
function B:tilt(rx, ry, rz) return Kit.at(self.p, self.cf * CFrame.Angles(math.rad(rx), math.rad(ry), math.rad(rz))) end
function B:group(name, tags)
	local m = Instance.new("Model")
	m.Name = name
	m.Parent = self.p
	for _, t in tags or {} do m:AddTag(t) end
	return Kit.at(m, self.cf)
end

local CLASS = { Wedge = "WedgePart" }
-- these colours are always the same stuff, so it looks like it: bark, planks, iron, stone
local STUFF = { ["5a4336"] = "Wood", ["6a4d3b"] = "Wood", ["8a5f45"] = "WoodPlanks", ["9b7452"] = "WoodPlanks", ["8a6547"] = "WoodPlanks", ["2b3f39"] = "Metal", ["8d9489"] = "Slate", ["c9d2cc"] = "Metal", ["aab6b2"] = "Metal", ["b8954a"] = "Metal", ["d8b45e"] = "Metal", ["f3efe2"] = "SmoothPlastic", ["3c4f4b"] = "Metal" }
-- o: solid (can be stood on; off by default), m (material), t (see-through), n (name), rx ry rz (degrees), shadow, tag, attr
local function make(self, shape, cf, size, colour, o)
	o = o or {}
	local part = Instance.new(CLASS[shape] or "Part")
	if shape == "Ball" then part.Shape = Enum.PartType.Ball elseif shape == "Cylinder" then part.Shape = Enum.PartType.Cylinder end
	part.Name = o.n or shape
	part.Anchored = true
	part.Size = size
	part.CFrame = cf
	part.Color = hue(colour)
	part.Material = Enum.Material[o.m or STUFF[colour] or "SmoothPlastic"]
	part.Transparency = o.t or 0
	part.Reflectance = o.refl or 0
	part.TopSurface = Enum.SurfaceType.Smooth
	part.BottomSurface = Enum.SurfaceType.Smooth
	part.CanCollide = o.solid == true
	part.CanTouch = false
	part.CanQuery = o.solid == true or o.query == true
	local big = math.max(size.X, size.Y, size.Z)
	part.CastShadow = if o.shadow ~= nil then o.shadow else (o.m ~= "Neon" and (o.t or 0) < 0.3 and big > 1.6)
	for k, v in o.attr or {} do part:SetAttribute(k, v) end
	if o.tag then part:AddTag(o.tag) end
	part.Parent = self.p
	return part
end
local function turn(o)
	if not o or not (o.rx or o.ry or o.rz) then return CFrame.new() end
	return CFrame.Angles(0, math.rad(o.ry or 0), 0) * CFrame.Angles(math.rad(o.rx or 0), 0, math.rad(o.rz or 0))
end
-- x, y, z: the middle of the bottom
function B:box(x, y, z, w, h, d, c, o) return make(self, "Block", self.cf * CFrame.new(x, y + h / 2, z) * turn(o), Vector3.new(w, h, d), c, o) end
function B:cyl(x, y, z, r, h, c, o) return make(self, "Cylinder", self.cf * CFrame.new(x, y + h / 2, z) * turn(o) * CFrame.Angles(0, 0, math.pi / 2), Vector3.new(h, r * 2, r * 2), c, o) end
function B:ball(x, y, z, r, c, o) return make(self, "Ball", self.cf * CFrame.new(x, y, z), Vector3.new(r * 2, r * 2, r * 2), c, o) end
-- a smooth egg shape: x, y, z is its middle
function B:blob(x, y, z, w, h, d, c, o)
	local p = make(self, "Block", self.cf * CFrame.new(x, y, z) * turn(o), Vector3.new(w, h, d), c, o)
	local mesh = Instance.new("SpecialMesh")
	mesh.MeshType = Enum.MeshType.Sphere
	mesh.Parent = p
	return p
end
-- a ramp: tall at +z, nothing at -z
function B:wedge(x, y, z, w, h, d, c, o) return make(self, "Wedge", self.cf * CFrame.new(x, y + h / 2, z) * turn(o), Vector3.new(w, h, d), c, o) end
-- a bar from one point to another
function B:bar(a, b, th, c, o)
	local A, Z = self.cf * a, self.cf * b
	return make(self, "Block", CFrame.lookAt((A + Z) / 2, Z, math.abs((Z - A).Unit.Y) > 0.99 and Vector3.new(1, 0, 0) or Vector3.new(0, 1, 0)), Vector3.new(th, th, (Z - A).Magnitude), c, o)
end
-- any triangle, out of two wedges back to back
function B:tri(a, b, c, th, colour, o)
	a, b, c = self.cf * a, self.cf * b, self.cf * c
	local ab, ac, bc = b - a, c - a, c - b
	local abd, acd, bcd = ab:Dot(ab), ac:Dot(ac), bc:Dot(bc)
	if abd > acd and abd > bcd then c, a = a, c elseif acd > bcd and acd > abd then a, b = b, a end
	ab, ac, bc = b - a, c - a, c - b
	local right = ac:Cross(ab).Unit
	local up, back = bc:Cross(right).Unit, bc.Unit
	local h = math.abs(ab:Dot(up))
	if h < 0.05 then return end
	local d1, d2 = math.abs(ab:Dot(back)), math.abs(ac:Dot(back))
	if d1 > 0.05 then make(self, "Wedge", CFrame.fromMatrix((a + b) / 2, right, up, back), Vector3.new(th, h, d1), colour, o) end
	if d2 > 0.05 then make(self, "Wedge", CFrame.fromMatrix((a + c) / 2, -right, up, -back), Vector3.new(th, h, d2), colour, o) end
end
-- one flat side of a cone: an even four-sided shape (a, b below; c, d above) as one block and up to two wedges
function B:side(a, b, c, d, th, colour, o)
	a, b, c, d = self.cf * a, self.cf * b, self.cf * c, self.cf * d
	local low, high = (a + b) / 2, (c + d) / 2
	local across, up, tall = (b - a).Unit, (high - low).Unit, (high - low).Magnitude
	if (b - a).Magnitude < 0.05 then across = (d - c).Unit end
	local w0, w1 = (b - a).Magnitude, (d - c).Magnitude
	local w, extra, mid = math.min(w0, w1), math.abs(w0 - w1) / 2, (low + high) / 2
	make(self, "Block", CFrame.fromMatrix(mid, across, up, across:Cross(up)), Vector3.new(w, tall, th), colour, o)
	if extra > 0.06 then
		local y = if w0 > w1 then up else -up
		for s = -1, 1, 2 do
			local inward = across * -s
			make(self, "Wedge", CFrame.fromMatrix(mid + across * s * (w / 2 + extra / 2), y:Cross(inward), y, inward), Vector3.new(th, tall, extra), colour, o)
		end
	end
end
-- a low-poly tube, cone or cup: n flat sides from radius r0 (bottom) to r1 (top)
function B:cone(x, y, z, r0, r1, h, n, c, o)
	o = o or {}
	local function p(r, yy, i) local a = i / n * math.pi * 2 + (o.spin or 0) return Vector3.new(x + math.cos(a) * r, yy, z + math.sin(a) * r) end
	for i = 0, n - 1 do
		local col = o.flat and c or Kit.vary(c, o.vary or 0.07)
		if r1 > 0.05 then
			self:side(p(r0, y, i), p(r0, y, i + 1), p(r1, y + h, i), p(r1, y + h, i + 1), o.th or 0.3, col, o)
		else
			self:tri(p(r0, y, i), p(r0, y, i + 1), Vector3.new(x, y + h, z), o.th or 0.3, col, o)
		end
	end
end
-- a low-poly ball
function B:gem(x, y, z, r, n, c, o)
	o = o or {}
	local rings = o.rings or 4
	for k = 0, rings - 1 do
		local a, b = k / rings * math.pi - math.pi / 2, (k + 1) / rings * math.pi - math.pi / 2
		local r0, r1 = math.max(0, math.cos(a)) * r, math.max(0, math.cos(b)) * r
		local col = type(o.bands) == "table" and o.bands[k + 1] or c
		local y0, y1 = y + math.sin(a) * r, y + math.sin(b) * r
		if r0 < 0.1 then
			for i = 0, n - 1 do
				local p = function(j) local t = j / n * math.pi * 2 return Vector3.new(x + math.cos(t) * r1, y1, z + math.sin(t) * r1) end
				self:tri(p(i), p(i + 1), Vector3.new(x, y0, z), 0.3, Kit.vary(col, 0.06), o)
			end
		else
			self:cone(x, y0, z, r0, r1, y1 - y0, n, col, o)
		end
	end
end

-- makes a finished model k times bigger, from the point cf
function Kit.grow(model, cf, k)
	for _, p in model:GetDescendants() do
		if p:IsA("BasePart") then
			local rel = cf:ToObjectSpace(p.CFrame)
			p.Size = p.Size * k
			p.CFrame = cf * CFrame.new(rel.Position * k) * rel.Rotation
		end
	end
end

function Kit.light(part, c, range, bright)
	local l = Instance.new("PointLight")
	l.Color, l.Range, l.Brightness, l.Shadows = hue(c), range, bright or 1, false
	l.Parent = part
	return l
end

-- specks in the air, from a texture every Roblox client already has. o: rate, life, size, speed, rise, colour, see
function Kit.specks(part, c, o)
	local e = Instance.new("ParticleEmitter")
	e.Texture = "rbxasset://textures/particles/" .. (o.tex or "sparkles_main") .. ".dds"
	e.Color = ColorSequence.new(hue(c), hue(o.to or c))
	e.Rate, e.Lifetime = o.rate or 8, NumberRange.new((o.life or 6) * 0.7, o.life or 6)
	e.Speed, e.SpreadAngle = NumberRange.new(o.slow or 0.4, o.speed or 1.4), Vector2.new(o.spread or 180, o.spread or 180)
	e.Acceleration = Vector3.new(0, o.rise or 0, 0)
	e.LightEmission, e.LightInfluence = o.glow or 1, 0
	local s, see = o.size or 0.5, o.see or 0.1
	e.Size = NumberSequence.new({ NumberSequenceKeypoint.new(0, s * (o.from or 0.3)), NumberSequenceKeypoint.new(0.3, s), NumberSequenceKeypoint.new(1, s * (o.grow or 0.2)) })
	e.Transparency = NumberSequence.new({ NumberSequenceKeypoint.new(0, 1), NumberSequenceKeypoint.new(0.2, see), NumberSequenceKeypoint.new(0.75, see), NumberSequenceKeypoint.new(1, 1) })
	e.Rotation, e.RotSpeed = NumberRange.new(0, 360), NumberRange.new(-20, 20)
	e.Parent = part
	return e
end

-- words on a face of a part. rows: { {text, y0, y1, colour, font?, name?, align?} } with y from 0 (top) to 1
Kit.Fonts = { title = "FredokaOne", say = "GothamMedium", bold = "GothamBold", code = "Code" }
function Kit.words(part, face, rows, o)
	o = o or {}
	local g = Instance.new("SurfaceGui")
	g.Name, g.Face = "Words", Enum.NormalId[face or "Back"]
	g.SizingMode = Enum.SurfaceGuiSizingMode.PixelsPerStud
	g.PixelsPerStud = o.pps or 24
	g.LightInfluence, g.Brightness = 0, o.bright or 1
	g.MaxDistance = o.far or 400
	for i, r in rows do
		local t = Instance.new("TextLabel")
		t.Name = r.name or ("Line" .. i)
		t.BackgroundTransparency = 1
		t.Position, t.Size = UDim2.fromScale(r.x0 or 0.05, r[2]), UDim2.fromScale((r.x1 or 0.95) - (r.x0 or 0.05), r[3] - r[2])
		t.Text, t.TextColor3 = r[1], hue(r[4] or "f6efd8")
		t.FontFace = roblox.Font.fromEnum(Enum.Font[Kit.Fonts[r.font or "title"]])
		t.TextScaled, t.TextWrapped = true, true
		t.TextXAlignment = Enum.TextXAlignment[r.align or "Center"]
		if r.max then
			local cap = Instance.new("UITextSizeConstraint")
			cap.MaxTextSize = r.max
			cap.Parent = t
		end
		t.Parent = g
	end
	g.Parent = part
	return g
end

---------------------------------------------------------------- things every island uses
-- A floating island: a flat, walkable top and a rocky underside. hole: leave the middle open (radius).
function B:island(r, o)
	local n, top = o.n or 13, {}
	for i = 0, n - 1 do
		local a = (i + rand(-0.22, 0.22)) / n * math.pi * 2
		local rr = r * rand(0.94, 1.06)
		top[i] = { a, rr }
	end
	local function pt(i, k, y) local e = top[i % n] return Vector3.new(math.cos(e[1]) * e[2] * k, y, math.sin(e[1]) * e[2] * k) end
	local T = 3
	local stuff, rock = o.top or "Grass", o.under or "Slate"
	for i = 0, n - 1 do
		local g = Kit.vary(o.grass, 0.05)
		if o.hole then
			local k = o.hole / r
			self:tri(pt(i, 1, -T / 2), pt(i + 1, 1, -T / 2), pt(i, k, -T / 2), T, g, { solid = true, m = stuff })
			self:tri(pt(i, k, -T / 2), pt(i + 1, 1, -T / 2), pt(i + 1, k, -T / 2), T, Kit.vary(o.grass, 0.05), { solid = true, m = stuff })
		else
			self:tri(pt(i, 1, -T / 2), pt(i + 1, 1, -T / 2), Vector3.new(0, -T / 2, 0), T, g, { solid = true, m = stuff })
		end
		-- grass hanging over the edge
		local a, b = pt(i, 1.0, 0), pt(i + 1, 1.0, 0)
		self:tri(a, b, pt(i, 0.985, -rand(5, 8)), 0.8, Kit.shade(o.grass, -0.12), { shadow = false, m = stuff })
		self:tri(b, a, pt(i + 1, 0.985, -rand(4, 7)), 0.8, Kit.shade(o.grass, -0.2), { shadow = false, m = stuff })
	end
	local depth = o.depth or r * 0.95
	local rings = { { 0.97, -2.5 }, { 0.8, -depth * 0.3 }, { 0.46, -depth * 0.66 }, { 0.13, -depth } }
	local cols = o.rock or { "8a6a50", "6b5148", "4a4347" }
	local jit = {}
	for k, v in rings do
		jit[k] = {}
		for i = 0, n - 1 do jit[k][i] = { v[1] * (k == 1 and 1 or rand(0.86, 1.14)), v[2] * (k == 1 and 1 or rand(0.86, 1.14)) } end
	end
	for k = 1, #rings - 1 do
		for i = 0, n - 1 do
			local j = (i + 1) % n
			local a, b = pt(i, jit[k][i][1], jit[k][i][2]), pt(j, jit[k][j][1], jit[k][j][2])
			local c, d = pt(i, jit[k + 1][i][1], jit[k + 1][i][2]), pt(j, jit[k + 1][j][1], jit[k + 1][j][2])
			self:tri(a, b, c, 0.6, Kit.vary(cols[k], 0.1), { shadow = false, m = rock })
			self:tri(c, b, d, 0.6, Kit.vary(cols[k], 0.1), { shadow = false, m = rock })
		end
	end
	for i = 0, n - 1 do
		local j = (i + 1) % n
		self:tri(pt(i, jit[4][i][1], jit[4][i][2]), pt(j, jit[4][j][1], jit[4][j][2]), Vector3.new(0, -depth * 1.22, 0), 0.6, Kit.vary(cols[3], 0.1), { shadow = false, m = rock })
	end
	-- loose rocks floating below
	for _ = 1, o.loose or 4 do
		local a, d = rand(0, 6.28), r * rand(0.7, 1.1)
		self:box(math.cos(a) * d, -rand(16, 40), math.sin(a) * d, rand(3, 7), rand(3, 6), rand(3, 7), Kit.vary(cols[2], 0.1), { ry = rand(0, 90), rx = rand(0, 60), shadow = false, tag = "Bob" })
	end
end
function B:pine(x, y, z, s, c)
	self:cyl(x, y, z, 0.7 * s, 3 * s, "5a4336", { solid = true })
	local t = rand(0, 1)
	self:cone(x, y + 2 * s, z, 4.2 * s, 0, 6 * s, 5, c or "3f7358", { spin = t, vary = 0.12 })
	self:cone(x, y + 5.2 * s, z, 3.2 * s, 0, 5.4 * s, 5, Kit.shade(c or "3f7358", 0.08), { spin = t + 0.6, vary = 0.12 })
	self:cone(x, y + 8.2 * s, z, 2.1 * s, 0, 4.6 * s, 5, Kit.shade(c or "3f7358", 0.16), { spin = t + 1.2, vary = 0.12 })
end
-- a round, full tree: balls of leaves, light on top and dark below
function B:tree(x, y, z, s, c)
	c = c or "7fa05e"
	local lean = rand(-0.5, 0.5) * s
	self:cyl(x, y, z, 0.75 * s, 3.4 * s, "6a4d3b", { solid = true })
	self:cyl(x + lean * 0.4, y + 3.2 * s, z, 0.6 * s, 2.6 * s, "6a4d3b")
	local a = rand(0, 6.28)
	self:ball(x + lean, y + 6.6 * s, z, 3.5 * s, Kit.vary(c, 0.05), { m = "LeafyGrass" })
	for i = 0, 3 do
		local t = a + i * 1.57 + rand(-0.3, 0.3)
		self:ball(x + lean + math.cos(t) * 2.7 * s, y + rand(5, 6.4) * s, z + math.sin(t) * 2.7 * s, rand(2, 2.6) * s, Kit.shade(c, i % 2 == 0 and -0.1 or 0.04), { m = "LeafyGrass", shadow = i % 2 == 0 })
	end
	self:ball(x + lean * 1.4 + 0.5 * s, y + 9 * s, z - 0.4 * s, 2.5 * s, Kit.shade(c, 0.16), { m = "LeafyGrass" })
end
function B:bush(x, y, z, s, c)
	c = c or "7fa05e"
	self:ball(x, y + 0.7 * s, z, 1.7 * s, Kit.vary(c, 0.06), { m = "LeafyGrass" })
	self:ball(x + 1.5 * s, y + 0.4 * s, z + 0.4 * s, 1.2 * s, Kit.shade(c, 0.12), { m = "LeafyGrass", shadow = false })
	self:ball(x - 1.3 * s, y + 0.4 * s, z - 0.5 * s, 1.25 * s, Kit.shade(c, -0.1), { m = "LeafyGrass", shadow = false })
end
-- a stream that runs to the edge and over it. a: which way (degrees, 0 is +z)
function B:waterfall(a, r, w, drop, c)
	local s = self:sub(0, 0, 0, a)
	c = c or "8fdde4"
	s:box(0, 0, r - 8, w + 1.6, 0.35, 17, "8d9489", { solid = true, shadow = false })
	s:box(0, 0.1, r - 8, w, 0.4, 17.4, c, { m = "Glass", t = 0.15, shadow = false })
	s:gem(0, 0.6, r - 17, w * 0.62, 7, "8d9489", { rings = 3, m = "Slate" })
	for k = -1, 1 do -- three sheets, each a little apart
		local x, z, h = k * w * 0.32, r + 1 + math.abs(k) * -0.4, drop * (1 - math.abs(k) * 0.14)
		s:box(x, -h + 0.3, z, w * 0.36, h, 0.5, Kit.shade(c, k == 0 and 0.25 or 0.05), { m = "Glass", t = 0.3, shadow = false })
	end
	for k = 0, 5 do
		s:box((k % 3 - 1) * w * 0.3, -1.6, r + 1.3, w * 0.3, 2.6, 0.5, "ffffff", { t = 0.4, shadow = false, tag = "Foam", attr = { K = k / 6, Drop = drop } })
	end
	local mist = s:box(0, -drop, r + 2, w, 1, 3, "ffffff", { t = 1 })
	Kit.specks(mist, "ffffff", { tex = "smoke_main", rate = 5, life = 4, size = 9, speed = 4, slow = 2, see = 0.75, glow = 0.3, grow = 1.6 })
end
-- crystals under an island, glowing in its colour
function B:roots(r, depth, c, n)
	for i = 1, n or 7 do
		local a, d = i * 2.4, r * rand(0.2, 0.62)
		local y, h = -depth * (1 - d / r) * 0.92, rand(7, 15)
		local x, z, w = math.cos(a) * d, math.sin(a) * d, rand(1.3, 2.2)
		local tip, col = Vector3.new(x + rand(-1, 1), y - h, z + rand(-1, 1)), Kit.shade(c, rand(-0.1, 0.3))
		for k = 0, 3 do
			local p, q = k * 1.5708, (k + 1) * 1.5708
			self:tri(Vector3.new(x + math.cos(p) * w, y, z + math.sin(p) * w), Vector3.new(x + math.cos(q) * w, y, z + math.sin(q) * w), tip, 0.3, col, { m = "Neon", shadow = false })
		end
	end
end
-- little lights on a string that hangs between two points
function B:string(a, b, sag, n, colours)
	local last = a
	for i = 1, n do
		local t = i / n
		local p = a:Lerp(b, t) - Vector3.new(0, math.sin(t * math.pi) * sag, 0)
		self:bar(last, p, 0.12, "2b3f39", { shadow = false, m = "SmoothPlastic" })
		if i < n then self:ball(p.X, p.Y - 0.55, p.Z, 0.5, colours[(i - 1) % #colours + 1], { m = "Neon" }) end
		last = p
	end
end
-- a pad that throws you to another island. name: where to ("plaza" or an island)
function B:launcher(x, y, z, to, c)
	self:cyl(x, y, z, 4.4, 0.7, "2b3f39", { solid = true })
	self:cyl(x, y + 0.1, z, 4, 0.75, c, { m = "Neon", solid = true, shadow = false })
	self:cyl(x, y + 0.15, z, 3.1, 0.8, Kit.shade(c, -0.55), { solid = true, shadow = false })
	for i = 0, 2 do self:sub(x, y + 0.98, z, i * 120):box(0, 0, 1.5, 0.7, 0.1, 1.7, c, { m = "Neon", shadow = false }) end
	local ring = self:sub(x, y + 4.6, z):group("Ring", { "Bob" })
	for i = 0, 11 do ring:sub(0, 0, 0, i * 30):box(0, 0, 3.6, 2, 0.35, 0.5, Kit.shade(c, 0.2), { m = "Neon", shadow = false }) end
	local p = self:cyl(x, y + 0.6, z, 4, 2, c, { t = 1, n = "Launch", tag = "Launch", attr = { To = to } })
	p.CanQuery = false
	Kit.specks(p, c, { rate = 9, life = 1.6, size = 0.7, speed = 9, slow = 5, spread = 8, rise = 6 })
	return p
end
-- one of the hidden cubes
function B:cube(n, x, y, z)
	local g = self:sub(x, y, z):group("Cube" .. n, { "Turn" })
	g.p:SetAttribute("Speed", 70)
	g.p.PrimaryPart = g:box(0, -0.9, 0, 1.8, 1.8, 1.8, "ffd36b", { m = "Neon", ry = 0 })
	for _, e in { { 1, 1 }, { 1, -1 }, { -1, 1 }, { -1, -1 } } do
		g:box(e[1] * 0.95, -1.05, e[2] * 0.95, 0.3, 2.1, 0.3, "fff6dc", { shadow = false })
	end
	Kit.light(g.p.PrimaryPart, "ffd36b", 14, 1.4)
	Kit.specks(g.p.PrimaryPart, "ffe39e", { rate = 5, life = 1.6, size = 0.5, speed = 2 })
end
function B:rock(x, y, z, s, c)
	self:box(x, y - 0.4 * s, z, 3 * s, 2.4 * s, 2.6 * s, Kit.vary(c or "8d9489", 0.08), { ry = rand(0, 90), rx = rand(-15, 15), rz = rand(-15, 15), solid = true })
	self:box(x + 1.6 * s, y - 0.3 * s, z + 0.8 * s, 1.7 * s, 1.4 * s, 1.6 * s, Kit.vary(c or "8d9489", 0.08), { ry = rand(0, 90), rx = rand(-15, 15) })
end
function B:tuft(x, y, z, c)
	for i = 1, 3 do self:box(x + rand(-0.6, 0.6), y, z + rand(-0.6, 0.6), 0.3, rand(1, 1.9), 0.3, Kit.vary(c or "9dbb6c", 0.1), { rx = rand(-18, 18), rz = rand(-18, 18), shadow = false }) end
end
function B:flower(x, y, z, c)
	self:box(x, y, z, 0.2, 1.3, 0.2, "6f9a58", { shadow = false })
	self:box(x, y + 1.2, z, 0.9, 0.5, 0.9, c, { ry = rand(0, 90), shadow = false })
end
function B:lamp(x, y, z, c, lit)
	self:box(x, y, z, 1.6, 0.8, 1.6, "2b3f39", { solid = true })
	self:box(x, y + 0.8, z, 0.6, 8, 0.6, "2b3f39", { solid = true })
	self:box(x, y + 8.8, z, 2.2, 0.5, 2.2, "2b3f39")
	local bulb = self:box(x, y + 9.3, z, 1.6, 2, 1.6, c or "ffdf9e", { m = "Neon", n = "Bulb" })
	self:cone(x, y + 11.3, z, 1.8, 0, 1.4, 4, "2b3f39", { spin = 0.785, flat = true })
	if lit ~= false then Kit.light(bulb, c or "ffdf9e", 26, 1.1) end
end
-- scatter: calls f(x, z) up to n times between two radii, keeping clear of the way in (+z) and of the boxes in `clear`
function B:scatter(n, r0, r1, clear, f)
	local done, tries = 0, 0
	while done < n and tries < n * 12 do
		tries += 1
		local a, r = rand(0, math.pi * 2), rand(r0, r1)
		local x, z = math.cos(a) * r, math.sin(a) * r
		local ok = not (math.abs(x) < 11 and z > 0) and not (x > 8 and x < 24 and z > 30 and z < 50) -- the way in, and the launch pad
		for _, c in clear or {} do
			if x > c[1] and x < c[2] and z > c[3] and z < c[4] then ok = false end
		end
		if ok then
			f(x, z)
			done += 1
		end
	end
end
-- a soft green edge: grass, flowers and vines that hang over the side
function B:rim(r, c, n, colours)
	for i = 1, n do
		local a, d = i / n * 6.283 + rand(-0.06, 0.06), r * rand(0.86, 0.94)
		local x, z = math.cos(a) * d, math.sin(a) * d
		if math.abs(x) < 13 and z > 0 then continue end
		if i % 3 == 0 then
			self:ball(x, -0.5, z, rand(1.6, 3), Kit.vary(c, 0.12), { m = "LeafyGrass", shadow = false })
		elseif i % 3 == 1 then
			for _ = 1, 3 do self:flower(x + rand(-1.6, 1.6), 0, z + rand(-1.6, 1.6), colours[math.floor(rand(1, #colours + 0.99))]) end
		else
			local long, s = rand(7, 17), self:sub(0, 0, 0, 90 - math.deg(a))
			s:box(rand(-1, 1), -long, r * 0.985, 1, long, 0.35, Kit.shade(c, rand(-0.25, 0)), { m = "LeafyGrass", shadow = false })
			s:box(rand(-2.4, 2.4), -long * 0.6, r * 0.99, 0.8, long * 0.6, 0.35, Kit.shade(c, rand(-0.15, 0.1)), { m = "LeafyGrass", shadow = false })
		end
	end
end
-- a glowing jellyfish, floating
function B:jelly(x, y, z, s, c)
	local g = self:sub(x, y, z):group("Jelly", { "Bob" })
	g.p.PrimaryPart = g:blob(0, 0, 0, 7 * s, 5 * s, 7 * s, c, { m = "Glass", t = 0.25, shadow = false })
	g:blob(0, 0.2 * s, 0, 4 * s, 3 * s, 4 * s, Kit.shade(c, 0.4), { m = "Neon", shadow = false })
	for i = 0, 6 do
		local a, h = i * 0.9, rand(5, 9) * s
		g:box(math.cos(a) * 2.2 * s, -h - 1.2 * s, math.sin(a) * 2.2 * s, 0.35 * s, h, 0.35 * s, Kit.shade(c, 0.2), { m = "Neon", t = 0.35, shadow = false, rx = rand(-6, 6), rz = rand(-6, 6) })
	end
	Kit.light(g.p.PrimaryPart, c, 26, 1.2)
end
-- the way in: an arch with the island's name, and the pad where its game starts
function B:gate(place, R)
	local c = place.colour
	local dark = Kit.shade(c, -0.55)
	for s = -1, 1, 2 do
		self:box(s * 11, 0, R - 5, 3.4, 1.4, 3.4, "2b3f39", { solid = true })
		self:box(s * 11, 1.4, R - 5, 2, 15, 2, dark, { solid = true })
		self:box(s * 11, 16.4, R - 5, 2.8, 0.8, 2.8, c)
		local orb = self:ball(s * 11, 18.6, R - 5, 1.3, c, { m = "Neon" })
		Kit.light(orb, c, 24, 1)
	end
	local sign = self:box(0, 12, R - 5, 25, 6.4, 1.2, dark, { n = "Sign", solid = true })
	self:box(0, 11.5, R - 5, 25.6, 0.5, 1.8, c)
	self:box(0, 18.4, R - 5, 25.6, 0.5, 1.8, c)
	local rows = { { place.name, 0.1, 0.62, "f6efd8", x0 = 0.13, x1 = 0.87 }, { place.about, 0.64, 0.92, Kit.shade(c, 0.45), font = "bold", x0 = 0.13, x1 = 0.87 } }
	Kit.words(sign, "Back", rows)
	Kit.words(sign, "Front", { { "Back to the plaza", 0.28, 0.72, "f6efd8" } })
end
-- the glowing pad you walk onto to play
function B:playPad(place, x, z, y)
	y = y or 0
	local c = place.colour
	self:cyl(x, y, z, 6.4, 0.5, "2b3f39", { solid = true })
	self:cyl(x, y + 0.1, z, 5.9, 0.6, c, { m = "Neon", solid = true, n = "PadGlow" })
	self:cyl(x, y + 0.2, z, 5, 0.65, Kit.shade(c, -0.6), { solid = true, n = "PadTop" })
	-- a column of light, so the pad is found from the bridge
	self:cone(x, y + 0.6, z, 5.6, 6.4, 16, 12, c, { m = "Neon", t = 0.8, flat = true, shadow = false, th = 0.1 })
	local pad = self:box(x, y + 1, z, 9, 7, 9, c, { t = 1, n = "Play" })
	pad.CanQuery = false
	Kit.specks(pad, c, { rate = 10, life = 3, size = 0.6, speed = 3, slow = 1, spread = 20 })
	if place.gold then
		local gold = Instance.new("ProximityPrompt")
		gold.Name, gold.ActionText, gold.ObjectText = "GoldPrompt", "Gold round", place.game
		gold.HoldDuration, gold.MaxActivationDistance, gold.RequiresLineOfSight, gold.KeyboardKeyCode, gold.GamepadKeyCode = 0, 12, false, Enum.KeyCode.G, Enum.KeyCode.ButtonB
		gold.UIOffset, gold.Exclusivity, gold.Enabled = Vector2.new(0, 84), Enum.ProximityPromptExclusivity.AlwaysShow, false
		gold.Parent = pad
	end
	local prompt = Instance.new("ProximityPrompt")
	prompt.Name, prompt.Exclusivity = "PlayPrompt", Enum.ProximityPromptExclusivity.AlwaysShow
	prompt.ActionText, prompt.ObjectText = "Play", place.game
	prompt.HoldDuration, prompt.MaxActivationDistance, prompt.RequiresLineOfSight = 0, 12, false
	prompt.Parent = pad
	-- the name of the game, floating over the pad
	local bill = Instance.new("BillboardGui")
	bill.Name, bill.Size, bill.StudsOffset = "Title", UDim2.fromScale(17, 5), Vector3.new(0, 7.5, 0)
	bill.MaxDistance, bill.LightInfluence, bill.AlwaysOnTop = 150, 0, false
	for i, r in { { place.game, 0, 0.58, "fffdf5", "FredokaOne" }, { "Walk up to play", 0.6, 0.94, Kit.shade(c, 0.35), "GothamBold" } } do
		local t = Instance.new("TextLabel")
		t.Name = i == 1 and "Game" or "Hint"
		t.BackgroundTransparency, t.TextScaled, t.Text = 1, true, r[1]
		t.Position, t.Size = UDim2.fromScale(0, r[2]), UDim2.fromScale(1, r[3] - r[2])
		t.TextColor3, t.FontFace, t.TextStrokeTransparency, t.TextStrokeColor3 = hue(r[4]), roblox.Font.fromEnum(Enum.Font[r[5]]), 0.35, Kit.rgb("0b1d1a")
		t.Parent = bill
	end
	bill.Parent = pad
	return pad
end
-- an unseen part the scripts look for by name
function B:mark(name, x, y, z, w, h, d, attr)
	local p = self:box(x, y, z, w or 4, h or 1, d or 4, "ffffff", { t = 1, n = name, attr = attr })
	p.CanQuery = false
	return p
end

return Kit
