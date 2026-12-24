-- Deep Answer: everyone on the island plays the same five questions together.
return function(Host)
	local M = {}
	local ROUNDS, THINK, LOOK = 5, 12, 5
	local playing, waiting = {}, {} -- [player] = depth so far / true
	local model = Host.world.krillion
	local screen = model:FindFirstChild("Question", true)
	local pads = {}
	for i = 1, 4 do
		local pad = model:FindFirstChild("Pad" .. i, true)
		local parts = {}
		for _, p in pad:GetDescendants() do
			if p:IsA("BasePart") then parts[p] = p.CanCollide end
		end
		pads[i] = { model = pad, home = pad:GetPivot(), words = pad.Answer.Words.Text, parts = parts }
	end
	local rng = Random.new()

	local function say(text, sub)
		screen.Words.Text.Text, screen.Words.Sub.Text = text, sub
	end
	local function solid(pad, on)
		for part, was in pad.parts do part.CanCollide = on and was end
	end
	local function reset()
		for _, pad in pads do
			solid(pad, true)
			pad.model:PivotTo(pad.home)
		end
	end
	local function standing(player)
		local root = Host.root(player)
		if not root then return nil end
		for i, pad in pads do
			local p = pad.home:PointToObjectSpace(root.Position)
			if math.abs(p.X) < 7.4 and math.abs(p.Z) < 7.4 and p.Y > 0 and p.Y < 16 then return i end
		end
		return nil
	end
	local function everyone(...)
		for player in playing do Host.tell(player, "room", ...) end
	end
	local function tidy() -- people who walked away or left
		for player in playing do
			if not Host.playing(player, "krillion") then playing[player] = nil end
		end
	end

	local function match(list)
		local best = 0
		for k = 1, ROUNDS do
			tidy()
			if not next(playing) then return end
			local q = table.remove(list, rng:NextInteger(1, #list))
			local slots = { { q.wrong, 0 }, q.right[1], q.right[2], q.right[3] }
			for i = 4, 2, -1 do
				local j = rng:NextInteger(1, i)
				slots[i], slots[j] = slots[j], slots[i]
			end
			local deepest, names, bad = 0, {}, 0
			for i, s in slots do
				pads[i].words.Text = s[1]
				names[i] = s[1]
				deepest = math.max(deepest, s[2])
				if s[2] == 0 then bad = i end
			end
			best += deepest * 100
			say(q.q, ("Question %d of %d"):format(k, ROUNDS))
			everyone("ask", { k = k, of = ROUNDS, q = q.q, names = names, secs = THINK })
			task.wait(THINK)
			local picks = {}
			for player in playing do picks[player] = standing(player) or 0 end
			-- the wrong pad goes under
			solid(pads[bad], false)
			for step = 1, 12 do
				pads[bad].model:PivotTo(pads[bad].home * CFrame.new(0, -step * 1.3, 0))
				task.wait()
			end
			say(("%s was wrong"):format(q.wrong), q.why)
			for player, pick in picks do
				if not playing[player] then continue end
				local depth = if pick > 0 then slots[pick][2] * 100 else 0
				playing[player] += depth
				Host.tell(player, "room", "mark", { pick = pick, depth = depth, deepest = depth == deepest * 100, bad = bad, total = playing[player], why = q.why, wrong = q.wrong })
			end
			task.wait(LOOK)
			reset()
			tidy()
			for player in playing do Host.put(player, Host.spot("krillion", "Start").CFrame) end
		end
		tidy()
		for player, depth in table.clone(playing) do
			playing[player] = nil
			local share = depth / best
			Host.finish(player, "krillion", if share >= 0.8 then 3 elseif share >= 0.5 then 2 elseif depth > 0 then 1 else 0, ("You dived %d m. The deepest possible was %d m."):format(depth, best))
		end
	end

	function M.join(player)
		waiting[player] = true
		Host.put(player, Host.spot("krillion", if next(playing) then "Deck" else "Start").CFrame)
		Host.tell(player, "start", { id = "krillion", wait = next(playing) ~= nil })
	end
	function M.leave(player) waiting[player], playing[player] = nil, nil end
	function M.floor() return Host.spot("krillion", "Start").Position.Y - 6 end
	function M.fell(run) Host.put(run.player, Host.spot("krillion", if playing[run.player] then "Start" else "Deck").CFrame) end

	task.spawn(function()
		while true do
			if not next(waiting) then
				task.wait(0.5)
				continue
			end
			for left = 6, 1, -1 do
				for player in waiting do Host.tell(player, "room", "soon", left) end
				task.wait(1)
			end
			for player in waiting do
				if Host.playing(player, "krillion") then
					playing[player] = 0
					Host.put(player, Host.spot("krillion", "Start").CFrame)
				end
			end
			waiting = {}
			local ok, err = pcall(match, table.clone(Host.Questions.Deep))
			if not ok then
				warn("Deep Answer stopped: " .. tostring(err))
				for player in table.clone(playing) do Host.finish(player, "krillion", 0, "Something went wrong. Have another go!") end
			end
			playing = {}
			reset()
			say("Deep Answer", "The rarest right answer dives deepest")
			for i, pad in pads do pad.words.Text = ({ "A", "B", "C", "D" })[i] end
		end
	end)
	return M
end
