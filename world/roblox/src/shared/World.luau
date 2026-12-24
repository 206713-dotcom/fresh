--!strict
-- Fresh World: every place, its game, and the numbers the scripts share. Change words and colours here.
export type Place = {
	id: string, name: string, about: string, game: string, how: string, colour: Color3,
	angle: number, height: number, limit: number?, shared: boolean?,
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
		colour = Color3.fromRGB(238, 143, 107), angle = 0, height = 4, limit = 75 },
	{ id = "planets", name = "Celestial Atlas", about = "Fly around the planets",
		game = "Planet Hop", how = "Hop from Mercury to Neptune in order. Don't look down.",
		colour = Color3.fromRGB(168, 150, 232), angle = 40, height = 14, limit = 150 },
	{ id = "krillion", name = "Krillion", about = "The rare answer game",
		game = "Deep Answer", how = "Jump on the rarest right answer. The rarer it is, the deeper you dive.",
		colour = Color3.fromRGB(88, 190, 196), angle = 80, height = -8, shared = true },
	{ id = "lab", name = "Fresh Practical", about = "Do experiments in a 3D lab",
		game = "Perfect Pour", how = "Hold to pour. Let go the moment the flask turns pink.",
		colour = Color3.fromRGB(126, 214, 164), angle = 120, height = 10, limit = 90 },
	{ id = "books", name = "The Subject Sites", about = "A site for every subject",
		game = "Book Tower", how = "Climb the tower. At each gate, pick the True or the False door.",
		colour = Color3.fromRGB(246, 187, 131), angle = 160, height = -4, limit = 180 },
	{ id = "code", name = "PyQuest", about = "Learn Python from zero",
		game = "Code the Robot", how = "Give the robot its steps, then press Run. Get it to the battery.",
		colour = Color3.fromRGB(120, 160, 240), angle = 200, height = 12, limit = 300 },
	{ id = "chess", name = "Chess Club", about = "Chess at your own pace",
		game = "Knight's Path", how = "You are the knight. Tap a glowing square and reach the star.",
		colour = Color3.fromRGB(226, 205, 160), angle = 240, height = -6, limit = 180 },
	{ id = "primes", name = "Fresh Beyond", about = "Maths and physics past school",
		game = "Prime Bridge", how = "Only prime numbers hold you up. Cross to the observatory.",
		colour = Color3.fromRGB(240, 200, 96), angle = 280, height = 6, limit = 180 },
	{ id = "jam", name = "Fresh Jam", about = "Build something in a weekend",
		game = "Colour Floor", how = "Run to the colour that is called before the rest disappears.",
		colour = Color3.fromRGB(240, 128, 150), angle = 320, height = 0, shared = true },
} :: { Place }

World.ById = {} :: { [string]: Place }
for _, place in World.Places do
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

return World
