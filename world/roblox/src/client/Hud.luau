-- Everything on the player's screen: Sparks, the map, the goal line, results. Built in code, sized for phones first.
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Fresh = ReplicatedStorage:WaitForChild("Fresh")
local World = require(Fresh:WaitForChild("World"))
local Looks = require(Fresh:WaitForChild("Looks"))
local Wardrobe = require(script.Parent:WaitForChild("Wardrobe"))
local C = World.Colours
local GOLD = Color3.fromRGB(255, 205, 84)

local Hud = {}
local TITLE, BOLD, SAY = Enum.Font.FredokaOne, Enum.Font.GothamBold, Enum.Font.GothamMedium

local function make(class, props, kids)
	local i = Instance.new(class)
	for k, v in props do if k ~= "Parent" then i[k] = v end end
	for _, kid in kids or {} do kid.Parent = i end
	i.Parent = props.Parent
	return i
end
local function round(r) return make("UICorner", { CornerRadius = UDim.new(0, r) }) end
local function edge(colour, see) return make("UIStroke", { Color = colour, Transparency = see or 0.7, Thickness = 1.5, ApplyStrokeMode = Enum.ApplyStrokeMode.Border }) end
local function text(props)
	local p = { BackgroundTransparency = 1, Font = SAY, TextColor3 = C.cream, TextSize = 18, TextWrapped = true }
	for k, v in props do p[k] = v end
	return make("TextLabel", p)
end
Hud.make, Hud.round, Hud.text, Hud.edge = make, round, text, edge

function Hud.button(props, press)
	local p = { BackgroundColor3 = C.lime, TextColor3 = C.brand, Font = BOLD, TextSize = 20, AutoButtonColor = true, BorderSizePixel = 0 }
	for k, v in props do p[k] = v end
	local b = make("TextButton", p, { round(p.Size.Y.Offset > 0 and p.Size.Y.Offset / 2 or 14) })
	b.Activated:Connect(function()
		Hud.sound("tap")
		press(b)
	end)
	return b
end

---------------------------------------------------------------- sound: the short tones every Roblox client already has
local SOUNDS = { tap = 1.6, good = 1.25, best = 1.9, bad = 0.55, tick = 1.0, go = 1.5 }
local folder = make("Folder", { Name = "FreshSounds", Parent = game:GetService("SoundService") })
for name, speed in SOUNDS do
	make("Sound", { Name = name, SoundId = "rbxasset://sounds/electronicpingshort.wav", PlaybackSpeed = speed, Volume = if name == "tap" then 0.15 else 0.35, Parent = folder })
end
function Hud.sound(name)
	local s = folder:FindFirstChild(name)
	if s then s:Play() end
end
function Hud.tune(notes)
	task.spawn(function()
		for _, speed in notes do
			local s = folder.good:Clone()
			s.PlaybackSpeed, s.Parent = speed, folder
			s:Play()
			task.delay(2, s.Destroy, s)
			task.wait(0.13)
		end
	end)
end

---------------------------------------------------------------- the screen
local gui = make("ScreenGui", { Name = "FreshWorld", ResetOnSpawn = false, ZIndexBehavior = Enum.ZIndexBehavior.Sibling, ScreenInsets = Enum.ScreenInsets.CoreUISafeInsets, DisplayOrder = 5, Parent = Players.LocalPlayer:WaitForChild("PlayerGui") })
Hud.gui = gui
local fade = make("ScreenGui", { Name = "FreshFade", ResetOnSpawn = false, IgnoreGuiInset = true, DisplayOrder = 4, Parent = gui.Parent })
local dark = make("Frame", { Size = UDim2.fromScale(1, 1), BackgroundColor3 = C.night, BackgroundTransparency = 1, BorderSizePixel = 0, Parent = fade })
function Hud.fade(on, seconds)
	local t = TweenService:Create(dark, TweenInfo.new(seconds or 0.35), { BackgroundTransparency = if on then 0 else 1 })
	t:Play()
	t.Completed:Wait()
end

