-- Writes down what the player's screen looks like at a moment, at phone and iPad sizes, for test/screens.mjs to draw.
local serde, fs, roblox = require("@lune/serde"), require("@lune/fs"), require("@lune/roblox")
return function(Sim, game, gui, hud, path)
	local shots = {}
	local function dump(i)
		local o = { c = i.ClassName, n = i.Name, k = {} }
		local function u(v) return { v.X.Scale, v.X.Offset, v.Y.Scale, v.Y.Offset } end
		local function h(c) return { math.round(c.R * 255), math.round(c.G * 255), math.round(c.B * 255) } end
		if i:IsA("GuiObject") then
			if not i.Visible then return nil end
			o.p, o.s, o.a, o.bg, o.bt, o.o, o.z = u(i.Position), u(i.Size), { i.AnchorPoint.X, i.AnchorPoint.Y }, h(i.BackgroundColor3), i.BackgroundTransparency, i.LayoutOrder, i.ZIndex
			if i:IsA("TextLabel") or i:IsA("TextButton") then o.t, o.ts, o.tc, o.tt, o.f, o.x, o.y = i.Text, i.TextSize, h(i.TextColor3), i.TextTransparency, i.FontFace.Family:match("([%w]+)%.json") .. i.FontFace.Weight.Value, i.TextXAlignment.Name, i.TextYAlignment.Name end
			if i:IsA("ViewportFrame") then -- the little model inside, as boxes and balls seen by its camera
				local cam, parts = i:FindFirstChildOfClass("Camera"), {}
				for _, p in i:GetDescendants() do
					if not p:IsA("BasePart") or p.Transparency >= 1 then continue end
					local q, points = p.CFrame, {}
					for x = -1, 1, 2 do for y = -1, 1, 2 do for z = -1, 1, 2 do
						if p:IsA("WedgePart") and y == 1 and z == -1 then continue end
						local at = cam.CFrame:PointToObjectSpace(q * roblox.Vector3.new(p.Size.X * x / 2, p.Size.Y * y / 2, p.Size.Z * z / 2))
						table.insert(points, { at.X / -at.Z, at.Y / -at.Z })
					end end end
					local mid = cam.CFrame:PointToObjectSpace(q.Position)
					table.insert(parts, { far = -mid.Z, pts = points, c = h(p.Color), ball = p:IsA("Part") and p.Shape == roblox.Enum.PartType.Ball and p.Size.X / 2 / -mid.Z or nil, at = { mid.X / -mid.Z, mid.Y / -mid.Z } })
				end
				table.sort(parts, function(a, b) return a.far > b.far end)
				o.model, o.view = parts, math.tan(math.rad(cam.FieldOfView / 2))
			end
		elseif i.ClassName == "UIScale" then o.scale = i.Scale
		elseif i.ClassName == "UICorner" then o.r = i.CornerRadius.Offset
		elseif i.ClassName == "UIStroke" then o.line, o.lt, o.lw = h(i.Color), i.Transparency, i.Thickness
		elseif i.ClassName == "UIListLayout" then o.pad, o.al = i.Padding.Offset, i.HorizontalAlignment.Name
		elseif i.ClassName == "UIGridLayout" then o.cell, o.gap = u(i.CellSize), u(i.CellPadding) end
		for _, k in i:GetChildren() do if k:IsA("GuiBase") or k:IsA("UIBase") then table.insert(o.k, dump(k)) end end
		return o
	end
	return function(name)
		if not path then return end
		local cam = game:GetService("Workspace").CurrentCamera
		local was = cam.ViewportSize
		shots[name] = {}
		for size, at in { phone = { 844, 390 }, ipad = { 1180, 820 }, upright = { 390, 844 } } do
			cam.ViewportSize = roblox.Vector2.new(at[1], at[2])
			hud.fit()
			shots[name][size] = dump(gui)
		end
		cam.ViewportSize = was
		hud.fit()
		fs.writeFile(path, serde.encode("json", shots))
	end
end
