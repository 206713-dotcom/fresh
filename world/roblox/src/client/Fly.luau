-- Getting about: jump again in the air, once more to open your glider, and launch pads that throw you to an island.
-- Only between games: inside one, everybody has the same two feet.
local CollectionService = game:GetService("CollectionService")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local TweenService = game:GetService("TweenService")
local Players = game:GetService("Players")

local Fly = { gliding = false }
local UP, SPEED, SINK, LIFT = 66, 50, -9, 34

function Fly.start(o) -- o: me, busy(), send(...), Hud, World
	local me, Hud = o.me, o.Hud
	local pads, winds, doubled, pressed, opened, shot, told = {}, {}, false, 0, 0, nil, false
	for _, p in CollectionService:GetTagged("Launch") do
		table.insert(pads, { part = p, to = p:GetAttribute("To"), at = p.CFrame.Position })
	end
	for _, p in CollectionService:GetTagged("Wind") do
		table.insert(winds, { at = p.CFrame.Position, r = p.Size.Z / 2, h = p.Size.X / 2 })
	end
	local function body()
		local c = me.Character
		local root, human = c and c:FindFirstChild("HumanoidRootPart"), c and c:FindFirstChildOfClass("Humanoid")
		if root and human then return root, human end
		return nil, nil
	end
	local function inAir(human) return human.FloorMaterial == Enum.Material.Air end
	local function wide(on) -- a wider view feels faster
		TweenService:Create(workspace.CurrentCamera, TweenInfo.new(0.5), { FieldOfView = if on then 84 else 70 }):Play()
	end
	local function glide(on)
		if Fly.gliding == on then return end
		Fly.gliding, opened = on, os.clock()
		me:SetAttribute("Gliding", on) -- at once on this screen; the server tells the others
		o.send("air", on)
		wide(on)
		Hud.gliding(on)
		if on then Hud.tune({ 1.1, 1.5 }) end
	end
	Fly.stop = function() glide(false) end

	-- one press of jump, however it was made. Holding the button is one press.
	function Fly.press()
		local root, human = body()
		if not root or o.busy() or shot then return end
		if Fly.gliding then
			if os.clock() - opened > 0.3 then glide(false) end
		elseif not inAir(human) then
			doubled = false
		elseif not doubled then
			doubled = true
			local v = root.AssemblyLinearVelocity
			root.AssemblyLinearVelocity = Vector3.new(v.X, UP, v.Z)
			Hud.sound("go")
		else
			glide(true)
		end
	end
	UserInputService.JumpRequest:Connect(function()
		local now = os.clock()
		local new = now - pressed > 0.14
		pressed = now
		if new then Fly.press() end
	end)

	-- thrown along a curve, the same every time, so nobody misses the island
	function Fly.launch(id)
		local root, human = body()
		local target = workspace.World[id]:FindFirstChild("Arrive", true)
		if not root or shot or o.busy() then return end
		glide(false)
		local a, b = root.Position, target.CFrame.Position + Vector3.new(0, 4, 0)
		shot = { a = a, b = b, mid = (a + b) / 2 + Vector3.new(0, 95, 0), t = 0, long = 2.1 }
		human.PlatformStand = true
		o.send("launch", id)
		wide(true)
		Hud.tune({ 0.8, 1, 1.25, 1.6, 2 })
	end
	local function land()
		local root, human = body()
		shot = nil
		wide(false)
		if human then human.PlatformStand = false end
		if root then root.AssemblyLinearVelocity = Vector3.zero end
		doubled = false
	end

	local ready = 0
	RunService.Heartbeat:Connect(function(dt)
		local root, human = body()
		if not root then
			if shot then land() end
			if Fly.gliding then glide(false) end
			return
		end
		if o.busy() then
			if shot then land() end
			if Fly.gliding then glide(false) end
			return
		end
		if shot then
			shot.t = math.min(1, shot.t + dt / shot.long)
			local t = shot.t
			local p = shot.a:Lerp(shot.mid, t):Lerp(shot.mid:Lerp(shot.b, t), t)
			local flat = shot.b - shot.a
			root.CFrame = CFrame.lookAlong(p, Vector3.new(flat.X, 0, flat.Z).Unit) * CFrame.Angles(math.rad(-40 * math.sin(t * math.pi)), 0, 0)
			root.AssemblyLinearVelocity = Vector3.zero
			if t >= 1 then
				land()
				ready = os.clock() + 1
			end
			return
		end
		local air = inAir(human)
		if not air then
			doubled = false
			if Fly.gliding then glide(false) end
			if os.clock() > ready then
				for _, pad in pads do
					local d = root.Position - pad.at
					if d.X * d.X + d.Z * d.Z < 16 and math.abs(d.Y) < 6 then
						Fly.launch(pad.to)
						return
					end
				end
			end
		elseif Fly.gliding then
			local v, lift = root.AssemblyLinearVelocity, SINK
			for _, w in winds do
				local d = root.Position - w.at
				if d.X * d.X + d.Z * d.Z < w.r * w.r and math.abs(d.Y) < w.h then lift = LIFT end
			end
			local move = human.MoveDirection
			if move.Magnitude < 0.1 then
				local look = root.CFrame.LookVector
				move = Vector3.new(look.X, 0, look.Z)
			end
			if move.Magnitude > 0.05 then move = move.Unit end
			local k = math.min(1, dt * 4)
			root.AssemblyLinearVelocity = v:Lerp(Vector3.new(move.X * SPEED, lift, move.Z * SPEED), k)
			if v.Y < SINK - 14 then root.AssemblyLinearVelocity = Vector3.new(v.X, v.Y * 0.8, v.Z) end -- the glider catches you softly
		end
		if air and not told and not Fly.gliding then
			told = true
			Hud.tip("In the air, jump again. Then once more to glide.")
		end
	end)
	me.CharacterAdded:Connect(function()
		shot, doubled = nil, false
		glide(false)
	end)
end
return Fly
