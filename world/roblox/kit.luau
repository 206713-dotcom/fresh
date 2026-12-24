-- The building kit: draws Fresh World out of plain Roblox parts, so nothing has to be uploaded.
-- Runs outside Roblox (see build.luau). Every builder works in its own place's space: y is up, +z faces the plaza.
local roblox = require("@lune/roblox")
local Instance, Vector3, CFrame, Color3, Enum, UDim2, Vector2 =
	roblox.Instance, roblox.Vector3, roblox.CFrame, roblox.Color3, roblox.Enum, roblox.UDim2, roblox.Vector2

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
	part.Material = Enum.Material[o.m or "SmoothPlastic"]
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
	for i = 0, n - 1 do
		local g = Kit.vary(o.grass, 0.05)
		if o.hole then
			local k = o.hole / r
			self:tri(pt(i, 1, -T / 2), pt(i + 1, 1, -T / 2), pt(i, k, -T / 2), T, g, { solid = true })
			self:tri(pt(i, k, -T / 2), pt(i + 1, 1, -T / 2), pt(i + 1, k, -T / 2), T, Kit.vary(o.grass, 0.05), { solid = true })
		else
			self:tri(pt(i, 1, -T / 2), pt(i + 1, 1, -T / 2), Vector3.new(0, -T / 2, 0), T, g, { solid = true })
		end
		-- grass hanging over the edge
		local a, b = pt(i, 1.0, 0), pt(i + 1, 1.0, 0)
		self:tri(a, b, pt(i, 0.985, -rand(5, 8)), 0.8, Kit.shade(o.grass, -0.12), { shadow = false })
		self:tri(b, a, pt(i + 1, 0.985, -rand(4, 7)), 0.8, Kit.shade(o.grass, -0.2), { shadow = false })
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
			self:tri(a, b, c, 0.6, Kit.vary(cols[k], 0.1), { shadow = false })
			self:tri(c, b, d, 0.6, Kit.vary(cols[k], 0.1), { shadow = false })
		end
	end
	for i = 0, n - 1 do
		local j = (i + 1) % n
		self:tri(pt(i, jit[4][i][1], jit[4][i][2]), pt(j, jit[4][j][1], jit[4][j][2]), Vector3.new(0, -depth * 1.22, 0), 0.6, Kit.vary(cols[3], 0.1), { shadow = false })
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
function B:tree(x, y, z, s, c)
	c = c or "7fa05e"
	self:cyl(x, y, z, 0.8 * s, 6 * s, "6a4d3b", { solid = true })
	self:box(x, y + 4.5 * s, z, 7 * s, 5.5 * s, 7 * s, Kit.vary(c, 0.08), { ry = rand(0, 90), rx = 8 })
	self:box(x + 1.6 * s, y + 7.5 * s, z - 1 * s, 5 * s, 4.6 * s, 5 * s, Kit.shade(c, 0.12), { ry = rand(0, 90), rz = 12 })
	self:box(x - 2 * s, y + 6 * s, z + 1.4 * s, 4.4 * s, 4 * s, 4.4 * s, Kit.shade(c, -0.1), { ry = rand(0, 90), rx = -14 })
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
		local ok = not (math.abs(x) < 11 and z > 0)
		for _, c in clear or {} do
			if x > c[1] and x < c[2] and z > c[3] and z < c[4] then ok = false end
		end
		if ok then
			f(x, z)
			done += 1
		end
	end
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
	local pad = self:box(x, y + 1, z, 9, 7, 9, c, { t = 1, n = "Play" })
	pad.CanQuery = false
	local prompt = Instance.new("ProximityPrompt")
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
