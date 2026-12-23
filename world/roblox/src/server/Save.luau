-- Keeps each player's Sparks and stars between visits. Nothing else is stored.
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
local function clean(raw)
	local data = { points = 0, plays = 0, stars = {} }
	if type(raw) == "table" then
		data.points = math.max(0, tonumber(raw.points) or 0)
		data.plays = math.max(0, tonumber(raw.plays) or 0)
		for id, n in type(raw.stars) == "table" and raw.stars or {} do
			if type(n) == "number" then data.stars[id] = math.clamp(math.floor(n), 0, 3) end
		end
	end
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
			local out = { points = math.max(was.points, now.points), plays = math.max(was.plays, now.plays), stars = was.stars }
			for id, n in now.stars do out.stars[id] = math.max(out.stars[id] or 0, n) end
			return out
		end)
	end)
	if not good then save.dirty = true end
end
return Save
