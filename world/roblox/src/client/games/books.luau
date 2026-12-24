-- Book Tower
return function(ctx, info)
	local Hud, C, at, asked = ctx.Hud, ctx.World.Colours, 0, 0
	local gates, keep = {}, {}
	for i = 1, 5 do
		local g = ctx.find("Gate" .. i)
		gates[i] = { yes = g:FindFirstChild("True"), no = g:FindFirstChild("False"), board = g.Board.Words }
		for _, door in { gates[i].yes, gates[i].no } do keep[door] = { door.Transparency, door.CanCollide, door.Color } end
		gates[i].board.Subject.Text, gates[i].board.Text.Text = ("Gate %d · %s"):format(i, info.ask[i][1]), info.ask[i][2]
	end
	ctx.after(function()
		for door, was in keep do door.Transparency, door.CanCollide, door.Color, door.Words.Enabled = was[1], was[2], was[3], true end
		for i, g in gates do g.board.Subject.Text, g.board.Text.Text = "Gate " .. i, "True or false?" end
	end)
	local function aim()
		local g = gates[at + 1]
		if g then
			ctx.point((g.yes.Position + g.no.Position) / 2, "Gate " .. at + 1)
			Hud.goal(info.ask[at + 1][2], if ctx.gold then "One wrong door and the climb is over." else "True or false? Walk into a door.")
		else
			ctx.point(ctx.find("Top").Position, "The top")
			Hud.goal("Run to the top!", "The last book is open for you.")
		end
	end
	aim()
	Hud.clock(nil)
	ctx.every(function()
		local root = ctx.root()
		if not root or os.clock() - asked < 0.5 then return end
		local g = gates[at + 1]
		if not g then
			if (root.Position - ctx.find("Top").Position).Magnitude < 13 then
				asked = os.clock()
				ctx.send("top")
			end
			return
		end
		for door, answer in { [g.yes] = true, [g.no] = false } do
			local p = door.CFrame:PointToObjectSpace(root.Position)
			if math.abs(p.X) < 2.5 and math.abs(p.Z) < 2.6 and math.abs(p.Y) < 6 then
				asked = os.clock()
				ctx.send(at + 1, answer)
				return
			end
		end
	end)
	return {
		gate = function(i, good, truth, why)
			at = i
			local g = gates[i]
			local open, shut = if truth then g.yes else g.no, if truth then g.no else g.yes
			open.Transparency, open.CanCollide, open.Words.Enabled = 1, false, false
			shut.Color = Color3.fromRGB(70, 74, 78)
			g.board.Subject.Text, g.board.Text.Text = if good then "Right!" else "Not this time", why
			Hud.shout(if good then "Right!" else (if truth then "It is true" else "It is false"), why, if good then C.lime else C.no, 2.6)
			if good then Hud.tune({ 1.2, 1.6 }) else Hud.sound("bad") end
			aim()
		end,
	}
end
