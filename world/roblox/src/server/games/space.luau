-- Moon Walk: find the eight things people left on the Moon.
return function(Host)
	local M = {}
	local COUNT = 8
	function M.begin(run)
		run.found, run.n, run.start = {}, 0, false -- the rocket flies first
		return {}
	end
	function M.floor(run) return if run.up then Host.spot("space", "Start").Position.Y - 45 else -70 end
	function M.fell(run) Host.put(run.player, Host.spot("space", if run.up then "Start" else "Arrive").CFrame) end
	function M.clean(run) Host.float(run.player, 0) end
	function M.step(run, what)
		if what == "up" and not run.up then
			run.up, run.t0 = true, os.clock()
			Host.put(run.player, Host.spot("space", "Start").CFrame)
			Host.float(run.player, 0.8)
			Host.tell(run.player, "step", "up")
		elseif type(what) == "number" and run.up and not run.found[what] then
			local find = what >= 1 and what <= COUNT and what % 1 == 0 and Host.spot("space", "Find" .. what)
			if not find or not Host.near(run.player, find.Position, 16) then return end
			run.found[what] = true
			run.n += 1
			Host.tell(run.player, "step", "found", what, run.n)
			if run.n == COUNT then
				local t = Host.elapsed(run)
				Host.finish(run.player, "space", math.max(1, if run.gold then Host.Rules.stars(t, 70, 100, 999) else Host.Rules.stars(t, 35, 52, 999)), ("All 8 found in %d seconds."):format(math.ceil(t)))
			end
		end
	end
	function M.timeout(run)
		Host.finish(run.player, "space", if run.n >= 5 then 1 else 0, ("You found %d of 8 before the oxygen ran low."):format(run.n))
	end
	return M
end
