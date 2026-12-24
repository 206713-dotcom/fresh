-- The day in Fresh World: ten minutes from one sunset to the next, the same for everyone here. Also the quiet music and the star showers.
local Lighting = game:GetService("Lighting")
local RunService = game:GetService("RunService")
local SoundService = game:GetService("SoundService")
local Sky = {}
local function rgb(r, g, b) return Color3.fromRGB(r, g, b) end

-- { second, clock, brightness, exposure, ambient, outdoor, air, decay, haze, density, top }
local DAY = {
	{ 0, 17.55, 2.5, 0.12, rgb(74, 78, 98), rgb(128, 120, 142), rgb(255, 178, 140), rgb(116, 84, 140), 1.9, 0.28, rgb(255, 196, 140) },
	{ 150, 17.85, 2.2, 0.16, rgb(72, 66, 102), rgb(122, 104, 146), rgb(244, 150, 128), rgb(74, 62, 120), 2.1, 0.3, rgb(255, 160, 130) },
	{ 200, 19, 1.7, 0.3, rgb(66, 74, 122), rgb(96, 104, 160), rgb(92, 92, 160), rgb(26, 34, 74), 1.3, 0.26, rgb(140, 150, 230) },
	{ 370, 28.6, 1.7, 0.3, rgb(66, 74, 122), rgb(96, 104, 160), rgb(92, 92, 160), rgb(26, 34, 74), 1.3, 0.26, rgb(140, 150, 230) },
	{ 420, 30.4, 2.2, 0.14, rgb(86, 82, 110), rgb(140, 124, 150), rgb(255, 190, 180), rgb(110, 100, 160), 1.9, 0.29, rgb(255, 200, 180) },
	{ 470, 32, 2.7, 0.04, rgb(88, 98, 112), rgb(138, 148, 160), rgb(200, 224, 236), rgb(110, 150, 190), 1.1, 0.24, rgb(255, 238, 214) },
	{ 560, 40, 2.7, 0.04, rgb(88, 98, 112), rgb(138, 148, 160), rgb(206, 224, 228), rgb(120, 150, 180), 1.2, 0.25, rgb(255, 230, 200) },
	{ 600, 41.55, 2.5, 0.12, rgb(74, 78, 98), rgb(128, 120, 142), rgb(255, 178, 140), rgb(116, 84, 140), 1.9, 0.28, rgb(255, 196, 140) },
}
function Sky.at(t)
	t = t % 600
	local i = 1
	while DAY[i + 1] and DAY[i + 1][1] <= t do i += 1 end
	local a, b = DAY[i], DAY[i + 1] or DAY[i]
	local k, out = if b[1] > a[1] then (t - a[1]) / (b[1] - a[1]) else 0, {}
	for n = 2, 11 do out[n - 1] = if type(a[n]) == "number" then a[n] + (b[n] - a[n]) * k else a[n]:Lerp(b[n], k) end
	return out
end
function Sky.draw(t)
	local s, air = Sky.at(t), Lighting:FindFirstChildOfClass("Atmosphere")
	Lighting.ClockTime = s[1] % 24
	Lighting.Brightness, Lighting.ExposureCompensation, Lighting.Ambient, Lighting.OutdoorAmbient, Lighting.ColorShift_Top = s[2], s[3], s[4], s[5], s[10]
	if air then air.Color, air.Decay, air.Haze, air.Density = s[6], s[7], s[8], s[9] end
end

