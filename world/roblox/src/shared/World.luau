--!strict
-- Fresh World: every place, its game, and the numbers the scripts share. Change words and colours here.
export type Place = {
	id: string, name: string, about: string, game: string, how: string, colour: Color3,
	angle: number, height: number, limit: number?, shared: boolean?, gold: string?, goldLimit: number?,
}

local World = {}

-- The student's points in this world only. They are not the website's GIS Points: Roblox and the website cannot talk to each other.
World.PointsName = "Sparks"

World.Ring = 270 -- how far each island's middle is from the plaza's middle, in studs
World.IsleRadius = 60
World.PlazaRadius = 78
World.WalkSpeed = 24

World.Places = {
	{ id = "space", name = "Since 1958", about = "Space history in 3D",
		game = "Moon Walk", how = "Find all 8 things people left on the Moon. Gravity is low, so jump!",
		colour = Color3.fromRGB(238, 143, 107), angle = 0, height = 4, limit = 75,
		gold = "No beam this time. Watch for warm and cold, and find all 8 yourself.", goldLimit = 120 },
	{ id = "planets", name = "Celestial Atlas", about = "Fly around the planets",
		game = "Planet Hop", how = "Hop from Mercury to Neptune in order. Don't look down.",
		colour = Color3.fromRGB(168, 150, 232), angle = 40, height = 14, limit = 150,
		gold = "Every planet melts under your feet. Keep hopping!", goldLimit = 120 },
	{ id = "krillion", name = "Krillion", about = "The rare answer game",
		game = "Deep Answer", how = "Jump on the rarest right answer. The rarer it is, the deeper you dive.",
		colour = Color3.fromRGB(88, 190, 196), angle = 80, height = -8, shared = true },
	{ id = "lab", name = "Fresh Practical", about = "Do experiments in a 3D lab",
		game = "Perfect Pour", how = "Hold to pour. Let go the moment the flask turns pink.",
		colour = Color3.fromRGB(126, 214, 164), angle = 120, height = 10, limit = 90,
		gold = "The tap runs twice as fast.", goldLimit = 90 },
	{ id = "books", name = "The Subject Sites", about = "A site for every subject",
		game = "Book Tower", how = "Climb the tower. At each gate, pick the True or the False door.",
		colour = Color3.fromRGB(246, 187, 131), angle = 160, height = -4, limit = 180,
		gold = "One wrong door and the climb is over.", goldLimit = 150 },
	{ id = "code", name = "PyQuest", about = "Learn Python from zero",
		game = "Code the Robot", how = "Give the robot its steps, then press Run. Get it to the battery.",
		colour = Color3.fromRGB(120, 160, 240), angle = 200, height = 12, limit = 300,
		gold = "Four new boards, and they need loops.", goldLimit = 420 },
	{ id = "chess", name = "Chess Club", about = "Chess at your own pace",
		game = "Knight's Path", how = "You are the knight. Tap a glowing square and reach the star.",
		colour = Color3.fromRGB(226, 205, 160), angle = 240, height = -6, limit = 180,
		gold = "Red squares are guarded. Find a way round them.", goldLimit = 240 },
	{ id = "primes", name = "Fresh Beyond", about = "Maths and physics past school",
		game = "Prime Bridge", how = "Only prime numbers hold you up. Cross to the observatory.",
		colour = Color3.fromRGB(240, 200, 96), angle = 280, height = 6, limit = 180,
		gold = "The same bridge, but every number is over 100.", goldLimit = 240 },
	{ id = "jam", name = "Fresh Jam", about = "Build something in a weekend",
		game = "Colour Floor", how = "Run to the colour that is called before the rest disappears.",
		colour = Color3.fromRGB(240, 128, 150), angle = 320, height = 0, shared = true },
} :: { Place }

World.ById = {} :: { [string]: Place }
World.Order = {} :: { string }
for _, place in World.Places do
	table.insert(World.Order, place.id)
	World.ById[place.id] = place
end

World.Colours = {
	night = Color3.fromRGB(11, 29, 26), forest = Color3.fromRGB(18, 48, 42), brand = Color3.fromRGB(32, 62, 50),
	moss = Color3.fromRGB(72, 110, 87), lime = Color3.fromRGB(228, 238, 178), peach = Color3.fromRGB(246, 187, 131),
	cream = Color3.fromRGB(246, 239, 216), coral = Color3.fromRGB(238, 143, 107), say = Color3.fromRGB(201, 216, 202),
	yes = Color3.fromRGB(126, 214, 140), no = Color3.fromRGB(240, 110, 96),
}

-- What a finished game pays: 5 for playing, 10 for each star, and 20 for each star never earned before.
function World.pay(stars: number, bestBefore: number): number
	return 5 + stars * 10 + math.max(0, stars - bestBefore) * 20
end
World.CrownPay = 80 -- the first time a gold round is won (2 stars or more in it)
World.CubePay = 15 -- each hidden cube, once
World.CubesEach = 3 -- hidden cubes on the plaza and on every island
World.QuestPay = 40 -- each daily quest
World.DayPay = 60 -- all three in one day

-- Star showers: stars won by everyone charge the Fresh cube. When it is full, or after a while, stars fall on the plaza.
World.Shower = { charge = 12, every = 300, lasts = 32, stars = 36, pay = 2, radius = 58 }
export type Falling = { x: number, z: number, at: number }
function World.falling(seed: number): { Falling } -- where and when each star lands, the same for every screen and the server
	local rng, out = Random.new(seed), {}
	for i = 1, World.Shower.stars do
		local a, r = rng:NextNumber(0, math.pi * 2), 17 + (World.Shower.radius - 17) * math.sqrt(rng:NextNumber(0, 1))
		out[i] = { x = math.cos(a) * r, z = math.sin(a) * r, at = 2.5 + (i - 1) * 0.6 }
	end
	return out
end

-- Daily quests: three a day, the same for everyone, picked by the date.
World.Quests = {
	{ kind = "win", goal = 3, text = "Win a star in 3 games" },
	{ kind = "stars", goal = 6, text = "Earn 6 stars" },
	{ kind = "catch", goal = 10, text = "Catch 10 falling stars" },
	{ kind = "glide", goal = 40, text = "Glide for 40 seconds" },
	{ kind = "launch", goal = 4, text = "Use a launch pad 4 times" },
	{ kind = "island", goal = 1, text = "Win a star in %s" },
	{ kind = "islands", goal = 5, text = "Visit 5 islands" },
}
export type Quest = { kind: string, goal: number, text: string, id: string? }
function World.today(day: number): { Quest }
	local rng, pool, out = Random.new(day * 7919), table.clone(World.Quests), {}
	-- one island, one game quest and one for moving about, so no day is all the same
	local place = World.Places[rng:NextInteger(1, #World.Places)]
	out[1] = { kind = "island", goal = 1, text = ("Win a star in %s"):format(place.game), id = place.id }
	local a, b = pool[rng:NextInteger(1, 2)], pool[({ 3, 4, 5, 7 })[rng:NextInteger(1, 4)]]
	out[2], out[3] = { kind = a.kind, goal = a.goal, text = a.text }, { kind = b.kind, goal = b.goal, text = b.text }
	return out
end

return World
