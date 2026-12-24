-- Everything to do between the games: daily quests, hidden cubes, star showers, and the things Sparks buy.
-- As with the games, a player's screen only asks; this checks and pays.
return function(Host, here, pay, state)
	local World, Looks = Host.World, Host.Looks
	local Extras = {}

	---------------------------------------------------------------- daily quests: the day changes at midnight UTC
	local function today() return os.time() // 86400 end
	local function fresh(me)
		local data = me.save.data
		if data.day ~= today() then data.day, data.did = today(), { 0, 0, 0 } end
		return World.today(data.day), data
	end
	function Extras.did(player, kind, n, id)
		local me = here[player]
		if not me then return end
		local quests, data = fresh(me)
		for i, q in quests do
			if q.kind ~= kind or q.id and q.id ~= id or data.did[i] >= q.goal then continue end
			data.did[i] = math.min(q.goal, data.did[i] + n)
			me.save.dirty = true
			if data.did[i] < q.goal then continue end
			pay(player, World.QuestPay)
			Host.tell(player, "quest", q.text, World.QuestPay)
			local all = true
			for k, other in quests do all = all and data.did[k] >= other.goal end
			if all then
				data.streak += 1
				pay(player, World.DayPay)
				Host.tell(player, "quest", "All three quests done!", World.DayPay)
			end
		end
	end

	---------------------------------------------------------------- what the player's screen is told
	local function count(t) local n = 0 for _ in t do n += 1 end return n end
	function Extras.view(me)
		local quests, data = fresh(me)
		local list = {}
		for i, q in quests do list[i] = { text = q.text, goal = q.goal, did = data.did[i] } end
		return {
			points = data.points - data.spent, total = data.points, stars = data.stars, gold = data.gold, cubes = data.cubes, found = count(data.cubes),
			owned = data.owned, wear = data.wear, quests = list, days = data.streak,
		}
	end
	-- others see what you wear through these
	function Extras.dress(player)
		local me = here[player]
		if not me then return end
		for _, kind in Looks.Kinds do
			local id = me.save.data.wear[kind[1]]
			if not Looks.ById[id or ""] then id = if kind[1] == "glider" then "leaf" else "" end
			player:SetAttribute(kind[1], id)
		end
	end

	---------------------------------------------------------------- the shop
	local AllCubes = (#World.Places + 1) * World.CubesEach
	function Extras.earned(data, look) -- the two things that cannot be bought
		if look.needs == "cubes" then return count(data.cubes) >= AllCubes end
		if look.needs == "crowns" then return count(data.gold) >= 5 end
		return look.price == 0
	end
	function Extras.wear(player, id)
		local me, look = here[player], Looks.ById[id]
		if not me or not look then return end
		local data = me.save.data
		if not data.owned[id] then
			if not Extras.earned(data, look) then
				if look.needs or data.points - data.spent < look.price then return end
				data.spent += look.price
			end
			data.owned[id] = true
			Host.tell(player, "bought", id)
			data.wear[look.kind] = nil
		end
		data.wear[look.kind] = if data.wear[look.kind] == id then "" else id -- a second press takes it off
		me.save.dirty = true
		Extras.dress(player)
		state(player)
	end

	---------------------------------------------------------------- hidden cubes
	function Extras.cube(player, name)
		local me = here[player]
		if not me or type(name) ~= "string" or me.save.data.cubes[name] then return end
		local id, n = string.match(name, "^(%a+)(%d)$")
		if id ~= "plaza" and not World.ById[id or ""] then return end
		local cube = Host.spot(id, "Cube" .. n)
		if not cube or not Host.near(player, cube:GetPivot().Position, 15) then return end
		me.save.data.cubes[name] = true
		pay(player, World.CubePay)
		Host.tell(player, "cube", name, count(me.save.data.cubes), AllCubes, World.CubePay)
		state(player)
	end

	---------------------------------------------------------------- star showers
	local S = World.Shower
	local now, charge, last = nil, 0, os.clock()
	workspace:SetAttribute("Charge", 0)
	local function shower()
		charge, last = 0, os.clock()
		workspace:SetAttribute("Charge", 0)
		now = { seed = math.random(1, 2 ^ 30), t0 = os.clock(), got = {} }
		now.stars = World.falling(now.seed)
		for player in here do Host.tell(player, "shower", now.seed) end
	end
	function Extras.charge(n)
		if now then return end
		charge += n
		workspace:SetAttribute("Charge", math.min(1, charge / S.charge))
		if charge >= S.charge then task.delay(4, shower) end
	end
	function Extras.catch(player, i)
		local star = now and type(i) == "number" and now.stars[i]
		if not star then return end
		local t, got = os.clock() - now.t0, now.got[player] or {}
		now.got[player] = got
		if got[i] or t < star.at - 0.5 or not Host.near(player, Vector3.new(star.x, 3, star.z), 13) then return end
		got[i] = true
		pay(player, S.pay)
		Extras.did(player, "catch", 1)
		Host.tell(player, "caught", i)
		state(player)
	end
	function Extras.join(player) -- someone who arrives in the middle of one sees the rest of it
		if now then Host.tell(player, "shower", now.seed, os.clock() - now.t0) end
	end

	---------------------------------------------------------------- gliding and launch pads, for the quests; and where each player is
	function Extras.air(player, on)
		player:SetAttribute("Gliding", on == true)
	end
	function Extras.launch(player, id)
		local me = here[player]
		if me and (id == "plaza" or World.ById[id]) and os.clock() - (me.launched or -9) > 1.5 then
			me.launched = os.clock()
			Extras.did(player, "launch", 1)
			state(player)
		end
	end
	function Extras.tick(dt)
		if now and os.clock() - now.t0 > S.lasts then now = nil end
		if not now and os.clock() - last > S.every then shower() end
		for player, me in here do
			local root = Host.root(player)
			if not root or me.run then continue end
			if player:GetAttribute("Gliding") then
				me.glided = (me.glided or 0) + dt
				if me.glided >= 1 then
					local whole = math.floor(me.glided)
					me.glided -= whole
					Extras.did(player, "glide", whole)
					me.stale = true
				end
			elseif me.stale then
				me.stale = false
				state(player)
			end
			-- the island they stand on is where a fall puts them back
			for id, home in Extras.homes do
				local d = root.Position - home
				if d.Y > -4 and Vector3.new(d.X, 0, d.Z).Magnitude < World.IsleRadius + 12 then
					me.place = id
					me.seen = me.seen or {}
					if id ~= "plaza" and not me.seen[id] then
						me.seen[id] = true
						Extras.did(player, "islands", 1)
						state(player)
					end
				end
			end
		end
	end
	Extras.homes = { plaza = Vector3.zero }
	for id in World.ById do
		local arrive = Host.spot(id, "Arrive").CFrame
		Extras.homes[id] = (arrive * CFrame.new(0, 0, -(World.IsleRadius - 11))).Position
	end
	return Extras
end
