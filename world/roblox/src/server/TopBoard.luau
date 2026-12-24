-- The "Most Sparks" board on the plaza: everyone's best if saving is on, otherwise whoever is here now.
local DataStoreService = game:GetService("DataStoreService")
local Players = game:GetService("Players")
local TopBoard = {}

local ok, store = pcall(function() return DataStoreService:GetOrderedDataStore("FreshWorldTop1") end)
if not ok then store = nil end
local points, sent, names, best = {}, {}, {}, {}
local board = workspace:WaitForChild("World").plaza:FindFirstChild("TopBoard", true)

local function draw()
	local all = {}
	for id, n in best do all[id] = n end
	for player, n in points do
		names[player.UserId] = player.DisplayName
		all[player.UserId] = math.max(n, all[player.UserId] or 0)
	end
	local list = {}
	for id, n in all do if n > 0 then table.insert(list, { id = id, n = n }) end end
	table.sort(list, function(a, b) return if a.n == b.n then a.id < b.id else a.n > b.n end)
	for i = 1, 8 do
		local row, text = list[i], ""
		if row then text = ("%d.  %s   %d"):format(i, names[row.id] or "Player", row.n)
		elseif i == 1 then text = "Play a game to get on the board" end
		board.Words["Row" .. i].Text = text
	end
end
function TopBoard.set(player, n)
	points[player] = n
	draw()
end
function TopBoard.drop(player)
	local n = points[player]
	points[player] = nil
	if store and n and n > 0 and sent[player.UserId] ~= n then pcall(function() store:SetAsync(tostring(player.UserId), n) end) end
end

task.spawn(function()
	while store do
		local good, page = pcall(function() return store:GetSortedAsync(false, 8):GetCurrentPage() end)
		if good then
			best = {}
			for _, row in page do
				local id = tonumber(row.key)
				if not id then continue end
				best[id] = row.value
				if not names[id] then
					local named, name = pcall(function() return Players:GetNameFromUserIdAsync(id) end)
					names[id] = if named then name else nil
				end
			end
			draw()
		end
		task.wait(120)
		for player, n in points do
			if n > 0 and sent[player.UserId] ~= n then
				if pcall(function() store:SetAsync(tostring(player.UserId), n) end) then sent[player.UserId] = n end
			end
		end
	end
end)
return TopBoard
