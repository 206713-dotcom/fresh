-- Knight's Path: three stars, only knight moves.
return function(Host)
	local M = {}
	function M.begin(run)
		run.game = Host.Rules.knightRun(run.seed, run.gold)
		run.at, run.k, run.moves = run.game.start, 1, 0
		return { start = run.at, targets = run.game.targets, shut = run.game.shut, best = run.game.best }
	end
	function M.step(run, square)
		if run.k > 3 or type(square) ~= "number" or not table.find(Host.Rules.knightMoves(run.at), square) or table.find(run.game.shut, square) then return end
		run.at = square
		run.moves += 1
		local got = square == run.game.targets[run.k]
		if got then run.k += 1 end
		Host.tell(run.player, "step", "moved", square, run.moves, got, run.k)
		if run.k > 3 then
			local extra = run.moves - run.game.best
			task.delay(1.2, function()
				if run.over or not Host.playing(run.player, "chess") then return end
				run.over = true
				Host.finish(run.player, "chess", if extra <= 0 then 3 elseif extra <= 3 then 2 else 1, if extra <= 0 then ("%d moves. It cannot be done in fewer."):format(run.moves) else ("%d moves. It can be done in %d."):format(run.moves, run.game.best))
			end)
		end
	end
	function M.timeout(run) Host.finish(run.player, "chess", 0, ("You reached %d of 3 stars."):format(run.k - 1)) end
	return M
end
