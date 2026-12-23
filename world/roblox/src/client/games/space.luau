-- Moon Walk: the rocket flies you up, then a beam shows the nearest thing still to find.
return function(ctx)
	local Hud, C = ctx.Hud, ctx.World.Colours
	local rocket, left, up, asked = ctx.find("Rocket"), {}, false, {}
	for i = 1, 8 do left[i] = ctx.find("Find" .. i) end

	-- lift-off
	local home = rocket:GetPivot()
	local base = ctx.model:FindFirstChild("Arrive", true).CFrame
	ctx.controls(false)
	ctx.camera(CFrame.lookAt((base * CFrame.new(-26, 12, 6)).Position, home.Position))
	Hud.goal("Lift-off!", "Hold on.")
	ctx.after(function() rocket:PivotTo(home) end)
	task.spawn(function()
		for n = 3, 1, -1 do
			if not ctx.live() then return end
			Hud.shout(tostring(n), nil, C.peach, 0.6)
			Hud.sound("tick")
			task.wait(0.6)
		end
		Hud.sound("go")
		local t = 0
		while t < 2.3 and ctx.live() do
			t += task.wait()
			rocket:PivotTo(home + Vector3.new((math.random() - 0.5) * 0.3, t * t * t * 9, (math.random() - 0.5) * 0.3))
			if t > 1.9 and not up then
				up = true
				task.spawn(Hud.fade, true, 0.35)
			end
		end
		if not ctx.live() then
			Hud.fade(false)
			return
		end
		ctx.send("up")
		task.wait(3) -- if the server never answered, do not leave the screen dark
		Hud.fade(false)
	end)

	local on = false
	ctx.every(function()
		local root = ctx.root()
		if not on or not root then return end
		local best, near = nil, math.huge
		for i, find in left do
			local d = (find.Position - root.Position).Magnitude
			if d < near then best, near = i, d end
		end
		if not best then return end
		ctx.point(left[best].Position, left[best]:GetAttribute("Title"))
		if near < 9 and os.clock() - (asked[best] or 0) > 0.5 then
			asked[best] = os.clock()
			ctx.send(best)
		end
	end)
	return {
		up = function()
			on = true
			ctx.controls(true)
			ctx.camera(nil)
			Hud.goal("Find 8 things", ctx.place.how)
			Hud.clock(ctx.place.limit)
			Hud.fade(false, 0.5)
		end,
		found = function(i, n)
			local find = left[i]
			left[i] = nil
			Hud.tune({ 1 + n * 0.08, 1.3 + n * 0.08 })
			Hud.goal(("%d of 8 found"):format(n))
			if find then Hud.shout(find:GetAttribute("Title"), find:GetAttribute("Fact"), C.lime, 2.6) end
		end,
	}
end
