-- Colour Floor
return function(ctx, info)
	local Hud = ctx.Hud
	if info.wait then Hud.goal("A round is on", "You are in the next one.") end
	return {
		soon = function(n)
			Hud.goal("Starting in " .. n, ctx.place.how)
			Hud.sound("tick")
		end,
		ready = function(r)
			Hud.goal(("Round %d of %d"):format(r.k, r.of), "Get ready...")
		end,
		call = function(c)
			Hud.goal(c.name, "Run to a " .. string.lower(c.name) .. " square!", c.colour)
			Hud.shout(c.name, nil, c.colour, 1.1)
			Hud.clock(c.secs)
			Hud.sound("go")
		end,
	}
end
