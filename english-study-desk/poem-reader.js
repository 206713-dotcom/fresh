// Public-domain transcriptions keyed by anthology selection and stable poem index.
const anthologyTexts = {
  "volume-1/13": {
    "source": "https://www.folger.edu/explore/shakespeares-works/shakespeares-sonnets/read/18/",
    "text": "Shall I compare thee to a summer’s day?\nThou art more lovely and more temperate.\nRough winds do shake the darling buds of May,\nAnd summer’s lease hath all too short a date.\nSometime too hot the eye of heaven shines,\nAnd often is his gold complexion dimmed;\nAnd every fair from fair sometime declines,\nBy chance or nature’s changing course untrimmed.\nBut thy eternal summer shall not fade\nNor lose possession of that fair thou ow’st,\nNor shall Death brag thou wand’rest in his shade,\nWhen in eternal lines to time thou grow’st.\n  So long as men can breathe or eyes can see,\n  So long lives this, and this gives life to thee."
  },
  "volume-3/9": {
    "source": "https://www.folger.edu/explore/shakespeares-works/shakespeares-sonnets/read/106/",
    "text": "When in the chronicle of wasted time\nI see descriptions of the fairest wights,\nAnd beauty making beautiful old rhyme\nIn praise of ladies dead and lovely knights,\nThen in the blazon of sweet beauty’s best,\nOf hand, of foot, of lip, of eye, of brow,\nI see their antique pen would have expressed\nEven such a beauty as you master now.\nSo all their praises are but prophecies\nOf this our time, all you prefiguring;\nAnd, for they looked but with divining eyes,\nThey had not ⌜skill⌝ enough your worth to sing.\n  For we, which now behold these present days,\n  Have eyes to wonder, but lack tongues to praise."
  },
  "volume-1/0": {
    "source": "https://www.potw.org/archive/potw210.html",
    "text": "LOve in Phantastique Triumph sat,\nWhilst Bleeding hearts about him flow'd,\nFor whom fresh pays he did create,\nAnd strange Tyrannick pow'r he shew'd;\nFrom thy bright Eyes he took his fires,\nWhich round about in sport he hurl'd;\nBut 'twas from mine he took desires,\nEnough t'undoe the Amorous world.\n\nFrom me he took his sighs and tears,\nFrom thee his pride and cruelty;\nFrom me his languishments and fears,\nAnd ev'ry killing Dart from thee:\nThus thou, and I, the God have arm'd,\nAnd set him up a Deity,\nBut my poor heart alone is harm'd,\nWhilst thine the Victor is, and free."
  },
  "volume-3/10": {
    "source": "https://jacklynch.net/Texts/ladies.html",
    "text": "Wife and Servant are the same,\nBut only differ in the Name:\nFor when that fatal Knot is ty’d,\nWhich nothing, nothing can divide:\nWhen she the word obey has said,\nAnd Man by Law supreme has made,\nThen all that’s kind is laid aside,\nAnd nothing left but State and Pride:\nFierce as an Eastern Prince he grows,\nAnd all his innate Rigor shows:\nThen but to look, to laugh, or speak,\nWill the Nuptial Contract break.\nLike Mutes she Signs alone must make,\nAnd never any Freedom take:\nBut still be govern’d by a Nod,\nAnd fear her Husband as her God:\nHim still must serve, him still obey,\nAnd nothing act, and nothing say,\nBut what her haughty Lord thinks fit,\nWho with the Pow’r, has all the Wit.\nThen shun, oh! shun that wretched State,\nAnd all the fawning Flatt’rers hate:\nValue your selves, and Men despise,\nYou must be proud, if you’ll be wise."
  },
  "volume-1/10": {
    "source": "https://www.jacklynch.net/Texts/marriedstate.html",
    "text": "A married state affords but little ease\nThe best of husbands are so hard to please.\nThis in wives’ careful faces you may spell\nThough they dissemble their misfortunes well.\nA virgin state is crowned with much content;\nIt’s always happy as it’s innocent.\nNo blustering husbands to create your fears;\nNo pangs of childbirth to extort your tears;\nNo children’s cries for to offend your ears;\nFew worldly crosses to distract your prayers:\nThus are you freed from all the cares that do\nAttend on matrimony and a husband too.\nTherefore Madam, be advised by me\nTurn, turn apostate to love’s levity,\nSuppress wild nature if she dare rebel.\nThere’s no such thing as leading apes in hell."
  },
  "volume-3/0": {
    "source": "https://en.wikisource.org/wiki/The_Rural_Muse/Insects",
    "text": "These tiny loiterers on the barley's beard,\nAnd happy units of a numerous herd\nOf playfellows, the laughing Summer brings,\nMocking the sunshine on their glittering wings,\nHow merrily they creep, and run, and fly!\nNo kin they bear to labour's drudgery,\nSmoothing the velvet of the pale hedge-rose;\nAnd where they fly for dinner no one knows—\nThe dew-drops feed them not—they love the shine\nOf noon, whose suns may bring them golden wine.\nAll day they're playing in their Sunday dress—\nWhen night reposes, for they can do no less;\nThen, to the heath-bell's purple hood they fly,\nAnd like to princes in their slumbers lie,\nSecure from rain, and dropping dews, and all,\nIn silken beds and roomy painted hall.\nSo merrily they spend their summer-day,\nNow in the corn-fields, now the new-mown hay.\nOne almost fancies that such happy things,\nWith coloured hoods and richly burnished wings,\nAre fairy folk, in splendid masquerade\nDisguised, as if of mortal folk afraid,\nKeeping their joyous pranks a mystery still,\nLest glaring day should do their secrets ill."
  }
};

const poemTextPrefix = "fresh-literature-poem:";
const sessionPoems = new Map();

function savedPoemText(key) {
  if (sessionPoems.has(key)) return sessionPoems.get(key);
  try { return localStorage.getItem(poemTextPrefix + key) || ""; }
  catch { return ""; }
}

function savePoemText(key,text) {
  sessionPoems.set(key,text);
  try {
    if (text) localStorage.setItem(poemTextPrefix + key,text);
    else localStorage.removeItem(poemTextPrefix + key);
    return true;
  } catch {
    return false;
  }
}
