export const gallerySources = {
  versailles: {
    title: 'The Treaty of Versailles, Part V',
    credit: 'Peace treaty, 1919 · Yale Law School Avalon Project transcription',
    url: 'https://avalon.law.yale.edu/imt/partv.asp',
    image: '../study-workspaces/media/versailles-signatures.webp',
    alt: 'A page of signatures on the Treaty of Versailles dated 28 June 1919.',
    imageCredit: 'Signature page · Public domain',
    imageRef: 'https://commons.wikimedia.org/wiki/File:Signatures_du_trait%C3%A9_de_Versailles_28_juin_1919_-_page_213.jpg',
    prompt: 'Read Article 160. What does the restriction tell you about the kind of security the treaty tried to create?',
    related: ['germany', 'league']
  },
  league: {
    title: 'The Covenant of the League of Nations',
    credit: 'Treaty text, 1919 · United Nations Office at Geneva',
    url: 'https://www.ungeneva.org/en/about/league-of-nations/covenant',
    prompt: 'Read Articles 10 and 16 together. What action was promised, and whose cooperation was needed to make it work?',
    related: ['versailles', 'outbreak-1939']
  },
  usa: {
    title: 'Migrant Mother',
    credit: 'Dorothea Lange, 1936 · Library of Congress, LC-USF34-009058-C',
    url: 'https://www.loc.gov/pictures/item/2017762891/',
    image: 'https://tile.loc.gov/storage-services/service/pnp/fsa/8b29000/8b29500/8b29516r.jpg',
    alt: 'A woman looks into the distance with her hand on her face as two children turn their heads into her shoulders.',
    prompt: 'What can you infer about the family from the photograph? What would you need other evidence to establish?',
    related: ['germany']
  },
  'outbreak-1939': {
    title: 'The Munich Agreement',
    credit: 'Government agreement, 1938 · Yale Law School Avalon Project transcription',
    url: 'https://avalon.law.yale.edu/imt/munich1.asp',
    prompt: 'Who agreed to the timetable for evacuation? How does the list of signatories affect your interpretation?',
    related: ['league', 'germany', 'ww2']
  },
  germany: {
    title: 'German History in Documents and Images',
    credit: 'Primary-source collection · German Historical Institute',
    url: 'https://germanhistorydocs.org/en/',
    prompt: 'Find one source on the economic crisis and one on Nazi campaigning. Which better explains a change in support, and why?',
    related: ['versailles', 'usa']
  }
};

export const glossary = {
  league: [['Collective security', 'An agreement to respond together to aggression. League sanctions depended on members enforcing them.']],
  'outbreak-1939': [['Appeasement', 'Making concessions to address grievances or avoid conflict. At Munich in 1938, Britain and France agreed to the transfer of the Sudetenland.']],
  containment: [['Containment', 'The policy of limiting the spread of communism. In Korea, preserving South Korea and attempting to reunify Korea were different objectives.']],
  versailles: [['Reparations', 'Payments for losses or damage. The Versailles treaty established liability; the total was determined later.']]
};

export const turningPoints = {
  league: [
    ['1921', 'The Åland Islands settlement showed how arbitration could resolve a dispute accepted by both sides.'],
    ['1931–33', 'Japan’s seizure of Manchuria exposed the difficulty of reversing aggression by a major power.'],
    ['1935–36', 'Sanctions against Italy did not stop its conquest of Abyssinia.']
  ],
  'outbreak-1939': [
    ['1936', 'German troops entered the Rhineland without military opposition from Britain or France.'],
    ['September 1938', 'The Munich Agreement transferred the Sudetenland to Germany.'],
    ['March 1939', 'Germany occupied Prague, and Britain subsequently guaranteed Polish independence.'],
    ['September 1939', 'Germany invaded Poland. Britain and France declared war.']
  ],
  usa: [
    ['October 1929', 'Share prices crashed, worsening a crisis with wider economic causes.'],
    ['March 1933', 'Roosevelt declared a bank holiday and introduced emergency banking legislation.'],
    ['1935', 'The Social Security Act expanded the federal role in welfare.'],
    ['1937–38', 'Recession returned, showing the limits of the recovery.']
  ]
};

export const interpretations = {
  league: ['Weak enforcement made the League vulnerable because it depended on members to supply sanctions and collective action.',
    'British and French strategic choices mattered more because they limited the use of powers the League already had.',
    'Compare the sanctions used in Abyssinia with the measures Britain and France chose to avoid.'],
  'outbreak-1939': ['Appeasement encouraged further demands by making previous expansion less costly.',
    'Hitler’s own objectives and the Nazi–Soviet Pact mattered more than British and French concessions.',
    'Use Munich and the invasion of Poland to explain where each interpretation is strongest.']
};

export const misconceptionQuestions = [
  ['versailles', 'Which statement correctly distinguishes Article 231 from the reparations total?',
    ['Article 231 established liability; the total was decided later.', 'Article 231 fixed the total at the Paris Peace Conference.',
      'The reparations total was fixed before the treaty.', 'Article 231 removed Germany’s liability.'], 0,
    'Article 231 provided a basis for liability in 1919. The amount was set in 1921. The date of the treaty and the date of the payment decision are different.'],
  ['league', 'Why could League sanctions fail even when the Council agreed on them?',
    ['The League could automatically seize all imports.', 'Enforcement depended on governments applying the measures.',
      'Economic sanctions required the aggressor’s consent.', 'Only a military victory could make sanctions legal.'], 1,
    'The League relied on member governments. In the Abyssinian crisis, an oil embargo was omitted and the Suez Canal remained open. Agreement on some sanctions did not guarantee effective enforcement.'],
  ['cold-war', 'Which policy offered a programme for European economic recovery?',
    ['The Warsaw Pact', 'The Berlin Blockade', 'The Marshall Plan', 'The Truman Doctrine’s original request for Greece and Turkey'], 2,
    'The Marshall Plan called for coordinated European recovery. The Truman Doctrine’s initial request concerned aid to Greece and Turkey. The Berlin Blockade and Warsaw Pact were different responses to Cold War tensions.'],
  ['outbreak-1939', 'Which development came after the Munich Agreement but before the invasion of Poland?',
    ['The remilitarisation of the Rhineland', 'The Anschluss with Austria', 'The declaration of war by Britain', 'The German occupation of Prague'], 3,
    'Munich was in September 1938 and Prague was occupied in March 1939. The Rhineland and Anschluss came before Munich. Britain declared war after Germany invaded Poland.']
];
