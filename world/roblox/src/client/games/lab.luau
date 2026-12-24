-- Perfect Pour: hold anywhere (or the button, or Space) to pour, let go when it turns pink.
local UserInputService = game:GetService("UserInputService")
return function(ctx, info)
	local Hud, C = ctx.Hud, ctx.World.Colours
	local slices, clear, faint, pink, deep = {}, Color3.fromRGB(226, 242, 236), Color3.fromRGB(246, 214, 228), Color3.fromRGB(246, 120, 176), Color3.fromRGB(176, 24, 104)
	local flask, stream, tap = ctx.find("Flask"), ctx.find("Stream"), ctx.find("Tap")
	for i = 1, 12 do
		local s = flask:FindFirstChild("Fill" .. i)
		slices[i] = { part = s, size = s.Size, cf = s.CFrame, see = s.Transparency, colour = s.Color }
	end
	local tapHome = tap.CFrame
	ctx.after(function()
		for _, s in slices do s.part.Size, s.part.CFrame, s.part.Transparency, s.part.Color = s.size, s.cf, s.see, s.colour end
		stream.Transparency, tap.CFrame = 1, tapHome
	end)
	-- how full it looks: a little is there from the start
	local function draw(v, turn)
		local full = 2 + v * 10
		local colour = if v >= turn then pink:Lerp(deep, math.clamp((v - turn) / 0.12, 0, 1)) elseif v > turn - 0.09 then clear:Lerp(faint, (v - turn + 0.09) / 0.09) else clear
		for i, s in slices do
			local f = math.clamp(full - i + 1, 0, 1)
			s.part.Transparency = if f <= 0.02 then 1 else 0.22
			s.part.Color = colour
			s.part.Size = Vector3.new(math.max(0.05, s.size.X * f), s.size.Y, s.size.Z)
			s.part.CFrame = s.cf * CFrame.new(-s.size.X * (1 - f) / 2, 0, 0) -- a cylinder lies along its x, which points up here
		end
	end

	ctx.controls(false)
	local base = ctx.find("Arrive").CFrame
	ctx.camera(CFrame.lookAt((base * CFrame.new(0, 21, -4)).Position, stream.Position + Vector3.new(0, 1, 0)))
	local k, v, holding, done, began = 1, 0, false, false, false
	local panel = Hud.panel(330, 92)
	ctx.after(function() Hud.drop(panel) end)
	local button = Hud.button({ Text = "Hold to pour", TextSize = 25, Position = UDim2.fromOffset(12, 12), Size = UDim2.new(1, -24, 0, 68), Parent = panel }, function() end)
	Hud.fit()
	local function ready()
		v, done, began, holding = 0, false, false, false
		draw(0, info.pours[k].turn)
		button.Text = "Hold to pour"
		Hud.goal(("Flask %d of 3"):format(k), ctx.place.how)
	end
	local function press()
		if not done then holding, began = true, true end
	end
	local function release()
		holding = false
		if began and not done then
			done = true
			button.Text = "..."
			ctx.send(k, v)
		end
	end
	ctx.after(button.InputBegan:Connect(function(i)
		if i.UserInputType == Enum.UserInputType.MouseButton1 or i.UserInputType == Enum.UserInputType.Touch then press() end
	end))
	ctx.after(UserInputService.InputBegan:Connect(function(i, used)
		if not used and (i.UserInputType == Enum.UserInputType.MouseButton1 or i.UserInputType == Enum.UserInputType.Touch or i.KeyCode == Enum.KeyCode.Space or i.KeyCode == Enum.KeyCode.ButtonA) then press() end
	end))
	ctx.after(UserInputService.InputEnded:Connect(function(i)
		if i.UserInputType == Enum.UserInputType.MouseButton1 or i.UserInputType == Enum.UserInputType.Touch or i.KeyCode == Enum.KeyCode.Space or i.KeyCode == Enum.KeyCode.ButtonA then release() end
	end))
	ctx.every(function(dt)
		stream.Transparency = if holding then 0.1 else 1
		tap.CFrame = if holding then tapHome * CFrame.Angles(0, math.rad(70), 0) else tapHome
		if not holding then return end
		local p = info.pours[k]
		v = math.min(1, v + p.rate * dt)
		draw(v, p.turn)
		if v >= 1 then release() end
	end)
	ready()
	return {
		poured = function(n, score, last)
			local p = info.pours[n]
			Hud.shout(score .. "%", if v < p.turn then "Too soon: it never turned pink" elseif score >= 90 then "Just as it turned. Beautiful!" elseif score >= 60 then "Nearly. A drop less next time" else "Too much! It went dark pink", if score >= 60 then C.lime else C.no, 1.9)
			if score >= 90 then Hud.tune({ 1.2, 1.5, 1.8 }) elseif score >= 60 then Hud.sound("good") else Hud.sound("bad") end
			if last then return end
			task.delay(2, function()
				if not ctx.live() then return end
				k = n + 1
				ready()
			end)
		end,
	}
end
