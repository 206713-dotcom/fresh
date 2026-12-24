/* Fresh · Build with AI: the quests' words. To add one: a line here, a picture in blocks.js and pictures.mjs, a finished build in builds/builds.js.
   say: the prompt's first sentence, plain text and [name, choice, choice …] for a word the student taps to change.
   steps, in order. Every step has t (its name on the rail), h (a heading) and p (what to do, one or two sentences). Kinds:
     see    play the finished build      ask   copy the prompt (say, more)      run   paste the code and run it; checks: what to look for
     dials  move the settings            go    a smaller prompt and its paste box together; say or pick, more, checks, from: 'catch'
     fix    quest 4's three mistakes     put   put it online                   lua   a Roblox script: where, code         keep  the end
   copy(c, step): Fresh's own finished version for the words picked, used when a student has no AI to hand. */
(function (root) {
  'use strict';
  const RULES = `Rules:
- Put everything in one HTML file, with the CSS and JavaScript inside it. No libraries, and no pictures from the internet. Use emoji for pictures.
- It must fill the screen, and work with a finger on a phone as well as with a mouse or keys.
- At the top of the script, put the settings I might want to change, one on each line, like this:
  const SPEED = 220; // how fast things move, from 80 to 700
- Give me the whole file in one code block, with nothing left out.`;
  const KEEP = `Keep everything else the same, and keep the settings at the top of the script. Give me the whole file again in one code block, with nothing left out.`;
  const B = root.BUILDS;
  const LUA = {
    lava: `-- Lava: anyone who touches this part has to start again
local lava = script.Parent

lava.Touched:Connect(function(hit)
	local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
	if humanoid then
		humanoid.Health = 0
	end
end)`,
    board: `-- Gives every player a Coins score on the leaderboard
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(player)
	local stats = Instance.new("Folder")
	stats.Name = "leaderstats" -- it must have exactly this name
	stats.Parent = player

	local coins = Instance.new("IntValue")
	coins.Name = "Coins"
	coins.Value = 0
	coins.Parent = stats
end)`,
    coin: `-- A coin: pick it up for points, and it comes back later
local VALUE = 1 -- how many points it is worth
local BACK_AFTER = 5 -- seconds until it comes back

local Players = game:GetService("Players")
local coin = script.Parent
local taken = false

coin.Touched:Connect(function(hit)
	local player = Players:GetPlayerFromCharacter(hit.Parent)
	if not player or taken then
		return
	end
	taken = true
	player.leaderstats.Coins.Value += VALUE
	coin.Transparency = 1
	task.wait(BACK_AFTER)
	coin.Transparency = 0
	taken = false
end)`,
    step: `-- A step that fades away after you land on it
local FADE = 1.5 -- seconds until it is gone
local BACK_AFTER = 3 -- seconds until it comes back

local step = script.Parent
local fading = false

step.Touched:Connect(function(hit)
	local humanoid = hit.Parent:FindFirstChildOfClass("Humanoid")
	if not humanoid or fading then
		return
	end
	fading = true
	for i = 1, 10 do
		step.Transparency = i / 10
		task.wait(FADE / 10)
	end
	step.CanCollide = false
	task.wait(BACK_AFTER)
	step.CanCollide = true
	step.Transparency = 0
	fading = false
end)`,
  };

  const QUESTS = [
    { id: 'page', pic: 'sign', name: 'Your first page', min: 5, line: 'One button that cheers up a friend.', learn: 'Say what you want, who it is for and how it should feel.',
      say: ['Make a web page that gives my ', ['who', 'friends', 'class', 'mum or dad', 'team'], ' a ', ['what', 'compliment', 'terrible joke', 'tiny challenge', 'reason to take a break'], ' when they press a big button. Make it look like ', ['style', 'a sunset', 'outer space', 'a sweet shop', 'a jungle'], '.'],
      more: 'Write at least eight different messages, never show the same one twice in a row, and make something fun happen on screen each time.', copy: (c) => B.page(c),
      steps: [
        { k: 'see', t: 'See it', h: 'This is where you’ll end up', p: 'Press the button on the screen a few times. You are about to make your own version, and you will not type any code.' },
        { k: 'ask', t: 'Ask', h: 'Tell the AI what you want', p: 'A message to an AI is called a prompt. Tap the coloured words until it says what you want, then copy it into your AI.', why: [['Who it’s for', 'so the messages sound right.'], ['What happens', 'when somebody presses the button.'], ['How it should feel', 'so it does not look like everybody else’s.']] },
        { k: 'run', t: 'Run', h: 'Bring the code back here', p: 'The AI replies with a block of code. Use its copy button, then paste it here. You do not need to understand it yet.', checks: ['The button gives a new message each time', 'It looks the way you asked'] },
        { k: 'dials', t: 'Change', h: 'Now make it yours', p: 'These are the settings from the top of your code. Change one and watch the screen. That is all coding is: change something, look, change it again.' },
        { k: 'keep', t: 'Keep', h: 'You made a web page', p: 'It is one file, and it is yours. Send it to somebody who needs cheering up.' }] },
    { id: 'catch', pic: 'arcade', name: 'Your first game', min: 10, line: 'Catch the good things, dodge the bad ones.', learn: 'A game needs a goal, a way to lose and a way to move. Say all three.',
      say: ['Make a game where ', ['hero', 'a frog', 'a cat', 'a robot', 'a panda'], ' catches ', ['good', 'falling stars', 'pizza slices', 'doughnuts', 'gems'], ' and dodges ', ['bad', 'bombs', 'homework', 'ghosts', 'cactuses'], ' ', ['where', 'in space', 'under the sea', 'at sunset', 'in the clouds'], '.'],
      more: 'The player follows my finger or the mouse, or the left and right arrow keys. A catch scores 1 point. Hitting something bad, or missing something good, costs one of 3 lives. When the lives run out, show my score and my best, and let me tap to play again.', copy: (c) => B.catch(c),
      steps: [
        { k: 'see', t: 'Play it', h: 'Have a go first', p: 'Move your finger or the mouse across the screen. Yours can have a different hero, a different sky and different rules.' },
        { k: 'ask', t: 'Ask', h: 'Describe the game', p: 'Pick your words, then copy the prompt. Notice that it says how you move, how you score and how you lose. Leave one out and the AI has to guess.', why: [['The goal', 'catch things for a point each.'], ['The way to lose', 'three lives, and what costs one.'], ['The controls', 'finger, mouse and keys, so it works on any screen.']] },
        { k: 'run', t: 'Run', h: 'Paste it and play', p: 'Paste the AI’s code here and run it. Play until you lose at least once, because the ending is where games often break.', checks: ['You can move with a finger or the mouse', 'Catching scores a point', 'You can lose, then play again'] },
        { k: 'dials', t: 'Change', h: 'Make it harder. Or silly.', p: 'Try to make a version that is only just possible to beat. Then try a player as big as the screen.' },
        { k: 'keep', t: 'Keep', h: 'You made a game', p: 'Get one person to play it, and watch without helping. Whatever confuses them is your next prompt.' }] },
    { id: 'twist', pic: 'dials', name: 'Give it a twist', min: 8, line: 'Add one new idea to your game.', learn: 'Ask for one change at a time. If it goes wrong, you know what did it.', from: 'catch',
      copy: (c, i, all) => B.catch(all.catch || {}, c.twist),
      steps: [
        { k: 'see', t: 'See it', h: 'The same game, with one new idea', p: 'This is the catching game with golden ones worth ten. One small rule changes how you play all of it.', made: () => B.catch({ hero: 'a panda', good: 'doughnuts', bad: 'ghosts', where: 'at sunset' }, 'a golden one worth 10') },
        { k: 'go', t: 'One change', h: 'Ask for one twist', p: 'Send this in the same chat as your game, so the AI remembers it. Started a new chat? Use “Copy with my code”.', say: ['Add ', ['twist', 'a golden one worth 10', 'a magnet that pulls things in', 'a speed-up every 10 points', 'a way to grow with each catch'], ' to the game.'], more: KEEP, checks: ['The new thing happens', 'Everything that worked before still works'] },
        { k: 'dials', t: 'Balance', h: 'Now balance it', p: 'Your twist has its own setting. Too rare and nobody notices it. Too common and it stops being special. Find the spot between.' },
        { k: 'keep', t: 'Keep', h: 'That one’s all yours', p: 'Nobody else has this exact game. You have also learned the habit that matters most: one change, then test.' }] },
    { id: 'fix', pic: 'bug', name: 'Fix what’s broken', min: 8, line: 'Three mistakes are hiding in this game.', learn: 'Say what you did, what you expected and what happened instead.', copy: () => B.broken([0, 1, 2]),
      steps: [
        { k: 'fix', t: 'Find 1', bug: 0, h: 'Steer the rocket', p: 'Hold the left or right side of the screen, or use the arrow keys. Something is not right. What is it?', opts: ['It goes the wrong way', 'It is too slow', 'It does not move'], right: 0, say: 'When I press right, I expected the ship to move right, but it moves left. Pressing left moves it right.', check: 'The rocket goes the way you press' },
        { k: 'fix', t: 'Find 2', bug: 1, h: 'Watch the score', p: 'Dodge a few rocks and keep an eye on the number in the corner. What should it be doing?', opts: ['It counts too fast', 'It never goes up', 'It goes down'], right: 1, say: 'When I dodge a rock and it leaves the screen, I expected my score to go up by 1, but it always stays at 0.', check: 'Each rock you dodge adds 1' },
        { k: 'fix', t: 'Find 3', bug: 2, h: 'Now crash', p: 'Hit a rock, then tap to play again. This time the computer says what is wrong. The red box under the screen shows its message.', opts: ['The game is too hard', 'The rocks disappear', 'It will not start again'], right: 2, say: 'When I crash and tap to play again, I expected a new game, but nothing happens and I get this error: startAgain is not defined.', check: 'You can crash and play again' },
        { k: 'keep', t: 'Keep', h: 'Bug hunter', p: 'Every builder’s code breaks, all the time. “I did this, I expected that, I got this instead” fixes most of it.' }] },
    { id: 'juice', pic: 'boombox', name: 'Make it feel good', min: 8, line: 'Turn a flat game into a satisfying one.', learn: 'Ask for how it should feel: wobble, sparkle, shake, sound.', copy: (c, i) => B.pop(['squash', 'bits', 'shake', 'sound', 'numbers'].slice(0, i === 1 ? 2 : 5)),
      steps: [
        { k: 'dials', t: 'Feel it', h: 'Same rules, two feelings', p: 'Pop some bubbles. Then turn these on one at a time and pop some more. The rules never change, but the game does.', start: () => B.pop([]) },
        { k: 'go', t: 'Look', h: 'Ask for a better pop', p: 'Builders call this juice. Start with what you see. “Copy with the code” puts the flat game in your message too, so the AI knows what it is changing.', base: () => B.flat(), prompt: 'Make popping a bubble feel great. Bubbles should wobble as they rise and swell up just before they burst, and coloured bits should fly out and fall.', more: KEEP, checks: ['Bubbles wobble', 'Bits fly out of each pop'] },
        { k: 'go', t: 'Sound', h: 'Now sound and shake', p: 'Small amounts work best. If the shake makes you dizzy, ask for half as much.', prompt: 'Add a short musical note on each pop, going one step higher with each pop in a row and back down after a miss. Make the sound in code, with no sound files. Shake the screen a tiny bit on each pop, and float the points up from where it happened.', more: KEEP, checks: ['Each pop plays a higher note', 'The points float up'] },
        { k: 'keep', t: 'Keep', h: 'Feel that?', p: 'Go back to your catching game and ask for the same things there. Two lines of prompt can make it feel brand new.' }] },
    { id: 'run', pic: 'climb', name: 'Build something bigger', min: 20, line: 'A running game, made one slice at a time.', learn: 'Cut a big idea into slices. Each slice should work before you ask for the next.', copy: (c, i) => B.run(c, Math.min(4, Math.max(1, i))),
      say: ['Make a running game where ', ['hero', 'a fox', 'a dinosaur', 'a robot', 'a unicorn'], ' runs through ', ['land', 'a snowy forest', 'a desert', 'a city at night', 'a candy land'], '.'],
      steps: [
        { k: 'see', t: 'Play it', h: 'A proper game', p: 'Tap or press space to jump, and tap again in the air for a flip. Asking for all of this at once usually goes wrong, so you will build it in four slices.' },
        { k: 'go', t: 'Slice 1', first: 1, h: 'Only the jump', p: 'No enemies and no score yet. If jumping is not fun, nothing you add later will save it.', more: 'For now, build only this: the ground slides past, and the player jumps when I tap or press space, with a second jump in the air. Nothing else yet. I will ask for more in small steps.', rules: 1, checks: ['Tapping makes you jump', 'Tapping again in the air jumps higher'] },
        { k: 'go', t: 'Slice 2', h: 'Something to jump over', p: 'Same chat, next slice. Always test the old slice as well as the new one.', prompt: 'Next slice: add things on the ground to jump over, spaced so that it is always possible. Touching one ends the run, and a tap starts again.', more: KEEP, checks: ['You can lose, then start again', 'Jumping still feels good'] },
        { k: 'go', t: 'Slice 3', h: 'A reason to keep going', p: 'Now there is something to beat: your own best.', prompt: 'Next slice: add coins in the air worth 5 points, a score that also counts how far I run, my best score, and a speed that slowly rises.', more: KEEP, checks: ['Coins add to your score', 'Your best is remembered until you close it'] },
        { k: 'go', t: 'Slice 4', h: 'Make it beautiful', p: 'Looks come last, once the game is good. This slice changes nothing about the rules.', prompt: 'Last slice, looks only: add far-away hills and trees that slide by slower than the ground, a soft sun or moon, puffs of dust when I land, and a small shadow under the player.', more: KEEP, checks: ['The background moves slower than the ground', 'It still plays the same'] },
        { k: 'dials', t: 'Tune', h: 'Tune the jump', p: 'Spend a minute here. Game makers spend weeks on these two numbers: how hard you jump, and how hard you fall.' },
        { k: 'keep', t: 'Keep', h: 'You can build big things now', p: 'Slices work for anything. A school magazine, a revision app, a Roblox game: cut it up, and make each piece work.' }] },
    { id: 'site', pic: 'shop', name: 'A site people use', min: 15, line: 'A real site for a real group.', learn: 'Start with who it is for, and the first thing they need to know.', copy: (c) => B.site(c),
      say: ['Make a one-page website for ', ['club', 'our bake sale', 'our football team', 'a school band', 'a book club'], '. It should feel ', ['style', 'warm and friendly', 'bold and loud', 'clean and calm'], '.'],
      more: 'The people using it are students on their phones, in a hurry. In this order, show them: what it is in one sentence, a countdown to the next one, something they can tap to choose, and three questions people really ask. Make up a name for now, and do not use real people’s names.',
      steps: [
        { k: 'see', t: 'See it', h: 'A site with a job to do', p: 'Scroll the screen. The first thing on it answers the first question a visitor has. The rest can wait further down.' },
        { k: 'ask', t: 'Ask', h: 'Say who is coming', p: 'A good site starts with its visitors. This prompt tells the AI who they are and what they need first.', why: [['Who visits', 'students, on phones, in a hurry.'], ['What comes first', 'the order matters more than the colours.'], ['No real names', 'a site is public. Leave people’s names and faces out.']] },
        { k: 'run', t: 'Run', h: 'Try it like a visitor', p: 'Paste it and run it. Pretend you have never heard of this group. Can you tell what it is in three seconds?', checks: ['You can tell what it is straight away', 'The countdown is counting', 'You can tap to choose something'] },
        { k: 'go', t: 'Improve', h: 'Fix the words', p: 'AI loves long, shiny sentences. Real people do not talk like that. Ask it to stop.', prompt: 'Rewrite the words so that they sound like a student talking to a friend. Short sentences, no exclamation marks, nothing that sounds like an advert.', more: KEEP, checks: ['You would say it out loud', 'It is shorter than before'], same: 1 },
        { k: 'dials', t: 'Change', h: 'Put in the real details', p: 'Set the name, the day and the time. This is where it stops being an example.' },
        { k: 'keep', t: 'Keep', h: 'Open for visitors', p: 'Next, put it online so that people can visit it.' }] },
    { id: 'online', pic: 'rocket', name: 'Put it online', min: 10, line: 'Give your build an address and share it.', learn: 'A site is just a file on a computer that is always on.',
      steps: [
        { k: 'pick', t: 'Choose', h: 'Which one goes up?', p: 'Pick the build you are proudest of, then download it. It is one small file called index.html.' },
        { k: 'put', t: 'Put it up', h: 'Give it an address', p: 'Both of these are free. itch.io is made for games. GitHub Pages suits sites, and it is how Fresh is online too.' },
        { k: 'send', t: 'Share', h: 'Show everybody', p: 'Paste your address here to check it, then send it to the Fresh Showcase so that other people can play it.' },
        { k: 'keep', t: 'Done', h: 'You’re a builder now', p: 'You went from a sentence to something anyone can open. Go and have a stranger idea.' }] },
    { id: 'roblox', pic: 'obby', name: 'Script a Roblox obby', min: 20, line: 'Lava, coins and steps that vanish.', learn: 'The same way of asking works in Roblox Studio.', computer: 1,
      steps: [
        { k: 'lua', t: 'Set up', h: 'Open Roblox Studio', p: 'You need a computer for this one, because Studio does not run on a phone or an iPad.', list: ['Open Roblox Studio and start a new Baseplate.', 'Insert a Part, then copy it a few times to make steps to jump along.', 'Look for the Explorer window. It lists everything in your game.', 'Look for the Assistant button in the bar at the top. That is Studio’s own AI.'], tree: [['Workspace', 0], ['Baseplate', 1], ['Part', 1, 'new'], ['Part', 1, 'new'], ['ServerScriptService', 0]] },
        { k: 'lua', t: 'Lava', h: 'Make a part deadly', p: 'Rename one part to Lava and colour it orange. Click it, so that the Assistant knows which part you mean, then ask.', prompt: 'Add a script to this part. When a player touches it, they lose all their health and start again.', code: LUA.lava, where: 'a Script inside the Lava part', tree: [['Workspace', 0], ['Lava', 1], ['Script', 2, 'new'], ['ServerScriptService', 0]], checks: ['Press Play, walk into the lava, and you start again'] },
        { k: 'lua', t: 'Score', h: 'Give players a score', p: 'This script is not inside a part. It belongs to the whole game, so it goes in ServerScriptService.', prompt: 'Add a script in ServerScriptService that gives every player who joins a Coins score on the leaderboard, starting at 0. Use a folder called leaderstats.', code: LUA.board, where: 'a Script inside ServerScriptService', tree: [['Workspace', 0], ['Lava', 1], ['ServerScriptService', 0], ['Script', 1, 'new']], checks: ['Press Play and Coins shows at the top right'] },
        { k: 'lua', t: 'Coins', h: 'Something to collect', p: 'Make a small yellow part called Coin and click it. In its Properties, tick Anchored and untick CanCollide, so that it floats and you can run through it.', prompt: 'Add a script to this part so that it works as a coin. Touching it adds 1 to the player’s Coins in leaderstats, then it disappears and comes back after 5 seconds. One touch must only count once.', code: LUA.coin, where: 'a Script inside the Coin part', tree: [['Workspace', 0], ['Coin', 1], ['Script', 2, 'new'], ['Lava', 1], ['ServerScriptService', 0], ['Script', 1]], checks: ['A coin adds 1', 'It comes back after 5 seconds'] },
        { k: 'lua', t: 'Vanish', h: 'A step that lets you down', p: 'Pick one of your steps, tick Anchored, and make it treacherous. Then copy it, and the script comes along.', prompt: 'Add a script to this part so that it slowly fades after a player lands on it, then lets them fall through. It comes back after 3 seconds.', code: LUA.step, where: 'a Script inside the step', tree: [['Workspace', 0], ['Coin', 1], ['Step', 1], ['Script', 2, 'new'], ['ServerScriptService', 0]], checks: ['It fades, you fall, and it comes back'] },
        { k: 'keep', t: 'Keep', h: 'That’s an obby', p: 'Save it, then use File and Publish to Roblox when you want friends to try it. Send the link to the Showcase.', noFile: 1 }] },
  ];
  const FREE = { id: 'free', pic: 'anything', name: 'Build anything', min: 0, line: 'No steps. Just you, your idea and the bench.', learn: 'Goal, controls, ending, feeling. Then one change at a time.', copy: () => B.free(),
    say: ['Make ', ['kind', 'a game', 'a website', 'a tool', 'a quiz', 'some moving art'], ' about ', ['about', 'the thing I love most', 'my school', 'the ocean', 'music', 'my worst fear'], ' that people can use in ', ['time', 'one minute', 'ten seconds', 'five minutes'], '. It should feel ', ['feel', 'funny', 'calm', 'fast', 'spooky', 'beautiful'], '.'], more: 'Before you write any code, tell me your idea in two sentences and ask me the one question that would change it most. Then build it.',
    steps: [{ k: 'ask', t: 'Ask', h: 'What will you make?', p: 'Start from these words, then change anything you like once it is in your AI. The best builds start with something you really care about.' }, { k: 'run', t: 'Run', h: 'Try it out', p: 'Paste each new version here. Use one prompt for each change.', checks: [] }, { k: 'dials', t: 'Change', h: 'Tune it', p: 'If your code has settings at the top, they show up here.' }, { k: 'keep', t: 'Keep', h: 'Keep it, share it', p: 'Download it, put it online, and send it to the Showcase.' }] };
  root.QUESTS = { list: QUESTS, free: FREE, RULES, KEEP };
})(typeof window === 'undefined' ? globalThis : window);
