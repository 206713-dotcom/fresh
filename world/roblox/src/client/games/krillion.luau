-- Deep Answer
return function(ctx, info)
	local Hud, C = ctx.Hud, ctx.World.Colours
	if info.wait then Hud.goal("A round is on", "You are in the next one. Watch from the beach.") end
	local ringed = nil
	local function ring(i)
		if ringed then ringed:Destroy() end
		ringed = nil
		if i and i > 0 then ringed = Hud.make("Highlight", { FillTransparency = 1, OutlineColor = C.lime, Adornee = ctx.find("Pad" .. i), Parent = Hud.gui }) end
	end
	ctx.after(function() ring(nil) end)
	return {
		soon = function(n)
			Hud.goal("Starting in " .. n, ctx.place.how)
			Hud.sound("tick")
		end,
		ask = function(q)
			ring(nil)
			Hud.goal(q.q, ("Question %d of %d. Jump on the rarest right answer."):format(q.k, q.of))
			Hud.clock(q.secs)
			Hud.sound("go")
		end,
		mark = function(m)
			Hud.clock(5)
			if m.depth > 0 then
				ring(m.pick)
				Hud.shout(("%d m deep"):format(m.depth), if m.deepest then "The rarest one there. Lovely!" else "Right, but something rarer was up there.", if m.deepest then C.lime else C.peach, 3.4)
				Hud.tune(if m.deepest then { 1.2, 1.5, 1.9 } else { 1.2 })
			else
				Hud.shout(if m.pick == 0 then "No answer" else "Splash!", ("%s: %s"):format(m.wrong, m.why), C.no, 3.4)
				Hud.sound("bad")
			end
			Hud.goal(("%d m so far"):format(m.total), ("%s was the wrong one. %s"):format(m.wrong, m.why))
		end,
	}
end
