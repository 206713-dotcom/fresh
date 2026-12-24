-- Knight's Path: tap a glowing square; your avatar jumps like a knight.
local UserInputService = game:GetService("UserInputService")
return function(ctx, info)
	local Hud, C, Rules = ctx.Hud, ctx.World.Colours, ctx.Rules
	local squares, back, star = {}, {}, ctx.find("Star")
	local starHome = star:GetPivot()
	for i = 1, 64 do
		squares[i] = ctx.find("Sq" .. i)
		back[i] = { squares[i].Color, squares[i].Material }
	end
	local at, busy, k = info.start, true, 1
	local shut = {}
	for _, i in info.shut do shut[i] = true end
	local function plain()
		for i, s in squares do s.Color, s.Material = if shut[i] then C.no else back[i][1], back[i][2] end
	end
	local function show()
		plain()
		for _, m in Rules.knightMoves(at) do
			if shut[m] then continue end
			squares[m].Color, squares[m].Material = if m == info.targets[k] then C.peach else C.yes, Enum.Material.Neon
		end
	end
	local spin = 0
	ctx.every(function(dt)
		spin += dt * 2
		local t = info.targets[k]
		if t then star:PivotTo(CFrame.new(squares[t].Position + Vector3.new(0, 5.5 + math.sin(spin) * 0.5, 0)) * CFrame.Angles(0, spin, 0)) end
	end)
	ctx.after(function()
		shut = {}
		plain()
		star:PivotTo(starHome)
	end)
	ctx.controls(false)
	local mid = (squares[1].Position + squares[64].Position) / 2
	local up = (squares[57].Position - squares[1].Position).Unit -- away from the plaza
	ctx.camera(CFrame.lookAt(mid - up * 48 + Vector3.new(0, 56, 0), mid - up * 3))

	local function stand(cf)
		if ctx.player.Character and ctx.root() then
			ctx.root().AssemblyLinearVelocity = Vector3.zero
			ctx.player.Character:PivotTo(cf)
		end
	end
	local function place(i, lift) return CFrame.lookAlong(squares[i].Position + Vector3.new(0, 3.6 + (lift or 0), 0), up) end
	local function count(moves) Hud.goal(("Star %d of 3"):format(math.min(k, 3)), ("Moves: %d. It can be done in %d."):format(moves, info.best)) end
	task.delay(0.3, function()
		if not ctx.live() then return end
		stand(place(at))
		busy = false
		show()
	end)
	count(0)

	local look = RaycastParams.new()
	look.FilterType = Enum.RaycastFilterType.Include
	look.FilterDescendantsInstances = squares
	ctx.after(UserInputService.InputBegan:Connect(function(input, used)
		if used or busy then return end
		if input.UserInputType ~= Enum.UserInputType.MouseButton1 and input.UserInputType ~= Enum.UserInputType.Touch then return end
		local ray = workspace.CurrentCamera:ScreenPointToRay(input.Position.X, input.Position.Y)
		local hit = workspace:Raycast(ray.Origin, ray.Direction * 600, look)
		local i = hit and tonumber(string.sub(hit.Instance.Name, 3))
		if not i then return end
		if shut[i] then
			Hud.shout("Guarded", "Red squares are out of bounds", C.no, 1.2)
		elseif table.find(Rules.knightMoves(at), i) then
			busy = true
			ctx.send(i)
			task.delay(2, function() busy = false end)
		else
			Hud.shout("Not a knight move", "Two one way, then one to the side", C.peach, 1.2)
		end
	end))
	return {
		moved = function(i, moves, got, nextStar)
			local from, to = place(at), place(i)
			at = i
			plain()
			for t = 1, 16 do
				if not ctx.live() then return end
				stand(from:Lerp(to, t / 16) + Vector3.new(0, math.sin(t / 16 * math.pi) * 8, 0))
				task.wait()
			end
			Hud.sound("tick")
			k = nextStar
			count(moves)
			if got then
				Hud.tune({ 1.2, 1.5, 1.9 })
				Hud.shout(if k > 3 then "All three!" else "Star!", nil, C.lime, 1.1)
			end
			if k <= 3 then
				busy = false
				show()
			end
		end,
	}
end
