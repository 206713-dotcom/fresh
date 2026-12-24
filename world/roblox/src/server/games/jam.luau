-- Colour Floor: get to the colour that is called. Everyone on the stage plays together.
return function(Host)
	local M = {}
	local ROUNDS = 8
	local COLOURS = {
		{ "Red", Color3.fromRGB(238, 90, 72) }, { "Yellow", Color3.fromRGB(250, 200, 80) }, { "Green", Color3.fromRGB(112, 208, 96) },
		{ "Blue", Color3.fromRGB(76, 160, 240) }, { "Purple", Color3.fromRGB(160, 116, 240) }, { "Pink", Color3.fromRGB(250, 150, 200) },
	}
	local playing, waiting = {}, {}
	local model = Host.world.jam
	local screen = model:FindFirstChild("Call", true)
	local tiles, rng = {}, Random.new()
	for x = 1, 6 do
		for z = 1, 6 do table.insert(tiles, model:FindFirstChild(("Floor_%d_%d"):format(x, z), true)) end
	end
	local top = tiles[1].Position.Y
	local colourOf = {}

	local function say(text, sub, colour)
		screen.Words.Text.Text, screen.Words.Sub.Text = text, sub
		screen.Words.Text.TextColor3 = colour or Color3.fromRGB(255, 253, 245)
	end
	local function paint() -- six tiles of each colour, shuffled
		local bag = {}
		for i = 1, 36 do bag[i] = (i - 1) % 6 + 1 end
		for i = 36, 2, -1 do
			local j = rng:NextInteger(1, i)
			bag[i], bag[j] = bag[j], bag[i]
		end
		for i, tile in tiles do
			colourOf[i] = bag[i]
			tile.Color, tile.Transparency, tile.CanCollide = COLOURS[bag[i]][2], 0, true
		end
	end
	local function keep(colour)
		for i, tile in tiles do
			if colourOf[i] ~= colour then tile.Transparency, tile.CanCollide = 1, false end
		end
	end
	local function out(player, round)
		playing[player] = nil
		local lasted = round - 1
		Host.finish(player, "jam", if lasted >= 5 then 2 elseif lasted >= 2 then 1 else 0, ("You lasted %d of %d rounds."):format(lasted, ROUNDS))
	end
	local function check(round) -- anyone below the floor is out
		for player in table.clone(playing) do
			local root = Host.root(player)
			if not Host.playing(player, "jam") then playing[player] = nil
			elseif not root or root.Position.Y < top - 1 then out(player, round) end
		end
	end
	local function watch(seconds, round)
		local t = os.clock()
		while os.clock() - t < seconds do
			task.wait(0.1)
			check(round)
		end
	end

	local function match()
		for round = 1, ROUNDS do
			if not next(playing) then return end
			paint()
			say("Get ready", ("Round %d of %d"):format(round, ROUNDS))
			for player in playing do Host.tell(player, "room", "ready", { k = round, of = ROUNDS, left = 0 }) end
			watch(1.6, round)
			local pick = rng:NextInteger(1, 6)
			local secs = math.max(2, 5.4 - round * 0.45)
			say(COLOURS[pick][1], ("%.1f seconds"):format(secs), COLOURS[pick][2])
			for player in playing do Host.tell(player, "room", "call", { name = COLOURS[pick][1], colour = COLOURS[pick][2], secs = secs, k = round, of = ROUNDS }) end
			watch(secs, round)
			keep(pick)
			watch(2.2, round)
		end
		for player in table.clone(playing) do
			playing[player] = nil
			Host.finish(player, "jam", 3, "You lasted all 8 rounds. Unstoppable!")
		end
	end

	function M.join(player)
		waiting[player] = true
		if not next(playing) then Host.put(player, Host.spot("jam", "Start").CFrame) end
		Host.tell(player, "start", { id = "jam", wait = next(playing) ~= nil })
	end
	function M.leave(player) waiting[player], playing[player] = nil, nil end

	task.spawn(function()
		while true do
			if not next(waiting) then
				task.wait(0.5)
				continue
			end
			paint()
			for left = 6, 1, -1 do
				say("Starting in " .. left, "Anyone can still join")
				for player in waiting do Host.tell(player, "room", "soon", left) end
				task.wait(1)
			end
			for player in waiting do
				if Host.playing(player, "jam") then
					playing[player] = true
					Host.put(player, Host.spot("jam", "Start").CFrame * CFrame.new(rng:NextNumber(-12, 12), 0, rng:NextNumber(-12, 12)))
				end
			end
			waiting = {}
			local ok, err = pcall(match)
			if not ok then
				warn("Colour Floor stopped: " .. tostring(err))
				for player in table.clone(playing) do Host.finish(player, "jam", 0, "Something went wrong. Have another go!") end
			end
			playing = {}
			paint()
			say("Fresh Jam", "Build something in a weekend")
		end
	end)
	return M
end
