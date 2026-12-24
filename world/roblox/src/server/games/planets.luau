-- Planet Hop: land on all eight planets in order.
return function(Host)
	local M = {}
	local function planet(i) return Host.spot("planets", "Planet" .. i) end
	function M.begin(run)
		run.at = 0
		return {}
	end
	function M.floor(run) return if run.at > 0 then planet(run.at).Position.Y - 26 else Host.spot("planets", "Start").Position.Y - 26 end
	function M.fell(run)
		run.falls = (run.falls or 0) + 1
		Host.put(run.player, if run.at > 0 then planet(run.at).CFrame else Host.spot("planets", "Start").CFrame)
	end
	function M.step(run, i)
		if i ~= run.at + 1 or not planet(i) or not Host.near(run.player, planet(i).Position, planet(i):GetAttribute("Radius") + 7) then return end
		run.at = i
		Host.tell(run.player, "step", "landed", i)
		if i == 8 then
			local t = Host.elapsed(run)
			Host.finish(run.player, "planets", math.max(1, if run.gold then Host.Rules.stars(t, 45, 90, 999) else Host.Rules.stars(t, 50, 80, 999)), ("Mercury to Neptune in %d seconds."):format(math.ceil(t)))
		end
	end
	function M.timeout(run) Host.finish(run.player, "planets", if run.at >= 5 then 1 else 0, ("You reached planet %d of 8."):format(run.at)) end
	return M
end
