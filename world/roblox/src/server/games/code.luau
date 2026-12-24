-- Code the Robot: four boards. The server runs every program itself.
return function(Host)
	local M = {}
	function M.begin(run)
		run.level, run.tries = 1, 0
		return {}
	end
	function M.step(run, level, program)
		local L = Host.Rules.levels(run.gold)[run.level]
		if not L or level ~= run.level or type(program) ~= "string" or #program < 1 or #program > L.slots or string.find(program, "[^FLRO]") then return end
		if string.find(program, "O") and not L.loop then return end
		local now = os.clock()
		if now - (run.last or 0) < 0.5 then return end
		run.last = now
		local _, how = Host.Rules.robot(L, program)
		if how == "goal" then
			run.level += 1
			Host.tell(run.player, "step", "solved", level, run.level > #Host.Rules.levels(run.gold))
			if run.level > #Host.Rules.levels(run.gold) then
				local tries = run.tries
				run.limit = nil
				task.delay(0.35 * 24, function() -- time for the robot to walk there on the player's screen
					if run.over or not Host.playing(run.player, "code") then return end
					M.step(run, "seen")
				end)
				run.stars = if tries <= 1 then 3 elseif tries <= 5 then 2 else 1
			end
		else
			run.tries += 1
			Host.tell(run.player, "step", how, level)
		end
	end
	local check = M.step
	function M.step(run, level, program)
		if level == "seen" then
			if not run.stars or run.over then return end
			run.over = true
			Host.finish(run.player, "code", run.stars, if run.tries == 0 then "All 4 boards, first try. Clean code!" else ("All 4 boards, with %d %s fixed on the way."):format(run.tries, if run.tries == 1 then "bug" else "bugs"))
		else
			check(run, level, program)
		end
	end
	return M
end
