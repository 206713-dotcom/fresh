-- Prime Bridge
return function(ctx, info)
	local Hud, C, row, asked = ctx.Hud, ctx.World.Colours, 0, 0
	local tiles = {}
	for r = 1, 12 do
		tiles[r] = {}
		for c = 1, 3 do
			local g = ctx.find(("Tile_%d_%d"):format(r, c))
			local top = g:FindFirstChild("Top")
			tiles[r][c] = { group = g, top = top, home = g:GetPivot(), colour = top.Color }
			top.Words.Text.Text = tostring(info.rows[r][c])
		end
	end
	ctx.after(function()
		for _, line in tiles do
			for _, t in line do
				t.group:PivotTo(t.home)
				t.top.Color, t.top.CanCollide, t.top.Words.Text.Text = t.colour, true, "?"
			end
		end
	end)
	local function aim()
		if row < 12 then
			ctx.point(nil)
			Hud.goal(("Row %d of 12"):format(row + 1), ctx.place.how)
		else
			ctx.point(ctx.find("End").Position, "Observatory")
			Hud.goal("You made it across!", "Walk to the observatory.")
		end
	end
	aim()
	Hud.clock(nil)
	ctx.every(function()
		local root = ctx.root()
		if not root or os.clock() - asked < 0.35 then return end
		if row >= 12 then
			if (root.Position - ctx.find("End").Position).Magnitude < 10 then
				asked = os.clock()
				ctx.send("end")
			end
			return
		end
		for r = row + 1, math.min(12, row + 3) do
			for c, t in tiles[r] do
				local p = t.home:PointToObjectSpace(root.Position)
				if math.abs(p.X) < 4.9 and math.abs(p.Z) < 4.2 and p.Y > 0 and p.Y < 5.2 and t.top.CanCollide then
					asked = os.clock()
					ctx.send(r, c)
					return
				end
			end
		end
	end)
	return {
		prime = function(r, c)
			row = r
			tiles[r][c].top.Color = C.yes
			Hud.tune({ 0.9 + r * 0.08 })
			aim()
		end,
		miss = function(r, c, why)
			local t = tiles[r][c]
			t.top.Color, t.top.CanCollide = C.no, false
			Hud.sound("bad")
			Hud.shout(why, "So it is not prime", C.no, 1.9)
			for i = 1, 14 do
				if not ctx.live() then return end
				t.group:PivotTo(t.home * CFrame.new(0, -i * i * 0.12, 0) * CFrame.Angles(math.rad(i * 3), 0, 0))
				task.wait()
			end
			task.wait(1)
			if not ctx.live() then return end
			t.group:PivotTo(t.home * CFrame.new(0, -7, 0)) -- left hanging, so nobody makes the same mistake twice
		end,
		skip = function() Hud.shout("One row at a time", nil, C.peach, 1.3) end,
	}
end
