const readingDefinitions = [
  ["Phantastique", "Fantastic or extravagant. Love’s triumph is presented as an elaborate spectacle."],
  ["Tyrannick", "Tyrannical, or cruelly controlling. Behn describes Love as a ruler who abuses power."],
  ["shew’d", "Showed. The spelling reflects an older form of the verb."],
  ["languishments", "States of weakness or pining. The speaker’s suffering becomes part of Love’s armoury."],
  ["Deity", "A god or divine being."],
  ["lease", "A right to use something for a fixed time. Shakespeare makes summer’s beauty seem temporary."],
  ["temperate", "Mild or moderate. In the sonnet it suggests the person’s beauty is gentler than summer weather."],
  ["hath", "Has."], ["thou", "You, when you are the subject of the sentence."],
  ["thee", "You, when someone is speaking to or acting upon you."], ["thy", "Your."],
  ["ow’st", "Own or possess, in ‘that fair thou ow’st’."],
  ["untrimmed", "Stripped of its beauty or adornment."],
  ["wights", "People or human beings. Here the speaker means the beautiful people praised in old writing."],
  ["blazon", "A formal catalogue of someone’s features, often used to praise beauty."],
  ["prefiguring", "Anticipating or providing an early likeness of something that comes later."],
  ["divining", "Trying to see or foresee what is hidden or still to come."],
  ["Nuptial", "Relating to marriage or a wedding."], ["Rigor", "Harshness or strictness."],
  ["fawning", "Giving excessive praise to win approval."], ["shun", "Deliberately avoid."],
  ["dissemble", "Conceal what one really feels. The wives hide their unhappiness."],
  ["apostate", "Someone who abandons a belief. The poem uses the word figuratively for rejecting love."],
  ["matrimony", "Marriage."], ["levity", "Frivolity or lack of seriousness."],
  ["drudgery", "Hard, dull or repetitive work. The insects are imagined as free of it."],
  ["reposes", "Rests or becomes still."], ["burnished", "Polished or shiny."],
  ["masquerade", "A gathering involving disguises, or the act of putting on a false appearance."],
  ["heath-bell", "A bell-shaped flower on a kind of heather."],
  ["barley’s beard", "The bristle-like strands that grow from an ear of barley."],
  ["hullabaloo", "A noisy fuss or commotion, suggesting the crowds that gather around Sampath."],
  ["abstemiousness", "Self-restraint, especially in food and drink. In the orchard it helps sustain a public image of simplicity."],
  ["hermitage", "A secluded place where a hermit lives. Mr Chawla proposes a concrete one for Sampath."],
  ["hermits", "People who live apart from society, often for religious reasons."],
  ["unfathomable", "Impossible to understand or measure. Its movement from wisdom to money makes a joke about spiritual authority."],
  ["mundane", "Ordinary or everyday, especially contrasted with something spiritual."],
  ["proclamation", "A public or emphatic declaration. The monkeys’ behaviour is treated as evidence by believers."],
  ["authenticity", "Genuineness. In the orchard it means being regarded as a real holy man."],
  ["sylvan", "Wooded or associated with woodland."],
  ["constellation", "A recognisable group of stars. The comparison gives the fruit a sense of scale and mystery."],
  ["monsoon", "A seasonal wind and the period of heavy rain it brings to parts of South Asia."],
  ["convoy", "A group of vehicles travelling together."],
  ["bureaucracy", "The procedures and officials involved in running an institution or government."],
  ["litter", "Discarded rubbish left in a place."], ["gutter", "A channel that carries away rainwater."],
  ["porch", "A covered area outside a building’s entrance."], ["sill", "The ledge at the base of a window."],
  ["vent", "An opening that lets air move into or out of a room."],
  ["lingered", "Stayed or remained for longer than expected."], ["premature", "Happening too soon."],
  ["rehearsed", "Practised or prepared in advance, even if only in thought."],
  ["apparent", "Seeming to be true, whether or not it actually is."],
  ["fragility", "The quality of being easily broken or harmed."],
  ["inevitability", "The sense that something cannot be prevented."],
  ["ostentatious", "Designed to attract attention by showing off wealth or status."],
  ["austerity", "A plain or strict way of living with few comforts."],
  ["lethargy", "A lack of energy or alertness."],
];

function renderReadingGlossary(host, text) {
  const normalise = value => value.toLowerCase().replaceAll("’", "'").normalize("NFC");
  const words = " " + normalise(text || "").replace(/[^\p{L}'-]+/gu, " ") + " ";
  const matches = readingDefinitions.filter(([term]) => words.includes(" " + normalise(term) + " ")).slice(0, 12);
  const list = document.createElement("dl");
  for (const [term, meaning] of matches) {
    const label = document.createElement("dt");
    const definition = document.createElement("dd");
    label.textContent = term;
    definition.textContent = meaning;
    list.append(label, definition);
  }
  host.querySelector("dl")?.remove();
  if (matches.length) host.append(list);
  host.hidden = !matches.length;
}
