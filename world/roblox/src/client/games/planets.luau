-- Planet Hop
return function(ctx)
	local Hud, C, at, asked = ctx.Hud, ctx.World.Colours, 0, 0
	local function aim()
		local p = ctx.find("Planet" .. at + 1)
		if p then ctx.point(p.Position, p:GetAttribute("Title")) end
	end
	local decks = {}
	for i = 1, 8 do decks[i] = ctx.find("Deck" .. i).Color end
	ctx.after(function()
		for i, colour in decks do
			local deck = ctx.find("Deck" .. i)
			deck.Transparency, deck.CanCollide, deck.Color = 0, true, colour
		end
	end)
	aim()
	Hud.clock(nil)
	ctx.every(function()
		local root, p = ctx.root(), ctx.find("Planet" .. at + 1)
		if not root or not p then return end
		local d = root.Position - p.Position
		if Vector3.new(d.X, 0, d.Z).Magnitude < p:GetAttribute("Radius") + 1 and d.Y > 1 and d.Y < 6 and os.clock() - asked > 0.4 then
			asked = os.clock()
			ctx.send(at + 1)
		end
	end)
	return {
		landed = function(i)
			at = i
			local p = ctx.find("Planet" .. i)
			Hud.tune({ 0.9 + i * 0.12 })
			Hud.goal(("Planet %d of 8"):format(i))
			Hud.shout(p:GetAttribute("Title"), p:GetAttribute("Fact"), C.lime, 2)
			aim()
			if not ctx.gold then return end
			-- gold: what you stand on melts, and comes back after you have gone
			local deck = ctx.find("Deck" .. i)
			task.spawn(function()
				for k = 1, 6 do
					task.wait(0.4)
					if not ctx.live() then return end
					deck.Color = if k % 2 == 1 then C.no else C.cream
				end
				deck.Transparency, deck.CanCollide = 1, false
				task.wait(1.4)
				if ctx.live() then deck.Transparency, deck.CanCollide, deck.Color = 0, true, decks[i] end
			end)
		end,
	}
end