-- one scale for everything, from the size of the screen
local scales = {}
local function fit()
	local size = workspace.CurrentCamera.ViewportSize
	local k = math.clamp(math.min(size.X / 900, size.Y / 560), 0.66, 1.3)
	for _, s in scales do
		local wide = s.Parent and s.Parent.Size.X.Offset or 0
		s.Scale = if wide > 0 then math.min(k, (size.X - 16) / wide) else k
	end
	-- the goal line sits at the very top when there is room beside the Map button, otherwise just under it
	if Hud.goalFrame then
		local beside = size.X / 2 - (470 / 2 + 258 + 28) * k > 0
		local down = if beside then 8 else math.ceil(48 * k) + 16
		Hud.goalFrame.Position = UDim2.new(0.5, 0, 0, down)
		Hud.bigFrame.Position = UDim2.new(0.5, 0, 0, math.max(down + 112 * k + 6, size.Y * 0.42 - 75 * k)) -- big words never cover the goal
	end
end
local function scaled(frame)
	table.insert(scales, make("UIScale", { Parent = frame }))
	return frame
end
Hud.scaled = scaled

---------------------------------------------------------------- top right: Sparks and Map
local top = scaled(make("Frame", { Name = "Top", AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 8), Size = UDim2.fromOffset(506, 48), BackgroundTransparency = 1, Parent = gui }, {
	make("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, HorizontalAlignment = Enum.HorizontalAlignment.Right, Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder }),
}))
local pill = make("Frame", { Size = UDim2.fromOffset(158, 48), BackgroundColor3 = C.night, BackgroundTransparency = 0.15, LayoutOrder = 1, Parent = top }, { round(24), edge(C.lime) })
local sparks = text({ Name = "Sparks", Text = "0 " .. World.PointsName, Font = TITLE, TextSize = 22, TextWrapped = false, TextColor3 = C.peach, Size = UDim2.fromScale(1, 1), Parent = pill })
local openMap
local openDaily, openStyle
local daily = Hud.button({ Name = "DailyButton", Text = "Quests", TextSize = 18, Size = UDim2.fromOffset(124, 48), LayoutOrder = 2, BackgroundColor3 = C.peach, Parent = top }, function() openDaily() end)
local style = Hud.button({ Name = "StyleButton", Text = "Style", TextSize = 18, Size = UDim2.fromOffset(88, 48), LayoutOrder = 3, BackgroundColor3 = Color3.fromRGB(196, 178, 246), Parent = top }, function() openStyle() end)
Hud.button({ Name = "MapButton", Text = "Map", Size = UDim2.fromOffset(92, 48), LayoutOrder = 4, Parent = top }, function() openMap() end)

---------------------------------------------------------------- top middle: what to do now
local goal = scaled(make("Frame", { Name = "Goal", AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, 0, 0, 64), Size = UDim2.fromOffset(470, 92), BackgroundColor3 = C.night, BackgroundTransparency = 0.12, Visible = false, Parent = gui }, { round(20), edge(C.lime) }))
Hud.goalFrame = goal
local goalTitle = text({ Text = "", Font = TITLE, TextSize = 25, Position = UDim2.fromOffset(20, 9), Size = UDim2.new(1, -124, 0, 32), TextXAlignment = Enum.TextXAlignment.Left, TextScaled = true, Parent = goal })
local goalFit = make("UITextSizeConstraint", { MaxTextSize = 25, MinTextSize = 12, Parent = goalTitle })
local goalSay = text({ Text = "", TextSize = 17, TextColor3 = C.say, Position = UDim2.fromOffset(20, 43), Size = UDim2.new(1, -124, 0, 40), TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Top, Parent = goal })
local clock = text({ Text = "", Font = TITLE, TextSize = 27, TextColor3 = C.peach, AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -16, 0, 8), Size = UDim2.fromOffset(86, 32), Parent = goal })
local stop = Hud.button({ Name = "Stop", Text = "Stop", TextSize = 16, AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -16, 1, -8), Size = UDim2.fromOffset(86, 40), BackgroundColor3 = C.brand, TextColor3 = C.cream, Parent = goal }, function() Hud.onStop() end)
local ticking = nil
function Hud.goal(title, say, colour)
	goal.Visible = true
	daily.Visible, style.Visible = false, false -- one thing at a time
	goalTitle.Text, goalTitle.TextColor3 = title, colour or C.cream
	local long = #title > 26 -- a question gets two lines
	goal.Size = UDim2.fromOffset(470, if long then 112 else 92)
	goalTitle.Size, goalFit.MaxTextSize = UDim2.new(1, -124, 0, if long then 52 else 32), if long then 21 else 25
	goalSay.Position = UDim2.fromOffset(20, if long then 63 else 43)
	if say then goalSay.Text = say end
