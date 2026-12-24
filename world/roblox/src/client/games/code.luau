-- Code the Robot: build a program from blocks, watch it run, fix it.
return function(ctx)
	local Hud, C, Rules = ctx.Hud, ctx.World.Colours, ctx.Rules
	local screen = ctx.find("Screen").Words
	local robot, battery, walls = ctx.find("Robot"), ctx.find("Battery"), {}
	for i = 1, 6 do walls[i] = ctx.find("Wall" .. i) end
	local before = { robot = robot:GetPivot(), battery = battery:GetPivot(), code = screen.Code.Text, note = screen.Note.Text }
	local hidden = walls[1]:GetPivot()
	local level, program, running = 1, "", false

	local function tile(x, y) return ctx.find(("Tile_%d_%d"):format(x, y)) end
	local base = tile(1, 1).CFrame
	local step = 7.5
	-- where a square is, also one step off the edge of the board
	local function spot(x, y, d) return base * CFrame.new((x - 1) * step, 0.45, -(y - 1) * step) * CFrame.Angles(0, -math.rad(d * 90), 0) end
	ctx.after(function()
		robot:PivotTo(before.robot)
		battery:PivotTo(before.battery)
		for _, w in walls do w:PivotTo(hidden) end
		screen.Code.Text, screen.Note.Text = before.code, before.note
	end)
	ctx.controls(false)
	local mid = (tile(3, 3).Position + tile(4, 4).Position) / 2
	ctx.camera(CFrame.lookAt(mid + base.LookVector * -40 + Vector3.new(0, 46, 0), mid + base.LookVector * 5))

	local panel = Hud.panel(640, 172)
	ctx.after(function() Hud.drop(panel) end)
	local slots = Hud.make("Frame", { BackgroundTransparency = 1, Position = UDim2.fromOffset(16, 12), Size = UDim2.fromOffset(608, 60), Parent = panel }, {
		Hud.make("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, HorizontalAlignment = Enum.HorizontalAlignment.Center, Padding = UDim.new(0, 6), SortOrder = Enum.SortOrder.LayoutOrder }),
	})
	local LOOK = {
		F = { "Go", "robot.forward()", Color3.fromRGB(126, 214, 140) }, L = { "Left", "robot.left()", Color3.fromRGB(127, 182, 232) },
		R = { "Right", "robot.right()", Color3.fromRGB(168, 150, 232) }, O = { "Repeat", "# and again, from the top", Color3.fromRGB(246, 187, 131) },
	}
	local boxes = {}
	local function write(now)
		local L = Rules.RobotLevels[level]
		for _, b in boxes do b:Destroy() end
		boxes = {}
		local lines = {}
		for i = 1, L.slots do
			local s = string.sub(program, i, i)
			local look = LOOK[s]
			boxes[i] = Hud.text({ LayoutOrder = i, Text = if look then look[1] else tostring(i), Font = Enum.Font.GothamBold, TextSize = 15, TextColor3 = if look then C.night else C.moss, BackgroundTransparency = 0, BackgroundColor3 = if now == i then C.cream elseif look then look[3] else C.forest, Size = UDim2.fromOffset(math.min(62, 602 / L.slots - 6), 58), Parent = slots })
			Hud.round(12).Parent = boxes[i]
			if look then table.insert(lines, (if now == i then "> " else "  ") .. look[2]) end
		end
		if L.loop and string.sub(program, -1) == "O" then
			table.insert(lines, 1, "while not at_battery:")
			lines[#lines] = nil
			for i = 2, #lines do lines[i] = "  " .. lines[i] end
		end
		screen.Code.Text = if #lines > 0 then table.concat(lines, "\n") else "# your code goes here"
	end
	local function set()
		local L = Rules.RobotLevels[level]
		robot:PivotTo(spot(L.start[1], L.start[2], L.start[3]))
		battery:PivotTo(spot(L.goal[1], L.goal[2], 0))
		for i, w in walls do
			local at = L.walls[i]
			w:PivotTo(if at then spot(at[1], at[2], 0) else hidden)
		end
	end
	local repeatButton
	local function load()
		program, running = "", false
		local L = Rules.RobotLevels[level]
		set()
		write()
		repeatButton.Visible = L.loop == true
		screen.Note.Text = ("Board %d of 4"):format(level)
		Hud.goal(("Board %d of 4"):format(level), L.tip)
	end
	local function add(s)
		local L = Rules.RobotLevels[level]
		if running or string.sub(program, -1) == "O" then return end
		if #program >= L.slots then
			Hud.shout("Full!", ("This board has %d steps. Undo one."):format(L.slots), C.peach, 1.4)
			return
		end
		program ..= s
		write()
	end
	local x = 16
	local function key(label, w, colour, f, ink)
		local b = Hud.button({ Text = label, TextSize = 18, Position = UDim2.fromOffset(x, 92), Size = UDim2.fromOffset(w, 62), BackgroundColor3 = colour, TextColor3 = ink or C.night, Parent = panel }, f)
		x += w + 8
		return b
	end
	key("Go", 88, LOOK.F[3], function() add("F") end)
	key("Left", 88, LOOK.L[3], function() add("L") end)
	key("Right", 88, LOOK.R[3], function() add("R") end)
	repeatButton = key("Repeat", 98, LOOK.O[3], function() if #program > 0 then add("O") end end)
	key("Undo", 84, C.brand, function()
		if running then return end
		program = string.sub(program, 1, -2)
		write()
	end, C.cream)
	key("Run", 122, C.lime, function()
		if running or #program == 0 then return end
		running = true
		local mine, L = level, Rules.RobotLevels[level]
		set()
		ctx.send(level, program) -- the server runs it too, and its answer is the one that counts
		local path, how = Rules.robot(L, program)
		task.spawn(function()
			local steps = string.gsub(program, "O", "")
			for i = 2, #path do
				if not ctx.live() then return end
				write((i - 2) % #steps + 1)
				local from, to = path[i - 1], path[i]
				local a, b = spot(from[1], from[2], from[3]), spot(to[1], to[2], to[3])
				local bump = how == "wall" and i == #path
				for t = 1, 9 do
					local k = t / 9
					if bump then k = math.sin(k * math.pi) * 0.3 end
					robot:PivotTo(a:Lerp(b, k) * CFrame.new(0, math.sin(t / 9 * math.pi) * 0.5, 0))
					task.wait()
				end
				Hud.sound(if bump then "bad" else "tick")
				task.wait(0.09)
			end
			if not ctx.live() then return end
			write()
			if how == "goal" then
				Hud.tune({ 1.2, 1.5, 1.9 })
				Hud.shout("It works!", if L.loop then "A few lines did the work of many. That is a loop." else nil, C.lime, 1.6)
				task.wait(1.5)
				if not ctx.live() then return end
				if mine == 4 then
					ctx.send("seen")
				else
					level = mine + 1
					load()
				end
			else
				Hud.shout(if how == "wall" then "Bonk!" else "Not there yet", if how == "wall" then "Something was in the way. Change one step and run again." else "The steps ran out before the battery.", C.peach, 2)
				task.wait(0.8)
				if not ctx.live() then return end
				set()
				running = false
			end
		end)
	end)
	Hud.fit()
	load()
	return {}
end