---------------------------------------------------------------- music: soft bells that never repeat, from the one short tone every Roblox client has
local SCALE = { 0, 2, 4, 7, 9, 12, 14, 16 }
local CHORDS = { { 0, 7, 16 }, { -3, 4, 12 }, { -7, 0, 9 }, { -5, 2, 11 } }
function Sky.music()
	local group = Instance.new("SoundGroup")
	group.Name, group.Volume, group.Parent = "FreshMusic", 1, SoundService
	local echo = Instance.new("ReverbSoundEffect")
	echo.DecayTime, echo.WetLevel, echo.DryLevel, echo.Parent = 6, -2, -6, group
	local bells = {}
	for i = 1, 8 do
		local s = Instance.new("Sound")
		s.SoundId, s.SoundGroup, s.Parent = "rbxasset://sounds/electronicpingshort.wav", group, group
		bells[i] = s
	end
	local n = 0
	local function ring(note, volume)
		n = n % 8 + 1
		bells[n].PlaybackSpeed, bells[n].Volume = 0.5 * 2 ^ (note / 12), volume
		bells[n]:Play()
	end
	Sky.quiet = false
	task.spawn(function()
		local beat, step = 0, 4
		while true do
			task.wait(0.42)
			if Sky.quiet then continue end
			local chord = CHORDS[beat // 16 % 4 + 1]
			if beat % 16 == 0 then for _, x in chord do ring(x, 0.05) end end
			if beat % 2 == 0 and math.random() < 0.6 then
				step = math.clamp(step + math.random(-2, 2), 1, #SCALE)
				ring(SCALE[step], 0.045)
			end
			beat += 1
		end
	end)
end

function Sky.start(world)
	local dusk = workspace:GetAttribute("Dusk") or workspace:GetServerTimeNow()
	task.spawn(function()
		while true do
			Sky.draw(workspace:GetServerTimeNow() - dusk)
			task.wait(0.5)
		end
	end)
	Sky.music()
	pcall(function() -- real clouds, high above the islands
		local clouds = Instance.new("Clouds")
		clouds.Cover, clouds.Density, clouds.Color = 0.52, 0.5, rgb(255, 226, 206)
		clouds.Parent = workspace.Terrain
	end)
end

---------------------------------------------------------------- star showers
function Sky.shower(seed, gone, o) -- o: World, Hud, root(), send(...), busy()
	local S, stars, t0, caught = o.World.Shower, o.World.falling(seed), os.clock() - (gone or 0), 0
	if not o.busy() then o.Hud.shout("Star shower!", "Run to the plaza and catch them", o.World.Colours.peach, 3) end
	o.Hud.tune({ 1, 1.25, 1.5, 1.9 })
	local live = {}
	local model = Instance.new("Model")
	model.Name, model.Parent = "Shower", workspace
	local function part(props)
		local p = Instance.new("Part")
		p.Anchored, p.CanCollide, p.CanTouch, p.CanQuery, p.CastShadow, p.Material = true, false, false, false, false, Enum.Material.Neon
		for k, v in props do p[k] = v end
		p.Parent = model
		return p
	end
	local beat, asked = nil, {}
	Sky.caught = function(i)
		local x = live[i]
		if not x then return end
		live[i] = nil
		caught += 1
		x.star:Destroy() x.tail:Destroy() x.ring:Destroy()
		o.Hud.tune({ 1 + (caught % 8) * 0.1, 1.4 + (caught % 8) * 0.1 })
		o.Hud.tip(("%d %s caught"):format(caught, if caught == 1 then "star" else "stars"))
	end
	beat = RunService.Heartbeat:Connect(function()
		local t = os.clock() - t0
		if t > S.lasts then
			beat:Disconnect()
			model:Destroy()
			return
		end
		local root = o.root()
		for i, s in stars do
			local left = s.at - t
			if left > 2 or left < -7 then
				if live[i] and left < -7 then
					live[i].star:Destroy() live[i].tail:Destroy() live[i].ring:Destroy()
					live[i] = nil
				end
				continue
			end
			local x = live[i]
			if not x and not asked["seen" .. i] then
				asked["seen" .. i] = true
				x = {
					star = part({ Shape = Enum.PartType.Ball, Size = Vector3.new(2.4, 2.4, 2.4), Color = Color3.fromRGB(255, 226, 140) }),
					tail = part({ Size = Vector3.new(0.7, 16, 0.7), Color = Color3.fromRGB(255, 190, 120), Transparency = 0.5 }),
					ring = part({ Shape = Enum.PartType.Cylinder, Size = Vector3.new(0.2, 9, 9), Color = Color3.fromRGB(255, 226, 140), Transparency = 0.6, CFrame = CFrame.new(s.x, 0.7, s.z) * CFrame.Angles(0, 0, math.pi / 2) }),
				}
				live[i] = x
			end
			if not x then continue end
			local y = 3 + math.max(0, left) * 85
			x.star.CFrame = CFrame.new(s.x + math.max(0, left) * 22, y + (if left < 0 then math.sin(t * 3 + i) * 0.4 else 0), s.z)
			x.tail.CFrame = x.star.CFrame * CFrame.Angles(0, 0, math.rad(-14.5)) * CFrame.new(0, 9, 0)
			x.tail.Transparency = if left > 0 then 0.5 else 1
			if root and left < 0.3 and not (asked[i] and os.clock() - asked[i] < 0.5) then
				local d = root.Position - x.star.CFrame.Position
				if d.X * d.X + d.Z * d.Z < 30 and math.abs(d.Y) < 8 then
					asked[i] = os.clock()
					o.send("catch", i)
				end
			end
		end
	end)
end
return Sky
