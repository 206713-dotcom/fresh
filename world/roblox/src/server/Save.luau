-- Keeps each player's Sparks, stars and what they have found or bought between visits. Nothing about the person is stored.
-- points (all ever earned) and spent only ever go up, so two servers can never undo each other: what is left is the difference.
-- In Studio this needs File > Experience Settings > Security > Enable Studio Access to API Services; without it, it just
-- remembers until you stop playing.
local DataStoreService = game:GetService("DataStoreService")
local Save = {}

local ok, store = pcall(function() return DataStoreService:GetDataStore("FreshWorld1") end)
if not ok then store = nil end

local function try(times, f)
	for i = 1, times do
		local good, result = pcall(f)
		if good then return true, result end
		if i < times then task.wait(i) end
	end
	return false, nil
end
local function key(player) return "p" .. player.UserId end
local function number(n) return if type(n) == "number" and n == n then math.max(0, math.floor(n)) else 0 end
local function set(raw) -- { name = true }
	local out = {}
	for k, v in if type(raw) == "table" then raw else {} do
		if type(k) == "string" and v then out[k] = true end
	end
	return out
end
local function clean(raw)
	raw = if type(raw) == "table" then raw else {}
	local data = { points = number(raw.points), spent = number(raw.spent), plays = number(raw.plays), stars = {}, gold = set(raw.gold), cubes = set(raw.cubes), owned = set(raw.owned), wear = {}, day = number(raw.day), did = {}, streak = number(raw.streak) }
	for id, n in if type(raw.stars) == "table" then raw.stars else {} do
		if type(n) == "number" then data.stars[id] = math.clamp(math.floor(n), 0, 3) end
	end
	for kind, id in if type(raw.wear) == "table" then raw.wear else {} do
		if type(id) == "string" then data.wear[kind] = id end
	end
	for i = 1, 3 do data.did[i] = number(type(raw.did) == "table" and raw.did[i]) end
	return data
end

function Save.load(player)
	local good, raw = false, nil
	if store then good, raw = try(3, function() return store:GetAsync(key(player)) end) end
	-- if loading failed, never write: it could wipe what is really saved
	return { data = clean(raw), safe = good, dirty = false }
end
function Save.write(player, save)
	if not save.safe or not save.dirty then return end
	save.dirty = false
	local good = try(3, function()
		return store:UpdateAsync(key(player), function(old)
			-- never go backwards, whatever order two servers save in
			local was, now = clean(old), save.data
			local newer = if was.day > now.day then was else now
			local out = { points = math.max(was.points, now.points), spent = math.max(was.spent, now.spent), plays = math.max(was.plays, now.plays), stars = was.stars, gold = was.gold, cubes = was.cubes, owned = was.owned, wear = now.wear, day = newer.day, did = newer.did, streak = math.max(was.streak, now.streak) }
			for id, n in now.stars do out.stars[id] = math.max(out.stars[id] or 0, n) end
			for _, k in { "gold", "cubes", "owned" } do
				for id in now[k] do out[k][id] = true end
			end
			return out
		end)
	end)
	if not good then save.dirty = true end
end
return Save
