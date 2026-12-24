-- Prime Bridge: twelve rows, one prime in each.
return function(Host)
	local M = {}
	local Rules = Host.Rules
	local function top(row, col) return Host.spot("primes", ("Tile_%d_%d"):format(row, col)):FindFirstChild("Top") end
	local function back(run)
		Host.put(run.player, if run.row > 0 then top(run.row, run.col).CFrame else Host.spot("primes", "Start").CFrame)
	end
	function M.begin(run)
		run.rows, run.row, run.col, run.miss = Rules.primeRows(run.seed, run.gold), 0, 0, 0
		return { rows = run.rows }
	end
	function M.floor(run) return (if run.row > 0 then top(run.row, run.col).Position.Y else Host.spot("primes", "Start").Position.Y) - 18 end
	M.fell = back
	function M.step(run, row, col)
		if row == "end" then
			if run.row < Rules.PrimeRows or not Host.near(run.player, Host.spot("primes", "End").Position, 22) then return end
			local t = math.ceil(Host.elapsed(run))
			Host.finish(run.player, "primes", math.max(1, Rules.stars(run.miss, 1, 4, 999)), if run.miss == 0 then ("Not one wrong step, in %d seconds."):format(t) else ("Across in %d seconds with %d wrong %s."):format(t, run.miss, if run.miss == 1 then "step" else "steps"))
			return
		end
		if type(row) ~= "number" or type(col) ~= "number" or not run.rows[row] or not run.rows[row][col] or row <= run.row then return end
		if not Host.near(run.player, top(row, col).Position, 14) then return end
		if row > run.row + 1 then
			Host.tell(run.player, "step", "skip")
			back(run)
			return
		end
		local n = run.rows[row][col]
		local f = Rules.factor(n)
		if not f then
			run.row, run.col = row, col
			Host.tell(run.player, "step", "prime", row, col)
		else
			run.miss += 1
			Host.tell(run.player, "step", "miss", row, col, if n == 1 then "1 is not a prime" else ("%d = %d × %d"):format(n, f, n // f))
			task.delay(0.9, function()
				if Host.playing(run.player, "primes") and run.row < row then back(run) end
			end)
		end
	end
	function M.timeout(run) Host.finish(run.player, "primes", if run.row >= 8 then 1 else 0, ("You crossed %d of 12 rows."):format(run.row)) end
	return M
end
