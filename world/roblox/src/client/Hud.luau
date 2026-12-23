-- Everything on the player's screen: Sparks, the map, the goal line, results. Built in code, sized for phones first.
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Fresh = ReplicatedStorage:WaitForChild("Fresh")
local World = require(Fresh:WaitForChild("World"))
local C = World.Colours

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
		local beside = size.X / 2 - (470 / 2 + 270 + 28) * k > 0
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
local top = scaled(make("Frame", { Name = "Top", AnchorPoint = Vector2.new(1, 0), Position = UDim2.new(1, -12, 0, 8), Size = UDim2.fromOffset(290, 48), BackgroundTransparency = 1, Parent = gui }, {
	make("UIListLayout", { FillDirection = Enum.FillDirection.Horizontal, HorizontalAlignment = Enum.HorizontalAlignment.Right, Padding = UDim.new(0, 8), SortOrder = Enum.SortOrder.LayoutOrder }),
}))
local pill = make("Frame", { Size = UDim2.fromOffset(158, 48), BackgroundColor3 = C.night, BackgroundTransparency = 0.15, LayoutOrder = 1, Parent = top }, { round(24), edge(C.lime) })
local sparks = text({ Name = "Sparks", Text = "0 " .. World.PointsName, Font = TITLE, TextSize = 22, TextColor3 = C.peach, Size = UDim2.fromScale(1, 1), Parent = pill })
local openMap
Hud.button({ Name = "MapButton", Text = "Map", Size = UDim2.fromOffset(92, 48), LayoutOrder = 2, Parent = top }, function() openMap() end)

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
	goalTitle.Text, goalTitle.TextColor3 = title, colour or C.cream
	local long = #title > 26 -- a question gets two lines
	goal.Size = UDim2.fromOffset(470, if long then 112 else 92)
	goalTitle.Size, goalFit.MaxTextSize = UDim2.new(1, -124, 0, if long then 52 else 32), if long then 21 else 25
	goalSay.Position = UDim2.fromOffset(20, if long then 63 else 43)
	if say then goalSay.Text = say end
end
function Hud.noGoal()
	goal.Visible, ticking, clock.Text = false, nil, ""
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

-- the map: every island in one tap
local map = scaled(make("Frame", { Name = "Map", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(760, 484), BackgroundColor3 = C.forest, Visible = false, ZIndex = 21, Parent = gui }, { round(26), edge(C.lime) }))
text({ Text = "Where to?", Font = TITLE, TextSize = 32, Position = UDim2.fromOffset(28, 16), Size = UDim2.fromOffset(300, 40), TextXAlignment = Enum.TextXAlignment.Left, ZIndex = 22, Parent = map })
local total = text({ Text = "", Font = BOLD, TextSize = 17, TextColor3 = C.peach, Position = UDim2.fromOffset(330, 20), Size = UDim2.fromOffset(330, 34), TextXAlignment = Enum.TextXAlignment.Right, ZIndex = 22, Parent = map })
Hud.button({ Text = "×", Font = BOLD, TextSize = 28, Position = UDim2.fromOffset(692, 14), Size = UDim2.fromOffset(48, 48), BackgroundColor3 = C.brand, TextColor3 = C.cream, ZIndex = 22, Parent = map }, Hud.close)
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
Hud.button({ Text = "Back to the plaza", AnchorPoint = Vector2.new(0.5, 1), Position = UDim2.new(0.5, 0, 1, -18), Size = UDim2.fromOffset(260, 50), ZIndex = 22, Parent = map }, function()
	show(nil)
	Hud.onGo("plaza")
end)
openMap = function() show(if open == map then nil else map) end
Hud.toggleMap = function() openMap() end

-- how a game went
local result = scaled(make("Frame", { Name = "Result", AnchorPoint = Vector2.new(0.5, 0.5), Position = UDim2.fromScale(0.5, 0.5), Size = UDim2.fromOffset(460, 356), BackgroundColor3 = C.forest, Visible = false, ZIndex = 21, Parent = gui }, { round(26), edge(C.lime) }))
local resTitle = text({ Text = "", Font = TITLE, TextSize = 32, Position = UDim2.fromOffset(20, 18), Size = UDim2.new(1, -40, 0, 40), ZIndex = 22, Parent = result })
local resStars = starRow(result, 60, 74, 0)
local resLine = text({ Text = "", TextSize = 19, TextColor3 = C.say, Position = UDim2.fromOffset(30, 150), Size = UDim2.new(1, -60, 0, 52), ZIndex = 22, Parent = result })
local resPaid = text({ Text = "", Font = TITLE, TextSize = 25, TextColor3 = C.peach, Position = UDim2.fromOffset(20, 204), Size = UDim2.new(1, -40, 0, 34), ZIndex = 22, Parent = result })
local lastGame = nil
Hud.button({ Text = "Play again", Position = UDim2.new(0.5, -196, 1, -96), Size = UDim2.fromOffset(190, 56), ZIndex = 22, Parent = result }, function()
	show(nil)
	Hud.onPlay(lastGame)
end)
Hud.button({ Text = "Look around", Position = UDim2.new(0.5, 6, 1, -96), Size = UDim2.fromOffset(190, 56), BackgroundColor3 = C.brand, TextColor3 = C.cream, ZIndex = 22, Parent = result }, Hud.close)
function Hud.result(r)
	lastGame = r.id
	resTitle.Text = if r.stars == 3 then "Perfect!" elseif r.stars == 2 then "So close!" elseif r.stars == 1 then "You did it!" else "Good try!"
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
	end)
end

function Hud.state(data)
	sparks.Text = data.points .. " " .. World.PointsName
	local sum = 0
	for id, label in cards do
		local n = data.stars[id] or 0
		sum += n
		label.Text = ('<font color="#f6bb83">%s</font><font color="#486e57">%s</font>'):format(string.rep("★", n), string.rep("★", 3 - n))
	end
	total.Text = ("%d of %d stars"):format(sum, #World.Places * 3)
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
Hud.onStop, Hud.onGo, Hud.onPlay = function() end, function(_) end, function(_) end

fit()
workspace.CurrentCamera:GetPropertyChangedSignal("ViewportSize"):Connect(fit)
return Hud
