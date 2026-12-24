-- Perfect Pour: three flasks, each let go of as close to the colour change as possible.
return function(Host)
	local M = {}
	function M.begin(run)
		run.pours, run.k, run.total = Host.Rules.pours(run.seed, run.gold), 1, 0
		return { pours = run.pours }
	end
	function M.step(run, k, poured)
		if k ~= run.k or type(poured) ~= "number" or poured ~= poured then return end
		-- it cannot have poured for longer than the game has been going
		if poured < 0 or poured > 1.01 or poured > Host.elapsed(run) * run.pours[k].rate + 0.1 then return end
		local score = Host.Rules.pourScore(run.pours[k].turn, poured)
		run.total += score
		run.k += 1
		Host.tell(run.player, "step", "poured", k, score, run.k > 3)
		if run.k > 3 then
			local average = run.total / 3
			task.delay(2.2, function()
				if not Host.playing(run.player, "lab") or run.over then return end
				run.over = true
				Host.finish(run.player, "lab", if average >= 82 then 3 elseif average >= 58 then 2 elseif average >= 25 then 1 else 0, ("Your pours were %d%% perfect."):format(math.floor(average)))
			end)
		end
	end
	return M
end