end
function Hud.noGoal()
	goal.Visible, ticking, clock.Text = false, nil, ""
	daily.Visible, style.Visible = true, true
end
-- counts down from `seconds`, or up when there is no number
function Hud.clock(seconds)
	ticking = { t0 = os.clock(), from = seconds }
end
task.spawn(function()
	while true do
		task.wait(0.1)
		if ticking then
			local t = os.clock() - ticking.t0
			local n = if ticking.from then math.max(0, math.ceil(ticking.from - t)) else math.floor(t)
			clock.Text = ("%d:%02d"):format(n // 60, n % 60)
			clock.TextColor3 = if ticking.from and n <= 5 then C.no else C.peach
		end
	end
end)

---------------------------------------------------------------- a big word in the middle, and a small note below it
local big = scaled(make("Frame", { AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.fromScale(0.5, 0.3), Size = UDim2.fromOffset(700, 150), BackgroundTransparency = 1, Parent = gui }))
Hud.bigFrame = big
local bigText = text({ Text = "", Font = TITLE, TextSize = 60, TextTransparency = 1, TextStrokeColor3 = C.night, TextStrokeTransparency = 1, Size = UDim2.new(1, 0, 0, 76), Parent = big })
local bigSay = text({ Text = "", Font = BOLD, TextSize = 21, TextTransparency = 1, TextStrokeColor3 = C.night, TextStrokeTransparency = 1, Position = UDim2.fromOffset(0, 76), Size = UDim2.new(1, 0, 0, 60), TextYAlignment = Enum.TextYAlignment.Top, Parent = big })
local shout = 0
function Hud.shout(words, say, colour, seconds)
	shout += 1
	local mine = shout
	bigText.Text, bigSay.Text, bigText.TextColor3 = words, say or "", colour or C.cream
	bigText.TextTransparency, bigText.TextStrokeTransparency, bigSay.TextTransparency, bigSay.TextStrokeTransparency = 0, 0.3, 0, 0.3
	bigText.TextSize = 44
	TweenService:Create(bigText, TweenInfo.new(0.28, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { TextSize = 60 }):Play()
	task.delay(seconds or 1.8, function()
		if shout ~= mine then return end
		for _, t in { bigText, bigSay } do TweenService:Create(t, TweenInfo.new(0.3), { TextTransparency = 1, TextStrokeTransparency = 1 }):Play() end
	end)
end

---------------------------------------------------------------- cards that open in the middle
local shade = make("TextButton", { Name = "Shade", Text = "", AutoButtonColor = false, Size = UDim2.fromScale(1, 1), BackgroundColor3 = C.night, BackgroundTransparency = 0.45, Visible = false, ZIndex = 20, Parent = gui })
local open = nil
local function show(card)
	if card then
		shout += 1
		for _, t in { bigText, bigSay } do t.TextTransparency, t.TextStrokeTransparency = 1, 1 end
	end
	if open then open.Visible = false end
	open = card
	shade.Visible = card ~= nil
	if card then card.Visible = true end
end
Hud.close = function() show(nil) end
local function starRow(parent, y, size, n)
	local row = {}
	for i = 1, 3 do
		row[i] = text({ Text = "★", Font = BOLD, TextSize = size, TextColor3 = if i <= (n or 0) then C.peach else C.moss, AnchorPoint = Vector2.new(0.5, 0), Position = UDim2.new(0.5, (i - 2) * size * 1.05, 0, y), Size = UDim2.fromOffset(size * 1.1, size * 1.1), ZIndex = 22, Parent = parent })
	end
	return row
end

-- a card with a title, a note on the right and a way to close it
local function card(name, title, w, h, close)
	local c = scaled(make("Frame", { Name = name, AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(w, h), BackgroundColor3 = C.forest, Visible = false, ZIndex = 21, Parent = gui }, { round(26), edge(C.lime) }))
	text({ Text = title, Font = TITLE, TextSize = 32, Position = UDim2.fromOffset(28, 16), Size = UDim2.fromOffset(300, 40), TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 22, Parent = c })
	local note = text({ Text = "", Font = BOLD, TextSize = 17, TextColor3 = C.peach, Position = UDim2.fromOffset(w - 430, 20), Size = UDim2.fromOffset(330, 34), TextXAlignment = Enum.TextXAlignment.Right, ZIndex = 22, Parent = c })
	Hud.button({ Name = "Close", Text = "×", Font = BOLD, TextSize = 28, Position = UDim2.fromOffset(w - 68, 14), Size = UDim2.fromOffset(48, 48), BackgroundColor3 = C.brand, TextColor3 = C.cream, ZIndex = 22, Parent = c }, close or Hud.close)
	return c, note
end

-- the map: every island in one tap
local map, total = card("Map", "Where to?", 760, 484)
local grid = make("Frame", { Position = UDim2.fromOffset(24, 72), Size = UDim2.fromOffset(712, 326), BackgroundTransparency = 1, ZIndex = 21, Parent = map }, {
	make("UIGridLayout", { CellSize = UDim2.fromOffset(230, 102), CellPadding = UDim2.fromOffset(11, 10), SortOrder = Enum.SortOrder.LayoutOrder }),
})
local cards = {}
for i, place in World.Places do
	local b = make("TextButton", { Name = place.id, Text = "", LayoutOrder = i, BackgroundColor3 = C.night, AutoButtonColor = true, ZIndex = 22, Parent = grid }, { round(16) })
	make("Frame", { BackgroundColor3 = place.colour, Position = UDim2.fromOffset(12, 14), Size = UDim2.fromOffset(7, 74), ZIndex = 23, Parent = b }, { round(4) })
	text({ Text = place.name, Font = TITLE, TextSize = 21, Position = UDim2.fromOffset(30, 11), Size = UDim2.fromOffset(192, 25), TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 23, Parent = b })
	text({ Text = place.game, TextSize = 16, TextColor3 = C.say, Position = UDim2.fromOffset(30, 37), Size = UDim2.fromOffset(192, 22), TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 23, Parent = b })
	local stars = text({ Text = "", RichText = true, Font = BOLD, TextSize = 22, Position = UDim2.fromOffset(30, 62), Size = UDim2.fromOffset(192, 28), TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 23, Parent = b })
	b.Activated:Connect(function()
		Hud.sound("tap")
		show(nil)
		Hud.onGo(place.id)
	end)
	cards[place.id] = stars
end
local music
music = Hud.button({ Name = "Music", Text = "Music: on", TextSize = 17, AnchorPoint = Vector2.new(1, 1), Position = UDim2.new(1, -24, 1, -18), Size = UDim2.fromOffset(140, 50), BackgroundColor3 = C.brand, TextColor3 = C.cream, ZIndex = 22, Parent = map }, function()
	music.Text = if Hud.onMusic() then "Music: on" else "Music: off"
end)
Hud.button({ Text = "Back to the plaza", AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -18), Size = UDim2.fromOffset(260, 50), ZIndex = 22, Parent = map }, function()
	show(nil)
	Hud.onGo("plaza")
end)
openMap = function() show(if open == map then nil else map) end
Hud.toggleMap = function() openMap() end

---------------------------------------------------------------- today's quests, and the hidden cubes
local quests, questNote = card("Quests", "Today's quests", 620, 452)
local rows = {}
for i = 1, 3 do
	local f = make("Frame", { Position = UDim2.fromOffset(24, 74 + (i - 1) * 86), Size = UDim2.fromOffset(572, 76), BackgroundColor3 = C.night, ZIndex = 22, Parent = quests }, { round(16) })
	local say = text({ Text = "", Font = BOLD, TextSize = 19, Position = UDim2.fromOffset(20, 10), Size = UDim2.fromOffset(410, 28), TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 23, Parent = f })
	local pays = text({ Text = "", Font = TITLE, TextSize = 19, TextColor3 = C.peach, Position = UDim2.fromOffset(430, 10), Size = UDim2.fromOffset(122, 28), TextXAlignment = Enum.TextXAlignment.Right, ZIndex = 23, Parent = f })
	local track = make("Frame", { Position = UDim2.fromOffset(20, 48), Size = UDim2.fromOffset(532, 14), BackgroundColor3 = C.brand, ZIndex = 23, Parent = f }, { round(7) })
	local bar = make("Frame", { Size = UDim2.fromScale(0, 1), BackgroundColor3 = C.lime, ZIndex = 24, Parent = track }, { round(7) })
	rows[i] = { say = say, pays = pays, bar = bar }
end
local cubesFound = text({ Text = "", Font = BOLD, TextSize = 18, TextColor3 = GOLD, Position = UDim2.fromOffset(28, 338), Size = UDim2.fromOffset(564, 28), TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 22, Parent = quests })
text({ Text = "Every star anyone wins charges the big cube on the plaza. When it is full, stars fall!", TextSize = 17, TextColor3 = C.say, Position = UDim2.fromOffset(28, 370), Size = UDim2.fromOffset(564, 54), TextXAlignment = Enum.TextXAlignment.Left, TextYAlignment = Enum.TextYAlignment.Top, ZIndex = 22, Parent = quests })
openDaily = function() show(if open == quests then nil else quests) end

---------------------------------------------------------------- style: what Sparks buy
local wardrobe, purse = card("Style", "Style", 760, 484)
local shelf = make("Frame", { Position = UDim2.fromOffset(24, 128), Size = UDim2.fromOffset(712, 336), BackgroundTransparency = 1, ZIndex = 21, Parent = wardrobe }, {
	make("UIGridLayout", { CellSize = UDim2.fromOffset(170, 162), CellPadding = UDim2.fromOffset(10, 10), SortOrder = Enum.SortOrder.LayoutOrder }),
})
local tabs, cells, kind = {}, {}, "pet"
local function preview(id, parent) -- the real thing, small
	local look = Looks.ById[id]
	if look.bits then
		local view = make("ViewportFrame", { Position = UDim2.fromOffset(10, 8), Size = UDim2.fromOffset(150, 84), BackgroundColor3 = C.brand, Ambient = Color3.fromRGB(190, 190, 200), LightColor = Color3.fromRGB(255, 244, 226), ZIndex = 23, Parent = parent }, { round(12) })
		local cam = Instance.new("Camera")
		local far = if look.kind == "glider" then 9.6 else 4.3
		cam.FieldOfView = 45
		cam.CFrame = CFrame.lookAt(Vector3.new(-0.55, 0.45, -1).Unit * far, Vector3.zero)
		cam.Parent = view
		view.CurrentCamera = cam
		Wardrobe.model(id, true).Parent = view
	else
		local strip = make("Frame", { Position = UDim2.fromOffset(10, 8), Size = UDim2.fromOffset(150, 84), BackgroundColor3 = C.brand, ZIndex = 23, Parent = parent }, { round(12) })
		local n = #look.colours
		for i, c in look.colours do
			make("Frame", { AnchorPoint = Vector2.new(0, 0.5), Position = UDim2.new((i - 1) / n * 0.84 + 0.08, 0, 0.5, 0), Size = UDim2.new(0.84 / n, 0, 0, 44 - (i - 1) * 24 / n), BackgroundColor3 = Wardrobe.colour(c), BorderSizePixel = 0, ZIndex = 24, Parent = strip })
		end
	end
end
for i, look in Looks.All do
	local b = make("TextButton", { Name = look.id, Text = "", LayoutOrder = i, BackgroundColor3 = C.night, AutoButtonColor = true, Visible = look.kind == kind, ZIndex = 22, Parent = shelf }, { round(16) })
	local rim = make("UIStroke", { Color = C.lime, Thickness = 2.5, Transparency = 1, ApplyStrokeMode = Enum.ApplyStrokeMode.Border, Parent = b })
	preview(look.id, b)
	text({ Text = look.name, Font = BOLD, TextSize = 16, Position = UDim2.fromOffset(6, 97), Size = UDim2.fromOffset(158, 24), ZIndex = 23, Parent = b })
	local tag = text({ Text = "", Font = TITLE, TextSize = 17, TextColor3 = C.peach, Position = UDim2.fromOffset(6, 124), Size = UDim2.fromOffset(158, 26), ZIndex = 23, Parent = b })
	b.Activated:Connect(function() Hud.onWear(look.id) end)
	cells[look.id] = { button = b, rim = rim, tag = tag, look = look }
end
local function tab(k)
	kind = k
	for id, t in tabs do
		t.BackgroundColor3, t.TextColor3 = if id == k then C.lime else C.brand, if id == k then C.brand else C.cream
	end
	for _, c in cells do c.button.Visible = c.look.kind == k end
end
for i, k in Looks.Kinds do
	tabs[k[1]] = Hud.button({ Name = "Tab_" .. k[1], Text = k[2], TextSize = 18, Position = UDim2.fromOffset(24 + (i - 1) * 146, 70), Size = UDim2.fromOffset(136, 44), ZIndex = 22, Parent = wardrobe }, function() tab(k[1]) end)
end
tab("pet")
openStyle = function() show(if open == wardrobe then nil else wardrobe) end
Hud.toggleStyle = function() openStyle() end
Hud.toggleQuests = function() openDaily() end

-- how a game went
local result = scaled(make("Frame", { Name = "Result", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(460, 356), BackgroundColor3 = C.forest, Visible = false, ZIndex = 21, Parent = gui }, { round(26), edge(C.lime) }))
local resTitle = text({ Text = "", Font = TITLE, TextSize = 32, Position = UDim2.fromOffset(20, 18), Size = UDim2.new(1, -40, 0, 40), ZIndex = 22, Parent = result })
local resStars = starRow(result, 60, 74, 0)
local resLine = text({ Text = "", TextSize = 19, TextColor3 = C.say, Position = UDim2.fromOffset(30, 150), Size = UDim2.new(1, -60, 0, 52), ZIndex = 22, Parent = result })
local resPaid = text({ Text = "", Font = TITLE, TextSize = 25, TextColor3 = C.peach, Position = UDim2.fromOffset(20, 204), Size = UDim2.new(1, -40, 0, 34), ZIndex = 22, Parent = result })
local lastGame, lastGold, nextId = nil, false, nil
local again = Hud.button({ Name = "Again", Text = "Play again", Position = UDim2.new(0.5, -206, 1, -96), Size = UDim2.fromOffset(200, 56), ZIndex = 22, Parent = result }, function()
	show(nil)
	Hud.onPlay(lastGame, lastGold)
end)
local onward = Hud.button({ Name = "Next", Text = "", TextSize = 18, Position = UDim2.new(0.5, 6, 1, -96), Size = UDim2.fromOffset(200, 56), BackgroundColor3 = C.brand, TextColor3 = C.cream, ZIndex = 22, Parent = result }, function()
	show(nil)
	if nextId then Hud.onGo(nextId) end
end)
local try = Hud.button({ Name = "Gold", Text = "Try the gold round", Position = UDim2.new(0.5, -206, 1, -168), Size = UDim2.fromOffset(412, 58), BackgroundColor3 = GOLD, ZIndex = 22, Parent = result }, function()
	show(nil)
	Hud.onPlay(lastGame, true)
end)
Hud.button({ Name = "Close", Text = "×", Font = BOLD, TextSize = 26, AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 12), Size = UDim2.fromOffset(44, 44), BackgroundColor3 = C.brand, TextColor3 = C.cream, ZIndex = 23, Parent = result }, Hud.close)

