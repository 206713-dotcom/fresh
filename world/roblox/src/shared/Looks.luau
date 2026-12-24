--!strict
-- What Sparks buy: a friend who follows you, a trail, or a glider. All for looks: nothing here makes a game easier.
-- Everything is drawn from plain parts, so nothing has to be uploaded. To add one, copy a line.
export type Bit = { any } -- { shape, x, y, z, w, h, d, colour, neon?, rx?, ry?, rz? } in studs; -z is forwards
export type Look = { id: string, kind: string, name: string, price: number, needs: string?, colours: { string }?, bits: { Bit }? }

local Looks = {}
local B, O, C, W = "Block", "Ball", "Cylinder", "Wedge"

Looks.Kinds = { { "pet", "Friends" }, { "trail", "Trails" }, { "glider", "Gliders" } }
Looks.All = {
	---------------- friends: they float beside you
	{ id = "book", kind = "pet", name = "Bookling", price = 80, bits = {
		{ B, 0, 0, 0, 1.7, 1.9, 0.18, "ee8f6b", false, 0, 0, 0 }, { B, 0, 0, 0.3, 1.5, 1.7, 0.45, "f6efd8" }, { B, 0, 0, 0.6, 1.7, 1.9, 0.18, "ee8f6b" },
		{ O, -0.35, 0.25, -0.12, 0.3, 0.3, 0.3, "12302a" }, { O, 0.35, 0.25, -0.12, 0.3, 0.3, 0.3, "12302a" }, { B, 0, -0.2, -0.12, 0.4, 0.1, 0.1, "12302a" } } },
	{ id = "krill", kind = "pet", name = "Krill", price = 120, bits = {
		{ O, 0, 0.1, -0.7, 1.1, 1.1, 1.1, "f59a78" }, { O, 0, 0, -0.1, 0.95, 0.95, 0.95, "ee8f6b" }, { O, 0, -0.15, 0.45, 0.8, 0.8, 0.8, "f59a78" }, { O, 0, -0.4, 0.9, 0.6, 0.6, 0.6, "ee8f6b" },
		{ W, 0, -0.65, 1.35, 1.2, 0.2, 0.7, "f6bb83" }, { O, -0.42, 0.35, -1, 0.36, 0.36, 0.36, "12302a" }, { O, 0.42, 0.35, -1, 0.36, 0.36, 0.36, "12302a" },
		{ B, -0.3, 0.7, -1.4, 0.08, 0.08, 1.2, "f6bb83", false, 30, 12 }, { B, 0.3, 0.7, -1.4, 0.08, 0.08, 1.2, "f6bb83", false, 30, -12 } } },
	{ id = "flask", kind = "pet", name = "Bubbles", price = 160, bits = {
		{ O, 0, -0.2, 0, 1.7, 1.7, 1.7, "f59ac0", true }, { C, 0, 0.9, 0, 0.8, 0.7, 0.7, "dff5ee", false, 0, 0, 90 }, { C, 0, 1.35, 0, 0.18, 1, 1, "ffffff", false, 0, 0, 90 },
		{ O, -0.35, 0, -0.75, 0.28, 0.28, 0.28, "12302a" }, { O, 0.35, 0, -0.75, 0.28, 0.28, 0.28, "12302a" } } },
	{ id = "robot", kind = "pet", name = "Little robot", price = 220, bits = {
		{ B, 0, 0.45, 0, 1.6, 1.15, 1.3, "f6efd8" }, { B, 0, 0.5, -0.66, 1.3, 0.75, 0.1, "12203f" }, { B, -0.32, 0.55, -0.74, 0.28, 0.34, 0.08, "7fe0f0", true }, { B, 0.32, 0.55, -0.74, 0.28, 0.34, 0.08, "7fe0f0", true },
		{ B, 0, -0.55, 0, 1.1, 0.75, 0.9, "93a5d4" }, { B, 0, 1.25, 0, 0.1, 0.5, 0.1, "3a4152" }, { O, 0, 1.6, 0, 0.32, 0.32, 0.32, "ee8f6b", true } } },
	{ id = "planet", kind = "pet", name = "Tiny Saturn", price = 280, bits = {
		{ O, 0, 0, 0, 1.6, 1.6, 1.6, "e6cf9b" }, { C, 0, 0, 0, 0.1, 3, 3, "cbb07c", false, 0, 0, 72 }, { O, -0.3, 0.2, -0.7, 0.26, 0.26, 0.26, "12302a" }, { O, 0.3, 0.2, -0.7, 0.26, 0.26, 0.26, "12302a" } } },
	{ id = "knight", kind = "pet", name = "Pocket knight", price = 340, bits = {
		{ C, 0, -0.9, 0, 0.35, 1.5, 1.5, "f3e4c2", false, 0, 0, 90 }, { B, 0, -0.1, 0.1, 0.75, 1.5, 0.8, "f3e4c2" }, { B, 0, 0.75, -0.25, 0.75, 0.7, 1.4, "f3e4c2", false, -14 }, { B, 0, 0.3, 0.6, 0.35, 1.5, 0.3, "6d4a37" },
		{ W, 0, 1.3, 0.1, 0.6, 0.45, 0.35, "f3e4c2" }, { O, 0.38, 0.9, -0.3, 0.2, 0.2, 0.2, "12302a" }, { O, -0.38, 0.9, -0.3, 0.2, 0.2, 0.2, "12302a" } } },
	{ id = "whale", kind = "pet", name = "Baby sky whale", price = 600, bits = {
		{ O, 0, 0, -0.5, 1.8, 1.8, 1.8, "6f9fd0" }, { O, 0, 0.05, 0.3, 1.5, 1.5, 1.5, "6f9fd0" }, { O, 0, 0.15, 1, 1, 1, 1, "6f9fd0" }, { O, 0, -0.25, -0.55, 1.6, 1.6, 1.6, "dcebf5" },
		{ W, 0, 0.45, 1.8, 2, 0.18, 0.9, "5d8cc0" }, { B, -1.1, -0.3, -0.2, 1, 0.14, 0.6, "5d8cc0", false, 0, 0, 20 }, { B, 1.1, -0.3, -0.2, 1, 0.14, 0.6, "5d8cc0", false, 0, 0, -20 },
		{ O, -0.72, 0.12, -1, 0.24, 0.24, 0.24, "12302a" }, { O, 0.72, 0.12, -1, 0.24, 0.24, 0.24, "12302a" } } },
	{ id = "cube", kind = "pet", name = "Golden cube", price = 0, needs = "cubes", bits = {
		{ B, 0, 0, 0, 1.6, 1.6, 1.6, "ffd36b", true }, { B, 0, 0, 0, 1.9, 0.3, 1.9, "f6efd8" }, { B, 0, 0, 0, 0.3, 1.9, 1.9, "f6efd8" } } },
	---------------- trails
	{ id = "lime", kind = "trail", name = "Fresh lime", price = 50, colours = { "e4eeb2", "7fd68c" } },
	{ id = "peach", kind = "trail", name = "Peach", price = 50, colours = { "f6bb83", "ee8f6b" } },
	{ id = "lagoon", kind = "trail", name = "Lagoon", price = 90, colours = { "9ff0ec", "4a8fd0" } },
	{ id = "violet", kind = "trail", name = "Violet", price = 90, colours = { "d6c4ff", "a067ff" } },
	{ id = "sunset", kind = "trail", name = "Sunset", price = 180, colours = { "ffe39e", "ee6f5c", "a067c8" } },
	{ id = "rainbow", kind = "trail", name = "Rainbow", price = 320, colours = { "ee6f5c", "f6c25a", "7fd66c", "58b4ee", "a67fee" } },
	{ id = "crown", kind = "trail", name = "Champion gold", price = 0, needs = "crowns", colours = { "fff3c0", "ffc531" } },
	---------------- gliders: everyone starts with the leaf
	{ id = "leaf", kind = "glider", name = "Leaf", price = 0, bits = {
		{ W, -2.2, 0.25, 0, 0.22, 4.4, 3.4, "7fbf5f", false, 0, 0, 82 }, { W, 2.2, 0.25, 0, 0.22, 4.4, 3.4, "8fce6c", false, 0, 0, -82 }, { B, 0, 0.05, 0, 0.3, 0.3, 4, "5f9450" } } },
	{ id = "kite", kind = "glider", name = "Paper plane", price = 100, bits = {
		{ W, -1.9, 0.35, 0.4, 0.14, 3.8, 5, "fffdf5", false, 0, 0, 78 }, { W, 1.9, 0.35, 0.4, 0.14, 3.8, 5, "e9e4d2", false, 0, 0, -78 }, { B, 0, -0.35, 0.6, 0.14, 1, 4.4, "d8d2bf" } } },
	{ id = "open", kind = "glider", name = "Open book", price = 200, bits = {
		{ B, -2.4, 0.3, 0, 4.8, 0.16, 4, "ee8f6b", false, 0, 0, -10 }, { B, 2.4, 0.3, 0, 4.8, 0.16, 4, "ee8f6b", false, 0, 0, 10 }, { B, -2.3, 0.5, 0, 4.4, 0.22, 3.6, "fffdf5", false, 0, 0, -10 }, { B, 2.3, 0.5, 0, 4.4, 0.22, 3.6, "fffdf5", false, 0, 0, 10 } } },
	{ id = "manta", kind = "glider", name = "Manta ray", price = 320, bits = {
		{ W, -2.6, 0.2, 0, 0.3, 5.2, 3.8, "2f6b78", false, 0, 0, 84 }, { W, 2.6, 0.2, 0, 0.3, 5.2, 3.8, "2f6b78", false, 0, 0, -84 }, { O, 0, 0.1, -0.5, 1.6, 1.6, 1.6, "3d808a" }, { B, 0, 0.1, 3.4, 0.2, 0.2, 4, "2f6b78" },
		{ B, -2.4, 0.42, 0.4, 2, 0.1, 0.3, "9ff0ec", true }, { B, 2.4, 0.42, 0.4, 2, 0.1, 0.3, "9ff0ec", true } } },
	{ id = "comet", kind = "glider", name = "Comet wings", price = 500, bits = {
		{ W, -2.8, 0.5, 0.2, 0.2, 5.6, 2.6, "ffd98a", true, 0, 0, 70 }, { W, 2.8, 0.5, 0.2, 0.2, 5.6, 2.6, "ffd98a", true, 0, 0, -70 }, { W, -1.7, -0.1, 1.2, 0.2, 3.4, 2, "ee8f6b", true, 0, 0, 96 }, { W, 1.7, -0.1, 1.2, 0.2, 3.4, 2, "ee8f6b", true, 0, 0, -96 } } },
} :: { Look }

Looks.ById = {} :: { [string]: Look }
for _, look in Looks.All do Looks.ById[look.id] = look end

return Looks
