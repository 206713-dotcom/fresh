-- Book Tower: five true or false gates on the way up.
return function(Host)
	local M = {}
	local GATES = 5
	function M.begin(run)
		local rng, pool, ask = Random.new(run.seed), table.clone(Host.Questions.TrueFalse), {}
		run.q, run.at, run.right = {}, 0, 0
		local used = {}
		while #run.q < GATES do
			local q = table.remove(pool, rng:NextInteger(1, #pool))
			if used[q[1]] then continue end -- five different subjects
			used[q[1]] = true
			table.insert(run.q, q)
			table.insert(ask, { q[1], q[2] })
		end
		return { ask = ask }
	end
	function M.step(run, gate, answer)
		if gate == "top" then
			if run.at < GATES or run.gold and run.right < GATES or not Host.near(run.player, Host.spot("books", "Top").Position, 16) then return end
			local t = Host.elapsed(run)
			local stars = if run.right == GATES and t <= 90 then 3 elseif run.right >= 4 then 2 else 1
			Host.finish(run.player, "books", stars, ("%d of 5 right, at the top in %d seconds."):format(run.right, math.ceil(t)))
			return
		end
		if gate ~= run.at + 1 or gate > GATES or type(answer) ~= "boolean" then return end
		if not Host.near(run.player, Host.spot("books", "Gate" .. gate):FindFirstChild("True").Position, 16) then return end
		run.at = gate
		local q = run.q[gate]
		local good = q[3] == answer
		if good then run.right += 1 end
		Host.tell(run.player, "step", "gate", gate, good, q[3], q[4])
		if run.gold and not good then
			task.delay(2.4, function()
				if run.over or not Host.playing(run.player, "books") then return end
				run.over = true
				Host.finish(run.player, "books", 0, ("Gate %d caught you. %s"):format(gate, q[4]))
			end)
		end
	end
	function M.timeout(run) Host.finish(run.player, "books", 0, ("You got through %d of 5 gates."):format(run.at)) end
	return M
end