-- paper falling over the whole screen
local paper = make("Frame", { Name = "Paper", Size = UDim2.fromScale(1, 1), BackgroundTransparency = 1, ZIndex = 30, Active = false, Parent = gui })
function Hud.confetti(n, colours)
	for i = 1, n do
		local x, long = math.random(), 1.3 + math.random() * 1.1
		local bit = make("Frame", { Position = UDim2.fromScale(x, -0.05 - math.random() * 0.25), Size = UDim2.fromOffset(8 + math.random() * 6, 13), Rotation = math.random(0, 180), BorderSizePixel = 0, BackgroundColor3 = colours[i % #colours + 1], ZIndex = 30, Parent = paper })
		TweenService:Create(bit, TweenInfo.new(long, Enum.EasingStyle.Sine, Enum.EasingDirection.In), { Position = UDim2.fromScale(x + (math.random() - 0.5) * 0.25, 1.1), Rotation = bit.Rotation + math.random(-500, 500) }):Play()
		task.delay(long, bit.Destroy, bit)
	end
end
local mine = { stars = {}, gold = {} }
function Hud.result(r)
	lastGame, lastGold = r.id, r.gold == true
	local place = World.ById[r.id]
	-- the next island without a star, then the next without three
	nextId = nil
	local here = table.find(World.Order, r.id)
	for _, want in { 1, 3 } do
		for k = 1, #World.Order - 1 do
			local id = World.Order[(here + k - 1) % #World.Order + 1]
			if not nextId and (mine.stars[id] or 0) < want then nextId = id end
		end
	end
	nextId = nextId or World.Order[here % #World.Order + 1]
	onward.Text = "Next: " .. World.ById[nextId].game
	try.Visible = place.gold ~= nil and r.best == 3 and not mine.gold[r.id] and not r.gold
	result.Size = UDim2.fromOffset(460, if try.Visible then 426 else 356)
	resTitle.TextColor3 = if r.gold then GOLD else C.cream
	resTitle.Text = if r.crown then "Gold crown!" elseif r.won then "Golden!" elseif r.gold then "Not this time" elseif r.stars == 3 then "Perfect!" elseif r.stars == 2 then "So close!" elseif r.stars == 1 then "You did it!" else "Good try!"
	resLine.Text = r.line
	resPaid.Text = if r.paid > 0 then ("+%d %s"):format(r.paid, World.PointsName) else ""
	for _, s in resStars do s.TextColor3 = C.moss end
	show(result)
	task.spawn(function()
		for i = 1, r.stars do
			task.wait(0.28)
			resStars[i].TextColor3, resStars[i].TextSize = C.peach, 40
			TweenService:Create(resStars[i], TweenInfo.new(0.3, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { TextSize = 74 }):Play()
			Hud.tune({ 1 + i * 0.25 })
		end
		if r.stars == 0 then Hud.sound("bad") end
		if r.crown then Hud.confetti(70, { GOLD, C.cream, C.peach }) Hud.tune({ 1, 1.25, 1.5, 2, 1.5, 2 })
		elseif r.stars >= 2 and not r.gold then Hud.confetti(if r.stars == 3 then 46 else 22, { place.colour, C.lime, C.peach, C.cream }) end
	end)
end

local had = nil
function Hud.state(data)
	mine = data
	sparks.Text = data.points .. " " .. World.PointsName
	if had and data.points > had then -- the pill jumps when you earn something
		sparks.TextSize = 30
		TweenService:Create(sparks, TweenInfo.new(0.35, Enum.EasingStyle.Back, Enum.EasingDirection.Out), { TextSize = 22 }):Play()
	end
	had = data.points
	local sum, crowns = 0, 0
	for id, label in cards do
		local n = data.stars[id] or 0
		sum += n
		local extra = ""
		if data.gold[id] then
			crowns += 1
			extra = '  <font color="#ffcd54">Gold</font>'
		elseif n == 3 and World.ById[id].gold then
			extra = '  <font color="#c9d8ca">Gold round open</font>'
		end
		label.Text = ('<font color="#f6bb83">%s</font><font color="#486e57">%s</font><font size="15">%s</font>'):format(string.rep("★", n), string.rep("★", 3 - n), extra)
	end
	total.Text = ("%d of %d stars"):format(sum, #World.Places * 3) .. (if crowns > 0 then (", %d gold"):format(crowns) else "")
	local done = 0
	for i, row in rows do
		local q = data.quests[i]
		local full = q.did >= q.goal
		if full then done += 1 end
		row.say.Text = q.text
		row.pays.Text = if full then "Done" else ("%d of %d"):format(q.did, q.goal)
		row.pays.TextColor3 = if full then C.lime else C.peach
		row.bar.Size = UDim2.fromScale(math.clamp(q.did / q.goal, 0, 1), 1)
	end
	daily.Text = if done == 3 then "Quests" else ("Quests %d/3"):format(done)
	questNote.Text = if done == 3 then "All done. New ones tomorrow!" else ("%d %s each, %d more for all 3"):format(World.QuestPay, World.PointsName, World.DayPay)
	local all = (#World.Places + 1) * World.CubesEach
	cubesFound.Text = ("Hidden golden cubes: %d of %d"):format(data.found, all)
	purse.Text = ("%d %s to spend"):format(data.points, World.PointsName)
	for id, c in cells do
		local on = data.wear[c.look.kind] == id or c.look.kind == "glider" and id == "leaf" and not Looks.ById[data.wear.glider or ""]
		local earned = data.owned[id] or c.look.price == 0 and not c.look.needs or c.look.needs == "cubes" and data.found >= all or c.look.needs == "crowns" and crowns >= 5
		c.rim.Transparency = if on then 0 else 1
		c.tag.Text = if on then "Wearing" elseif earned then "Wear" elseif c.look.needs == "cubes" then "Find every cube" elseif c.look.needs == "crowns" then "Win 5 gold rounds" else ("%d %s"):format(c.look.price, World.PointsName)
		c.tag.TextSize = if c.look.needs and not earned then 15 else 17
		c.tag.TextColor3 = if on then C.lime elseif earned then C.cream elseif c.look.needs or data.points >= c.look.price then C.peach else C.moss
	end
end
function Hud.canBuy(id) -- so a tap you cannot afford says why
	local c = cells[id]
	return c.tag.Text ~= "Find every cube" and c.tag.Text ~= "Win 5 gold rounds" and (c.tag.Text == "Wear" or c.tag.Text == "Wearing" or mine.points >= c.look.price)
end

---------------------------------------------------------------- small news at the bottom of the screen
local news = scaled(make("Frame", { Name = "News", AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -18), Size = UDim2.fromOffset(440, 46), BackgroundColor3 = C.night, BackgroundTransparency = 0.12, Visible = false, ZIndex = 25, Parent = gui }, { round(23), edge(C.peach) }))
local newsText = text({ Text = "", Font = BOLD, TextSize = 18, Size = UDim2.fromScale(1, 1), ZIndex = 26, Parent = news })
local told = 0
function Hud.tip(words, seconds, colour)
	told += 1
	local this = told
	newsText.Text, newsText.TextColor3, news.Visible = words, colour or C.cream, true
	task.delay(seconds or 3.2, function() if told == this then news.Visible = false end end)
end
function Hud.gliding(on)
	if on then Hud.tip("Gliding! Fly into a column of wind to rise.", 3) end
end

---------------------------------------------------------------- a panel along the bottom for games that need buttons
function Hud.panel(w, h)
	return scaled(make("Frame", { Name = "Panel", AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -12), Size = UDim2.fromOffset(w, h), BackgroundColor3 = C.night, BackgroundTransparency = 0.12, Parent = gui }, { round(22), edge(C.lime) }))
end
function Hud.drop(panel)
	for i = #scales, 1, -1 do
		if scales[i]:IsDescendantOf(panel) then table.remove(scales, i) end
	end
	panel:Destroy()
end
function Hud.fit() fit() end
Hud.onStop, Hud.onGo, Hud.onPlay, Hud.onWear, Hud.onMusic = function() end, function(_) end, function(_, _) end, function(_) end, function() return true end

fit()
workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
return Hud
