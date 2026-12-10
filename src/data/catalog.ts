import {
  BrickCategory,
  BuildMode,
  CategoryId,
  CategoryMeta,
  DifficultyLevel,
  ExperienceMode,
  FamilyParticipant,
  Quest,
  QuestGeneratorInput,
  QuestPreference,
  TimeOption,
} from '../types/brickQuest';

export const CATEGORIES: Record<CategoryId, CategoryMeta> = {
  fantasy: {
    id: 'fantasy',
    title: 'Fantasy Worlds',
    shortDescription: 'Castles, dragon lairs, enchanted forests, and hidden realms.',
    difficultyRange: 'Beginner – Advanced',
    accentHex: '#E2231A',
    surfaceTint: '#FDF2F2',
    textOnAccent: '#FFFFFF',
  },
  space: {
    id: 'space',
    title: 'Space & Future',
    shortDescription: 'Exploration craft, robot companions, orbital stations, and new worlds.',
    difficultyRange: 'Beginner – Advanced',
    accentHex: '#0055BF',
    surfaceTint: '#EFF5FC',
    textOnAccent: '#FFFFFF',
  },
  city: {
    id: 'city',
    title: 'City & Architecture',
    shortDescription: 'Bridges, modernist homes, pocket parks, and skyline landmarks.',
    difficultyRange: 'Intermediate – Advanced',
    accentHex: '#202020',
    surfaceTint: '#F4F3EF',
    textOnAccent: '#FFFFFF',
  },
  nature: {
    id: 'nature',
    title: 'Nature & Animals',
    shortDescription: 'Wild habitats, sculpted creatures, reefs, and living dioramas.',
    difficultyRange: 'Beginner – Intermediate',
    accentHex: '#237841',
    surfaceTint: '#EFF7F2',
    textOnAccent: '#FFFFFF',
  },
  vehicles: {
    id: 'vehicles',
    title: 'Vehicles & Machines',
    shortDescription: 'Endurance racers, aircraft, rugged rigs, and clever linkages.',
    difficultyRange: 'Beginner – Advanced',
    accentHex: '#F5C900',
    surfaceTint: '#FEF9E2',
    textOnAccent: '#202020',
  },
  everyday: {
    id: 'everyday',
    title: 'Everyday Magic',
    shortDescription: 'Dream bedrooms, miniature cafés, playgrounds, and playful reimaginings.',
    difficultyRange: 'Beginner – Intermediate',
    accentHex: '#E2231A',
    surfaceTint: '#FDF5F0',
    textOnAccent: '#FFFFFF',
  },
};

export const CATEGORY_LIST: CategoryMeta[] = Object.values(CATEGORIES);

export const EXPERIENCE_MODES: {
  id: ExperienceMode;
  title: string;
  ageBand: string;
  tagline: string;
  description: string;
  defaultDifficulty: DifficultyLevel;
  accentHex: string;
}[] = [
  {
    id: 'kids',
    title: 'Kids Experience',
    ageBand: 'Ages 5–10 · Guardian-Managed',
    tagline: 'Simple steps and playful stories',
    description:
      'Shorter builds, clear instructions, friendly encouragement, and an optional local passcode lock for grown-ups.',
    defaultDifficulty: 'beginner',
    accentHex: '#F5C900',
  },
  {
    id: 'teen',
    title: 'Teen Experience',
    ageBand: 'Ages 11–17',
    tagline: 'Bold builds and creative twists',
    description:
      'Step-up design challenges, smart building constraints, optional timers, and space to put your own spin on every build.',
    defaultDifficulty: 'intermediate',
    accentHex: '#0055BF',
  },
  {
    id: 'adult',
    title: 'Adult Builder Experience',
    ageBand: 'Ages 18+',
    tagline: 'Fine detail and display-worthy projects',
    description:
      'Thoughtful proportions, tricky building rules, layered textures, and rewarding builds at your own pace.',
    defaultDifficulty: 'advanced',
    accentHex: '#202020',
  },
  {
    id: 'family',
    title: 'Family Experience',
    ageBand: 'All Ages Together',
    tagline: 'Shared builds with roles for everyone',
    description:
      'Team quests split into clear parts so younger and older builders can create one combined scene side by side.',
    defaultDifficulty: 'beginner',
    accentHex: '#237841',
  },
];

export const TIME_OPTIONS: { id: TimeOption; label: string; minutes: number; hint: string }[] = [
  { id: '10m', label: '~10 minutes', minutes: 10, hint: 'Quick mini-build' },
  { id: '20m', label: '~20 minutes', minutes: 20, hint: 'Short build session' },
  { id: '30m', label: '~30 minutes', minutes: 30, hint: 'Classic build' },
  { id: '45m', label: '~45 minutes', minutes: 45, hint: 'Detailed build' },
  { id: '60m', label: '~60 minutes', minutes: 60, hint: 'Big project' },
  { id: 'longer', label: 'Longer (~90+ mins)', minutes: 90, hint: 'Multi-part build' },
];

export const BRICK_CATEGORIES: { id: BrickCategory; label: string; detail: string }[] = [
  { id: 'basic', label: 'Basic bricks', detail: 'Classic 2x2, 2x4, and 1x bricks' },
  { id: 'plates', label: 'Flat plates', detail: 'Baseplates, tiles, and thin layers' },
  { id: 'wheels', label: 'Wheels', detail: 'Tires, axles, or round hubs' },
  { id: 'windows', label: 'Windows & doors', detail: 'Frames, arches, and shutters' },
  { id: 'slopes', label: 'Slopes', detail: 'Roofs, wedges, and curved pieces' },
  { id: 'transparent', label: 'Transparent pieces', detail: 'Clear, neon, or glowing studs' },
  { id: 'technic', label: 'Technic elements', detail: 'Pins, beams, axles, or gears' },
  { id: 'special', label: 'Special pieces', detail: 'Plants, hinges, minifigures, odd shapes' },
];

export const BUILD_MODES: { id: BuildMode; label: string; detail: string }[] = [
  { id: 'solo', label: 'Solo', detail: 'Just you and your bricks' },
  { id: 'friend', label: 'With a friend', detail: 'Two-builder side-by-side challenge' },
  { id: 'family', label: 'With family', detail: 'Shared roles across skill levels' },
  { id: 'group', label: 'Group challenge', detail: '3–4+ builders combining parts' },
];

export const QUEST_PREFERENCES: { id: QuestPreference; label: string; detail: string }[] = [
  { id: 'creative', label: 'More creative', detail: 'Surprising colour twists and open-ended ideas' },
  { id: 'challenging', label: 'More challenging', detail: 'Stricter building rules and clever problem-solving' },
  { id: 'imaginative', label: 'More imaginative', detail: 'Story-rich worlds, landmarks, and characters' },
  { id: 'realistic', label: 'More realistic', detail: 'True-to-life shapes, neat edges, and clean framing' },
  { id: 'technical', label: 'More technical', detail: 'Sturdy joins, balance tricks, and moving parts' },
  { id: 'playful', label: 'More playful', detail: 'Fun surprises, cosy details, and hands-on play' },
];

export const DEFAULT_FAMILY_ROLES: Record<CategoryId, { role: string; objective: string }[]> = {
  fantasy: [
    { role: 'Keep Architect', objective: 'Build the main gatehouse or central tower.' },
    { role: 'Creature Sculptor', objective: 'Create a guardian dragon, owl, or forest spirit.' },
    { role: 'Terrain Weaver', objective: 'Design the bridge, moat, or enchanted trees.' },
    { role: 'Secret Keeper', objective: 'Hide a treasure room or trapdoor inside the scene.' },
  ],
  space: [
    { role: 'Hull Engineer', objective: 'Assemble the main spacecraft body or station core.' },
    { role: 'Rover & Bot Builder', objective: 'Build a compact droid or planetary scout buggy.' },
    { role: 'Habitat Designer', objective: 'Construct the docking bay, dome, or control deck.' },
    { role: 'Signal Specialist', objective: 'Add radar dishes, thrusters, and landing beacons.' },
  ],
  city: [
    { role: 'Landmark Lead', objective: 'Build the central tower or civic hall.' },
    { role: 'Neighbourhood Builder', objective: 'Create two cosy homes or corner shops.' },
    { role: 'Transit Planner', objective: 'Build a bridge, tram stop, or street crossing.' },
    { role: 'Park & Plaza Creator', objective: 'Add trees, benches, and a fountain square.' },
  ],
  nature: [
    { role: 'Landscape Shaper', objective: 'Build the cliff, riverbank, or forest floor.' },
    { role: 'Wildlife Maker', objective: 'Sculpt the main animal and a smaller companion.' },
    { role: 'Canopy Builder', objective: 'Layer leafy trees, vines, and flowering bushes.' },
    { role: 'Shelter Crafter', objective: 'Build a hidden burrow, nest, or ranger lookout.' },
  ],
  vehicles: [
    { role: 'Chassis Builder', objective: 'Create a sturdy frame and wheel or skid base.' },
    { role: 'Cabin & Body Designer', objective: 'Shape the cockpit, cargo bed, or sleek outer shell.' },
    { role: 'Feature Specialist', objective: 'Add spoilers, tool arms, or hinged hatches.' },
    { role: 'Pit & Track Maker', objective: 'Build a ramp, repair stand, or finish gate.' },
  ],
  everyday: [
    { role: 'Room Framer', objective: 'Build the floor plan and two clean cutaway walls.' },
    { role: 'Furniture Maker', objective: 'Craft a bed, counter, workbench, or reading chair.' },
    { role: 'Mini-Prop Crafter', objective: 'Design tiny lamps, mugs, plants, or books.' },
    { role: 'Playful Twist Lead', objective: 'Add one surprising hidden feature or secret compartment.' },
  ],
};

function makeChecklist(items: string[], prefix: string) {
  return items.map((text, idx) => ({
    id: `${prefix}-chk-${idx + 1}`,
    text,
    done: false,
  }));
}

function makeParticipants(category: CategoryId, buildMode: BuildMode): FamilyParticipant[] {
  if (buildMode === 'solo') return [];
  const roles = DEFAULT_FAMILY_ROLES[category];
  const count = buildMode === 'friend' ? 2 : 4;
  return roles.slice(0, count).map((item, idx) => ({
    id: `part-${idx + 1}`,
    name: `Builder ${idx + 1}`,
    role: item.role,
    objective: item.objective,
    done: false,
  }));
}

interface CuratedSeed {
  id: string;
  title: string;
  category: CategoryId;
  difficulty: DifficultyLevel;
  timeTarget: TimeOption;
  preference: QuestPreference;
  story: string;
  objective: string;
  requirements: string[];
  constraints: string[];
  bonusChallenge: string;
  storyPrompt: string;
  checklist: string[];
  isTodaysSample?: boolean;
}

const CURATED_SEEDS: CuratedSeed[] = [
  // FANTASY WORLDS (5)
  {
    id: 'cur-fantasy-1',
    title: 'The Lantern Watchtower Castle',
    category: 'fantasy',
    difficulty: 'beginner',
    timeTarget: '20m',
    preference: 'imaginative',
    story: 'A coastal kingdom needs a glowing tower to guide friendly ships safely past the mist.',
    objective: 'Build a magical castle gatehouse crowned with a tall beacon turret.',
    requirements: [
      'A sturdy arched entranceway wide enough for a traveller',
      'At least one tall lookout tower with a bright top lantern',
      'A small courtyard banner or flag at the summit',
    ],
    constraints: [
      'Keep the castle footprint compact enough to sit on one hand',
      'Use bright warm colours (optional transparent pieces) for the beacon',
    ],
    bonusChallenge: 'Build a tiny removable drawbridge or secret side door.',
    storyPrompt: 'Who keeps the castle lantern lit through stormy nights, and what signal does it send?',
    checklist: [
      'Lay out the gatehouse base and archway',
      'Stack the main castle walls for strength',
      'Raise the lookout turret above the roofline',
      'Crown the tower with your beacon and banner',
    ],
  },
  {
    id: 'cur-fantasy-2',
    title: 'Emberwing Dragon’s Cliffside Lair',
    category: 'fantasy',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'creative',
    story: 'High in the basalt peaks, a gentle guardian dragon warms a cavern full of ancient stories.',
    objective: 'Create a layered mountain lair perched above a stony ledge, complete with a brick-built dragon.',
    requirements: [
      'A craggy cliff overhang or cave mouth',
      'A treasure hoard or glowing crystal cluster tucked inside',
      'A brick-built dragon figure with distinct wings and tail',
    ],
    constraints: [
      'Avoid using flat walls — stagger bricks to make the rock look natural',
      'Balance the dragon so it perches securely on its ledge',
    ],
    bonusChallenge: 'Add hinged wings or a rotating neck joint if your pieces allow.',
    storyPrompt: 'What unusual object is the dragon’s most prized treasure—and why isn’t it gold?',
    checklist: [
      'Build the stepped cliff base and cave entrance',
      'Decorate the interior hoard with contrasting colours',
      'Sculpt the dragon body, wings, and head',
      'Position the dragon on the perch and test stability',
    ],
  },
  {
    id: 'cur-fantasy-3',
    title: 'Secret Kingdom Under the Roots',
    category: 'fantasy',
    difficulty: 'advanced',
    timeTarget: '45m',
    preference: 'imaginative',
    story: 'Beneath an ancient hollow oak lies a miniature sanctuary only visible when the moss parts.',
    objective: 'Design a two-level secret kingdom showing the woodland surface above and a hidden hall below.',
    requirements: [
      'An upper forest floor with gnarled roots and canopy leaves',
      'A lower vaulted chamber with a throne, library, or council table',
      'A concealed staircase or hatch connecting top and bottom',
    ],
    constraints: [
      'Make the upper canopy removable or hinged so you can peek inside',
      'Use earthy tones on top and jewel-bright accents underground',
    ],
    bonusChallenge: 'Hide a tiny secret emblem somewhere inside the roots.',
    storyPrompt: 'How do inhabitants travel between the surface woods and the underground hall unseen?',
    checklist: [
      'Frame the underground hall and central pillar',
      'Furnish the lower chamber with miniature details',
      'Construct the woodland roof and twisting tree roots',
      'Connect both levels with a hidden passage',
    ],
  },
  {
    id: 'cur-fantasy-4',
    title: 'Whispering Canopy Enchanted Forest',
    category: 'fantasy',
    difficulty: 'beginner',
    timeTarget: '20m',
    preference: 'playful',
    story: 'Every tree in this woodland has a slightly different twist, glowing mushroom, or tiny doorway.',
    objective: 'Build an enchanted forest clearing with three distinct trees and a mossy stone path.',
    requirements: [
      'Three trees built using different brick techniques or heights',
      'A winding footpath or stepping stones across a stream',
      'One magical detail such as oversized mushrooms or a tiny door in a trunk',
    ],
    constraints: [
      'Do not make any two trees identical',
      'Leave clear open space in the middle for storytelling play',
    ],
    bonusChallenge: 'Add a tiny woodland signpost pointing to three imaginary places.',
    storyPrompt: 'If a hiker follows the stepping stones past midnight, where do they arrive?',
    checklist: [
      'Create the clearing base and stepping-stone trail',
      'Build three distinct tree trunks and canopies',
      'Add mushrooms, flowers, or a trunk doorway',
      'Place a tiny woodland signpost or critter',
    ],
  },
  {
    id: 'cur-fantasy-5',
    title: 'Clockwork Market Fantasy Village',
    category: 'fantasy',
    difficulty: 'intermediate',
    timeTarget: '45m',
    preference: 'realistic',
    story: 'Merchants and potion-makers gather along a crooked cobbled lane beside a rushing millstream.',
    objective: 'Create a bustling fantasy village corner featuring two timbered cottages and an outdoor market stall.',
    requirements: [
      'Two angled buildings with contrasting pitched roofs',
      'A striped awning market stall displaying miniature goods',
      'A cobbled bridge or stone well anchoring the square',
    ],
    constraints: [
      'Angle at least one building off the straight grid',
      'Use no more than four main colours across the rooftops and walls',
    ],
    bonusChallenge: 'Build a spinning waterwheel beside the stream (optional axle pieces).',
    storyPrompt: 'What rare item does the corner stall sell that every traveller wants?',
    checklist: [
      'Plan the crooked street layout and central well',
      'Build the first cottage with textured walls and roof',
      'Add the second angled building for depth',
      'Set up the market stall awning and tiny wares',
    ],
  },

  // SPACE & FUTURE (5)
  {
    id: 'cur-space-1',
    title: 'Horizon-7 Exploration Spacecraft',
    category: 'space',
    difficulty: 'beginner',
    timeTarget: '20m',
    preference: 'creative',
    story: 'A nimble research vessel is launching to map an uncharted ring of ice moons.',
    objective: 'Build a sleek futuristic spacecraft with swept wings, dual thrusters, and an explorer cockpit.',
    requirements: [
      'A tapered nose and distinct cockpit area',
      'Symmetrical left and right wings or stabilizer fins',
      'Twin rear thrusters with glowing exhaust bricks',
    ],
    constraints: [
      'Make sure the craft can rest evenly on a tabletop or landing skids',
      'Keep the hull solid enough to swoop safely in your hand',
    ],
    bonusChallenge: 'Add a detachable mini probe tucked behind the cockpit.',
    storyPrompt: 'What unexpected signal did Horizon-7 detect when it cleared the outer moon?',
    checklist: [
      'Build a strong central fuselage spine',
      'Attach symmetrical wings and engine pods',
      'Shape the cockpit canopy and forward sensors',
      'Test swoosh balance and landing stability',
    ],
  },
  {
    id: 'cur-space-2',
    title: 'PIP-8 Friendly Robot Companion',
    category: 'space',
    difficulty: 'beginner',
    timeTarget: '10m',
    preference: 'playful',
    story: 'Every orbital workshop needs a cheerful helper bot that sorts loose bolts and brews cocoa.',
    objective: 'Create a characterful robot companion with an expressive face and helpful tool arms.',
    requirements: [
      'A head with expressive eyes or a visor screen',
      'A compact torso with chest gauges or a storage bay',
      'Two distinct arms or treads built to stand independently',
    ],
    constraints: [
      'Use at least one unexpected household-inspired colour accent',
      'Give the robot a signature tool or antenna on top',
    ],
    bonusChallenge: 'Build a small charging dock or pet micro-drone for PIP-8.',
    storyPrompt: 'What is PIP-8’s favourite job in the workshop—and what task does it always fumble?',
    checklist: [
      'Construct sturdy feet, treads, or wheel base',
      'Build the torso and chest control panel',
      'Attach two expressive arms and tool hands',
      'Craft the head and signature antenna',
    ],
  },
  {
    id: 'cur-space-3',
    title: 'Orbital Ring Space Station',
    category: 'space',
    difficulty: 'advanced',
    timeTarget: '60m',
    preference: 'technical',
    story: 'Astronauts and botanists share a modular hub orbiting high above a dusty terraformed planet.',
    objective: 'Design a multi-pod space station featuring a central docking hub, solar wings, and a biodome.',
    requirements: [
      'A central docking ring or multi-way core hub',
      'Two broad solar array wings angled away from the core',
      'A greenhouse biodome module with miniature greenery inside',
    ],
    constraints: [
      'Support the station on a clean display stand so it hovers above the desk',
      'Keep modules visually distinct by function using colour coding',
    ],
    bonusChallenge: 'Make one pod detach cleanly as an emergency return shuttle.',
    storyPrompt: 'What crop thrives best inside the zero-gravity greenhouse dome?',
    checklist: [
      'Build the elevated display stand and central core',
      'Attach the greenhouse biodome and interior plants',
      'Construct balanced twin solar panel wings',
      'Add communications dishes and docking collar',
    ],
  },
  {
    id: 'cur-space-4',
    title: 'Skyline 2140 Futuristic City Block',
    category: 'space',
    difficulty: 'intermediate',
    timeTarget: '45m',
    preference: 'realistic',
    story: 'In the vertical cities of tomorrow, monorails glide between garden-draped skybridges.',
    objective: 'Build a futuristic city block with two stepped towers linked by an elevated skybridge.',
    requirements: [
      'Two towers with layered setbacks and vertical greenery',
      'An elevated skybridge or transit rail spanning between them',
      'A street-level landing pad or charging plaza below',
    ],
    constraints: [
      'Use clean repeating window rhythms along the facades',
      'Build the skybridge strong enough to support itself without sagging',
    ],
    bonusChallenge: 'Build a micro-scale hover shuttle docked at the skybridge.',
    storyPrompt: 'How do citizens move from the plaza gardens to the top skybridge in under ten seconds?',
    checklist: [
      'Lay out the plaza base and tower footprints',
      'Build both towers to staggered heights',
      'Span the gap with an elevated skybridge',
      'Detail rooftop gardens and transit pad',
    ],
  },
  {
    id: 'cur-space-5',
    title: 'Boreal-9 Uncharted Alien Planet',
    category: 'space',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'imaginative',
    story: 'Scanners reveal crystal geysers and floating spore-trees on a newly charted exoplanet.',
    objective: 'Invent a miniature alien planet diorama showcasing unusual terrain, flora, and a lone rover.',
    requirements: [
      'Layered alien terrain with a vivid colour palette you rarely use together',
      'Three sculptural alien plants, coral spires, or crystal formations',
      'A tiny 4-wheeled or legged survey probe exploring the surface',
    ],
    constraints: [
      'Avoid green grass and grey rocks—invent a new geology',
      'Create dramatic height contrast across the terrain',
    ],
    bonusChallenge: 'Hide a buried ancient relic poking out of a crater rim.',
    storyPrompt: 'What happens to the rover’s compass whenever it drives near the crystal spires?',
    checklist: [
      'Sculpt a cratered or terraced alien base',
      'Build three sculptural extraterrestrial formations',
      'Assemble a tiny survey rover or probe',
      'Stage the probe mid-discovery on the terrain',
    ],
  },

  // CITY & ARCHITECTURE (5)
  {
    id: 'cur-city-1',
    title: 'Pocket Skyline Miniature City',
    category: 'city',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'creative',
    story: 'Urban planners need a micro-scale vision of a walkable waterfront district.',
    objective: 'Design a dense miniature city skyline combining high-rises, a harbour edge, and tiny trees.',
    requirements: [
      'At least five distinct micro-buildings of varied heights and silhouettes',
      'A waterfront promenade or canal slicing along one edge',
      'Micro-scale details like rooftop spires, tiny boats, or a plaza',
    ],
    constraints: [
      'Keep everything in consistent micro-scale (1 stud = 1 storey or block)',
      'Limit your palette to three main building tones plus water and greenery',
    ],
    bonusChallenge: 'Include one curving or cantilevered landmark building.',
    storyPrompt: 'Which tiny building in your micro-city holds the neighbourhood’s best rooftop cinema?',
    checklist: [
      'Divide the base into harbour water and city blocks',
      'Arrange five varied building footprints',
      'Build layered facades and distinctive rooftops',
      'Add waterfront trees, pier, and micro boats',
    ],
  },
  {
    id: 'cur-city-2',
    title: 'The Floating City Archway Bridge',
    category: 'city',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'technical',
    story: 'Two cliffside districts rely on a single dramatic span strong enough for trams and cyclists.',
    objective: 'Build a freestanding architectural bridge featuring both an upper deck and decorative arch or truss.',
    requirements: [
      'Two solid stone-style piers anchoring each bank',
      'A clear roadway or walkway deck spanning the central gap',
      'Structural arches, suspension cables, or diagonal bracing beneath or above',
    ],
    constraints: [
      'The centre span must stand freely with zero middle pillar',
      'Leave enough clearance underneath for a miniature boat to pass',
    ],
    bonusChallenge: 'Add tiny streetlamps and a pedestrian lookout balcony mid-span.',
    storyPrompt: 'Why do locals gather on the bridge’s middle balcony every Friday at sunset?',
    checklist: [
      'Build two balanced riverbank piers',
      'Span the gap with interlocking plates or beams',
      'Construct supporting arches or suspension towers',
      'Test mid-span strength and add railings',
    ],
  },
  {
    id: 'cur-city-3',
    title: 'Cantilever Creek Modern House',
    category: 'city',
    difficulty: 'advanced',
    timeTarget: '60m',
    preference: 'realistic',
    story: 'An architect wants a sunlit hillside home that blends glass terraces with warm timber accents.',
    objective: 'Create a modern architectural house featuring a cantilevered upper floor and outdoor terrace.',
    requirements: [
      'Two offsetting geometric volumes (ground floor and cantilevered upper box)',
      'Large window openings framed cleanly in dark or light contrast',
      'A minimalist garden terrace, shallow pool, or patio',
    ],
    constraints: [
      'Use clean flat roof lines and crisp 90-degree corners',
      'Build the overhang cleanly without visible sagging',
    ],
    bonusChallenge: 'Furnish the interior living room so it is visible through the window glass.',
    storyPrompt: 'Who lives in this hillside home, and what do they sketch on the upper terrace?',
    checklist: [
      'Frame the ground volume and patio base',
      'Construct large glazed window bays',
      'Build and balance the cantilevered upper storey',
      'Detail rooftop skylight, planter boxes, and steps',
    ],
    isTodaysSample: true,
  },
  {
    id: 'cur-city-4',
    title: 'Sunbeam Corner Public Park',
    category: 'city',
    difficulty: 'beginner',
    timeTarget: '20m',
    preference: 'playful',
    story: 'A busy intersection is turning into a green oasis where neighbours meet and dogs chase pigeons.',
    objective: 'Design a lively public park tile with curved pathways, a fountain, benches, and shady trees.',
    requirements: [
      'A central water fountain or sculpture pedestal',
      'At least two park benches and a tiled walkway',
      'Shady brick trees and flowerbeds framing the corners',
    ],
    constraints: [
      'Use smooth or contrasting tiles to separate paths from grass',
      'Include one tiny interactive spot like a book-swap box or food cart',
    ],
    bonusChallenge: 'Build a miniature gazebo or chess table under the largest tree.',
    storyPrompt: 'What local legend explains the statue at the centre of the park fountain?',
    checklist: [
      'Lay out grass zones and diagonal walking paths',
      'Build the central fountain feature',
      'Add benches, lamp posts, and a tiny kiosk',
      'Plant varied trees and colourful flower clusters',
    ],
  },
  {
    id: 'cur-city-5',
    title: 'Meridian Needle Landmark Tower',
    category: 'city',
    difficulty: 'advanced',
    timeTarget: '45m',
    preference: 'challenging',
    story: 'Every great skyline needs a signature spire visible from every bridge in town.',
    objective: 'Build a tall landmark observation tower with a sculpted base, viewing deck, and tapered spire.',
    requirements: [
      'A wide civic plaza base transitioning smoothly into a slender shaft',
      'An overhanging observation deck near the upper third',
      'A symmetrical spire tip reaching gracefully upward',
    ],
    constraints: [
      'The tower must stand securely upright without leaning',
      'Use no more than three main colours across the entire monument',
    ],
    bonusChallenge: 'Add an exterior glass elevator track running up one face.',
    storyPrompt: 'What panoramic view greets visitors who step onto the top deck on a clear morning?',
    checklist: [
      'Anchor a heavy, balanced base plaza',
      'Construct the vertical core with repeating texture',
      'Build the projecting observation deck',
      'Taper into the crowning spire and test balance',
    ],
  },

  // NATURE & ANIMALS (5)
  {
    id: 'cur-nature-1',
    title: 'Riverbank Otter Habitat',
    category: 'nature',
    difficulty: 'beginner',
    timeTarget: '20m',
    preference: 'playful',
    story: 'Down by the mossy bend, playful river otters stack smooth pebbles along a rushing brook.',
    objective: 'Build a cosy animal habitat combining water, riverbank stones, reeds, and a brick-built otter.',
    requirements: [
      'A winding blue stream banked by tan or grey river stones',
      'Tall reeds, ferns, or overhanging willow branches',
      'A small brick-built otter with a rounded tail and whiskers',
    ],
    constraints: [
      'Blend water into shore using stepped plate layers',
      'Give the otter a favourite shiny pebble or fish to hold',
    ],
    bonusChallenge: 'Build a hollow log slide leading straight into the stream.',
    storyPrompt: 'Where does the otter hide its collection of smooth river treasures?',
    checklist: [
      'Layer blue plates for the stream bed',
      'Stack river rocks and mossy banks',
      'Add tall reeds and bankside bushes',
      'Sculpt the otter and stage it by the water',
    ],
  },
  {
    id: 'cur-nature-2',
    title: 'Emerald Mist Jungle Canopy',
    category: 'nature',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'imaginative',
    story: 'Deep inside a tropical gorge, cascading vines shelter colourful toucans and hidden orchids.',
    objective: 'Create a dense jungle environment with layered canopy levels, a waterfall, and bright wildlife.',
    requirements: [
      'Multi-level foliage creating deep shade below and sunlit tops above',
      'A cascading waterfall dropping into a misty pool',
      'At least one colourful jungle bird or tree frog built from bricks',
    ],
    constraints: [
      'Use at least three shades of green or natural leaf tones',
      'Include dangling vines hanging down from the upper canopy',
    ],
    bonusChallenge: 'Tuck a moss-covered ancient stone mask behind the waterfall.',
    storyPrompt: 'Which rare flower only blooms when the waterfall spray hits the cliff?',
    checklist: [
      'Build the rocky gorge wall and plunge pool',
      'Cascade translucent or white-and-blue water bricks',
      'Layer giant jungle trees and hanging vines',
      'Sculpt a bright toucan or frog perched on a branch',
    ],
  },
  {
    id: 'cur-nature-3',
    title: 'Coral Lantern Underwater World',
    category: 'nature',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'creative',
    story: 'Far below the sunlit waves, glowing reef arches teem with sea turtles and curious octopuses.',
    objective: 'Design a vibrant underwater reef diorama framed by coral arches and swimming sea life.',
    requirements: [
      'A sandy seafloor studded with varied coral fans and kelp stalks',
      'At least two distinct sea creatures (such as a turtle, ray, or octopus)',
      'A dramatic natural rock or coral arch spanning the scene',
    ],
    constraints: [
      'Keep sea creatures suspended or perched cleanly on clear stands or kelp',
      'Mix warm coral reds, yellows, and purples against cool ocean blues',
    ],
    bonusChallenge: 'Include a sunken compass or miniature treasure chest half-buried in sand.',
    storyPrompt: 'What ancient reef highway do the sea turtles follow every autumn?',
    checklist: [
      'Create the sandy seafloor and rocky reef ridge',
      'Sculpt the sweeping coral arch',
      'Populate the reef with kelp and bright coral',
      'Build and position two sea creatures mid-swim',
    ],
  },
  {
    id: 'cur-nature-4',
    title: 'Woodland Fox Character Sculpture',
    category: 'nature',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'realistic',
    story: 'A clever red fox pauses mid-step on a mossy stump, ears perked toward rustling leaves.',
    objective: 'Build an expressive, display-ready animal sculpture of a woodland fox with a bushy white-tipped tail.',
    requirements: [
      'A sculpted head with pointed ears, snout, and expressive eyes',
      'A balanced sitting or mid-stride body with four legs',
      'A curved, bushy tail finished with a bright white tip',
    ],
    constraints: [
      'Use slopes and staggered bricks to soften blocky corners',
      'The fox must stand steadily without tipping forward',
    ],
    bonusChallenge: 'Build a small mossy tree stump or fallen log plinth beneath it.',
    storyPrompt: 'What sound made the fox freeze right at the edge of the clearing?',
    checklist: [
      'Build the torso frame and balanced leg stance',
      'Shape the chest fur and curving tail',
      'Sculpt the angled snout, eyes, and pointed ears',
      'Refine silhouette angles and optional forest base',
    ],
  },
  {
    id: 'cur-nature-5',
    title: 'Tidepool Miniature Ecosystem',
    category: 'nature',
    difficulty: 'beginner',
    timeTarget: '20m',
    preference: 'imaginative',
    story: 'When the ocean tide retreats, a single rocky basin turns into a bustling miniature world.',
    objective: 'Create a self-contained tidepool ecosystem showing seaweed, starfish, crabs, and layered rock.',
    requirements: [
      'A stepped rocky rim holding a shallow blue water basin',
      'At least three tiny tidepool inhabitants (starfish, crab, anemone, or snail)',
      'Patches of wet dark rock contrasting with dry upper stone',
    ],
    constraints: [
      'Build inside a tidy square or rounded island footprint',
      'Make every creature recognizable using five bricks or fewer each',
    ],
    bonusChallenge: 'Add a tiny wooden research magnifying stand or field notebook nearby.',
    storyPrompt: 'What happens in your tidepool during the six hours before the ocean returns?',
    checklist: [
      'Frame the stepped rock basin and water surface',
      'Add wet seaweed ribbons and barnacle clusters',
      'Craft miniature crabs, starfish, and anemones',
      'Detail the upper dry ledge with coastal pebbles',
    ],
  },

  // VEHICLES & MACHINES (5)
  {
    id: 'cur-vehicles-1',
    title: 'Apex 24 Endurance Racing Car',
    category: 'vehicles',
    difficulty: 'beginner',
    timeTarget: '20m',
    preference: 'playful',
    story: 'Rain clouds are gathering over the circuit as the sleek number-24 racer lines up on pole.',
    objective: 'Build a fast, low-slung racing car with bold racing stripes, cockpit halo, and rear wing.',
    requirements: [
      'Four smoothly rolling wheels tucked cleanly inside wheel arches or fenders',
      'An aerodynamic front splitter and tall rear spoiler',
      'Distinct racing livery using two bold contrasting colours',
    ],
    constraints: [
      'Check that all four wheels spin freely without rubbing the fenders',
      'Keep the chassis low and wide for cornering looks',
    ],
    bonusChallenge: 'Build a tiny pit-stop tyre rack and lollipop sign.',
    storyPrompt: 'What last-second strategy call helped car 24 win in the final lap?',
    checklist: [
      'Assemble a solid chassis with clean axle clearance',
      'Test all four wheels rolling smoothly',
      'Build sleek sidepods, nose cone, and cockpit',
      'Mount the rear wing and contrasting racing stripes',
    ],
  },
  {
    id: 'cur-vehicles-2',
    title: 'Albatross Twin-Prop Seaplane',
    category: 'vehicles',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'realistic',
    story: 'Island mail and urgent supplies rely on an all-weather seaplane built to land on glassy bays.',
    objective: 'Design a rugged twin-propeller aircraft equipped with under-wing pontoons and a cargo hatch.',
    requirements: [
      'A streamlined fuselage with a high-mounted main wing',
      'Two wing-mounted engine nacelles with spinning propellers (optional Technic pins)',
      'Twin pontoon floats underneath so the plane sits level on the table',
    ],
    constraints: [
      'Reinforce the wing join so the wings stay rigid when held',
      'Use bright rescue or expedition colours so it stands out over water',
    ],
    bonusChallenge: 'Add a hinged rear cargo door holding a tiny supply crate.',
    storyPrompt: 'Which remote lighthouse island is waiting for today’s supply drop?',
    checklist: [
      'Build the central cabin and tapered tail fin',
      'Construct the rigid high wing and engine pods',
      'Attach twin landing pontoons balanced underneath',
      'Add cockpit windows, tail rudder, and rescue stripes',
    ],
  },
  {
    id: 'cur-vehicles-3',
    title: 'Stratos Hover-Cargo Transport',
    category: 'vehicles',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'imaginative',
    story: 'Across snowy mountain passes without roads, articulated hover-transports haul modular pods.',
    objective: 'Create a futuristic transport vehicle featuring angled thrusters and a detachable cargo container.',
    requirements: [
      'An armoured forward cab with wide panoramic viewports',
      'Four directional hover-thruster pods instead of standard wheels',
      'A removable cargo container locked cleanly onto the rear deck',
    ],
    constraints: [
      'The vehicle must rest stably on its thruster pods or landing pads',
      'Make the cargo container easy to lift off without dismantling the truck',
    ],
    bonusChallenge: 'Build a miniature loader forklift to slide the cargo container off.',
    storyPrompt: 'What fragile cargo inside the container needs zero-bump hover suspension?',
    checklist: [
      'Build the main deck frame and thruster mounts',
      'Design the angled forward cab and sensor array',
      'Construct four matching hover pods',
      'Build a snap-on modular cargo crate',
    ],
  },
  {
    id: 'cur-vehicles-4',
    title: 'Titan Ridge Tracked Excavator',
    category: 'vehicles',
    difficulty: 'advanced',
    timeTarget: '45m',
    preference: 'technical',
    story: 'Clears boulders from mountain roads with a heavy undercarriage and articulated boom arm.',
    objective: 'Build a heavy construction machine with a wide track base, swivelling cab, and jointed scoop arm.',
    requirements: [
      'A rugged tracked or heavy-wheeled undercarriage with counterweight',
      'An operator cab positioned beside the boom mount',
      'A multi-segment digging arm ending in a scooped bucket',
    ],
    constraints: [
      'Use high-visibility yellow, orange, or industrial red with dark charcoal chassis',
      'Balance the rear counterweight so the extended arm does not tip the machine',
    ],
    bonusChallenge: 'Add hinged joints (if hinge/Technic pieces are available) so the arm poses at multiple angles.',
    storyPrompt: 'What surprising fossil or buried tunnel did the Titan Ridge crew uncover today?',
    checklist: [
      'Build the wide undercarriage and rear counterweight',
      'Construct the side-mounted operator cab',
      'Assemble the multi-section boom and bucket',
      'Test balance with the arm fully extended',
    ],
  },
  {
    id: 'cur-vehicles-5',
    title: 'Hand-Crank Kinetic Marble Lift',
    category: 'vehicles',
    difficulty: 'advanced',
    timeTarget: '60m',
    preference: 'challenging',
    story: 'Turn an ordinary pile of bricks and axles into a kinetic desk sculpture you can test by hand.',
    objective: 'Design a manual crank or lever mechanism (using Technic or hinge pieces if available) that lifts or waves a brick-built element.',
    requirements: [
      'A sturdy weighted frame that stays anchored while operated',
      'A clear input handle, lever, or crank accessible from one side',
      'A visible moving output such as a waving flag, tipping ramp, or rising elevator platform',
    ],
    constraints: [
      'Test your mechanism smoothly by hand—adjust spacing if any bricks rub or bind',
      'If you do not have axles or hinges, build a manual sliding drawer or seesaw balance instead',
    ],
    bonusChallenge: 'Add a second linked motion triggered by the same handle.',
    storyPrompt: 'What playful workshop invention did you just bring to life on your desk?',
    checklist: [
      'Check which hinge, axle, or sliding bricks you have on hand',
      'Build a heavy, braced support stand',
      'Assemble and test the moving arm, seesaw, or crank',
      'Add a fun sculpted topper to show off the motion',
    ],
  },

  // EVERYDAY MAGIC (5)
  {
    id: 'cur-everyday-1',
    title: 'The Loft of Curious Dreams Bedroom',
    category: 'everyday',
    difficulty: 'beginner',
    timeTarget: '20m',
    preference: 'playful',
    story: 'Every corner of this dream bedroom hides something fun: a loft bunk, glowing lamp, and tiny arcade.',
    objective: 'Build a cutaway dream bedroom packed with custom furniture and personal hobby details.',
    requirements: [
      'Two cutaway walls framing a patterned floor rug',
      'A raised bunk bed or cosy window reading nook',
      'At least three miniature hobby items (bookshelf, guitar, telescope, or desk)',
    ],
    constraints: [
      'Leave two sides open so hands can easily reach inside to rearrange',
      'Use colour patterns to make the floor rug pop',
    ],
    bonusChallenge: 'Hide a secret comic-book stash under a hinged bed tile.',
    storyPrompt: 'Which corner of this room would you spend an entire rainy Sunday in?',
    checklist: [
      'Tile a cosy bedroom floor and patterned rug',
      'Raise two clean cutaway walls with a window',
      'Build the loft bed or window nook',
      'Fill the room with three miniature hobby props',
    ],
  },
  {
    id: 'cur-everyday-2',
    title: 'Midnight Noodle & Pastry Corner Café',
    category: 'everyday',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'realistic',
    story: 'Warm steam rises from a tiny six-stool street restaurant tucked beneath glowing paper lanterns.',
    objective: 'Create a detailed miniature restaurant with an open serving counter, kitchen prep station, and sidewalk seating.',
    requirements: [
      'A front serving bar with miniature stools and menu board',
      'A compact kitchen wall with stove, shelves, and bowls',
      'An outdoor sign or canopy framing the entrance',
    ],
    constraints: [
      'Use warm accent lighting colours (yellow, amber, red) to feel inviting',
      'Include at least four tiny brick-built dishes or cups on the counter',
    ],
    bonusChallenge: 'Build a foldable sidewalk A-frame chalkboard sign outside.',
    storyPrompt: 'What is the secret midnight dish that only regulars know to order here?',
    checklist: [
      'Set the restaurant floor and sidewalk strip',
      'Build the kitchen prep counter and shelving',
      'Add the serving bar, stools, and tiny food props',
      'Crown the entrance with a bold restaurant sign',
    ],
  },
  {
    id: 'cur-everyday-3',
    title: 'Sunburst Adventure Playground',
    category: 'everyday',
    difficulty: 'beginner',
    timeTarget: '20m',
    preference: 'creative',
    story: 'Neighbourhood kids voted on the ultimate park play zone—complete with rocket slide and rope bridge.',
    objective: 'Design a colourful playground featuring three distinct play structures on a soft ground base.',
    requirements: [
      'A climbing tower with a sloped slide',
      'A balance bridge, seesaw, or swing frame',
      'A shady park bench and drinking fountain or tree nearby',
    ],
    constraints: [
      'Use bright primary brick colours balanced by warm tan or green ground',
      'Make sure every play structure is securely anchored',
    ],
    bonusChallenge: 'Add a miniature snack cart or roundabout spinner.',
    storyPrompt: 'Which play structure always has the longest line right after school?',
    checklist: [
      'Create the playground ground base and safety border',
      'Build the climbing tower and angled slide',
      'Add a seesaw, swing frame, or balance beam',
      'Finish with a tree and resting bench',
    ],
  },
  {
    id: 'cur-everyday-4',
    title: 'Maker’s Attic Creative Workspace',
    category: 'everyday',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'realistic',
    story: 'Beneath a slanted skylight window, an inventor’s attic brims with paint jars, blueprints, and brick bins.',
    objective: 'Build an inspiring creative studio workspace under an angled attic roof with skylight.',
    requirements: [
      'A slanted roof frame incorporating a clear or open skylight',
      'A wide workbench covered in miniature tools, lamps, and jars',
      'Wall-mounted shelving or pegboards filled with colourful supplies',
    ],
    constraints: [
      'Angle the ceiling beam cleanly above the desk without blocking view',
      'Include a comfy swivel or studio stool',
    ],
    bonusChallenge: 'Build a miniature model-in-progress sitting right on the workbench.',
    storyPrompt: 'What big invention or artwork is currently taking shape on that desk?',
    checklist: [
      'Frame the floor and back wall of the attic',
      'Build the workbench and miniature desk lamp',
      'Stock wall shelves with colourful brick jars',
      'Add the sloped roof beam and skylight opening',
    ],
  },
  {
    id: 'cur-everyday-5',
    title: 'Secret Desk Companion (Reimagined Object)',
    category: 'everyday',
    difficulty: 'intermediate',
    timeTarget: '30m',
    preference: 'creative',
    story: 'Look at an everyday object on your table—a mug, camera, sneaker, or toaster—and give it a secret life.',
    objective: 'Reimagine an ordinary household object at nearly life-size or chunky desktop scale with a hidden twist.',
    requirements: [
      'A recognizable outer silhouette of a real household object',
      'Clever surface detailing (buttons, laces, dials, or handle)',
      'A playful hidden twist—like tiny characters living inside or a secret drawer',
    ],
    constraints: [
      'Make it sturdy enough to pick up and show to someone across the room',
      'Match at least two signature colours of the object you chose',
    ],
    bonusChallenge: 'Make one part functional—such as a working pen holder or mini secret coin tray.',
    storyPrompt: 'If this household object came alive after midnight, what secret mission would it start?',
    checklist: [
      'Pick an everyday object nearby as your muse',
      'Block out its unmistakable outer shape',
      'Build signature buttons, handles, or textures',
      'Hide a playful secret compartment or mini scene inside',
    ],
  },
];

const CURATED_CATEGORY_BRICKS: Record<CategoryId, BrickCategory[]> = {
  fantasy: ['basic', 'plates', 'slopes', 'transparent'],
  space: ['slopes', 'plates', 'transparent', 'technic'],
  city: ['basic', 'plates', 'windows', 'slopes'],
  nature: ['basic', 'plates', 'slopes', 'special'],
  vehicles: ['wheels', 'basic', 'plates', 'technic'],
  everyday: ['basic', 'plates', 'slopes', 'special'],
};

function getCuratedBricks(seed: CuratedSeed): BrickCategory[] {
  const text = `${seed.title} ${seed.objective} ${seed.requirements.join(' ')}`.toLowerCase();
  const base = [...CURATED_CATEGORY_BRICKS[seed.category]];
  if ((text.includes('wheel') || text.includes('wagon') || text.includes('rover') || text.includes('bridge')) && !base.includes('wheels')) {
    base.push('wheels');
  }
  if ((text.includes('window') || text.includes('shop') || text.includes('cottage') || text.includes('pavilion')) && !base.includes('windows')) {
    base.push('windows');
  }
  if ((text.includes('glow') || text.includes('lantern') || text.includes('crystal') || text.includes('water') || text.includes('ice')) && !base.includes('transparent')) {
    base.push('transparent');
  }
  if ((text.includes('hinge') || text.includes('spin') || text.includes('gear') || text.includes('crane') || text.includes('axle')) && !base.includes('technic')) {
    base.push('technic');
  }
  return Array.from(new Set(base)).slice(0, 4);
}

export function getTimeMeta(timeTarget: TimeOption) {
  return TIME_OPTIONS.find((t) => t.id === timeTarget) || TIME_OPTIONS[2];
}

export function adaptQuestForExperience(
  seed: CuratedSeed,
  experienceMode: ExperienceMode
): Quest {
  const timeMeta = getTimeMeta(seed.timeTarget);
  const isFamily = experienceMode === 'family';
  const difficultyLabel: DifficultyLevel =
    experienceMode === 'kids' && seed.difficulty === 'advanced'
      ? 'intermediate'
      : seed.difficulty;

  const storyPrefix =
    experienceMode === 'kids'
      ? 'Ready for an adventure? '
      : '';

  const adaptedConstraints = [...seed.constraints];
  if (experienceMode === 'kids') {
    adaptedConstraints.push(
      'Swap in any brick colours or sizes you have—keep walls sturdy so nothing falls apart during play!'
    );
  } else if (experienceMode === 'teen') {
    adaptedConstraints.push(
      'Try hiding exposed studs or framing clean edges for a sharper finished look.'
    );
  } else if (experienceMode === 'adult') {
    adaptedConstraints.push(
      'Experiment with SNOT (studs-not-on-top) details, layered textures, or clean display framing.'
    );
  } else if (experienceMode === 'family') {
    adaptedConstraints.push(
      'Pick one shared bridge, road, or colour accent so everyone’s section connects together.'
    );
  }

  return {
    id: seed.id,
    title: seed.title,
    category: seed.category,
    difficulty: difficultyLabel,
    timeTarget: seed.timeTarget,
    timeLabel: timeMeta.label,
    timeMinutes: timeMeta.minutes,
    buildMode: isFamily ? 'family' : 'solo',
    preference: seed.preference,
    brickTypes: getCuratedBricks(seed),
    hasMixedBox: true,
    story: `${storyPrefix}${seed.story}`,
    objective: seed.objective,
    requirements: seed.requirements,
    constraints: adaptedConstraints,
    bonusChallenge: seed.bonusChallenge,
    storyPrompt: seed.storyPrompt,
    checklist: makeChecklist(seed.checklist, seed.id),
    status: 'draft',
    notes: '',
    elapsedSeconds: 0,
    timerRunning: false,
    createdAt: new Date().toISOString(),
    isFamilyCollaborative: isFamily,
    participants: isFamily ? makeParticipants(seed.category, 'family') : [],
    source: 'curated',
    isTodaysSample: seed.isTodaysSample,
  };
}

export function getCuratedCatalog(experienceMode: ExperienceMode): Quest[] {
  return CURATED_SEEDS.map((seed) => adaptQuestForExperience(seed, experienceMode));
}

// Deterministic Mission Engine — tailors unique briefs when AI is unavailable
interface ConceptBlueprint {
  titleBase: string;
  story: string;
  objective: string;
  coreElements: string[];
  storyPrompt: string;
}

const THEME_BLUEPRINTS: Record<CategoryId, ConceptBlueprint[]> = {
  fantasy: [
    {
      titleBase: 'Sky-Spire Wizard Observatory',
      story: 'Perched on a floating crag, a brass-and-stone telescope tracks drifting star-whales.',
      objective: 'Build a mystical wizard tower crowned with an angled stargazing dome.',
      coreElements: [
        'A winding stone base or rocky perch',
        'A tall study room with crooked windows or bookshelves',
        'A rooftop telescope or glowing crystal beacon',
      ],
      storyPrompt: 'What constellation only appears above this observatory once a century?',
    },
    {
      titleBase: 'Moonlit Griffin Gatehouse',
      story: 'Two winged statues guard the northern pass into an ancient valley of lanterns.',
      objective: 'Create a fortified fantasy archway flanked by twin guardian sculptures.',
      coreElements: [
        'A wide stone archway with heavy wooden or iron-look doors',
        'Two sculpted guardian creatures perched on pillars',
        'A narrow walkway across the top parapet',
      ],
      storyPrompt: 'What password or riddle opens the gate for midnight travellers?',
    },
    {
      titleBase: 'Sunken Shrine of the Sea Sprite',
      story: 'At low tide, glowing moss reveals an island temple built around a giant pearl.',
      objective: 'Construct a coastal shrine framed by broken pillars, waves, and hidden treasures.',
      coreElements: [
        'Stepped temple stairs rising from splashing blue water',
        'Carved archways draped in hanging vines',
        'A central glowing shrine pedestal',
      ],
      storyPrompt: 'Who left the tiny seashell offerings on the shrine steps?',
    },
  ],
  space: [
    {
      titleBase: 'Valkyrie Deep-Ice Lander',
      story: 'Designed to touch down on jagged glacier moons, its wide ski-legs absorb every impact.',
      objective: 'Build a rugged planetary lander with splayed landing struts and a science module.',
      coreElements: [
        'Four wide-stance landing legs or skids',
        'A compact crew cabin with forward viewports',
        'An articulated sample-gathering arm or drill mast',
      ],
      storyPrompt: 'What froze inside the first ice core the crew pulled up?',
    },
    {
      titleBase: 'Helios Solar Sail Cruiser',
      story: 'Catching beams of pure starlight, this silent vessel glides between outer asteroid stations.',
      objective: 'Design a sleek spacecraft anchored by dramatic wing-like solar sails.',
      coreElements: [
        'A slender central hull with a bridge pod',
        'Broad geometric sail fins arranged symmetrically',
        'Navigation beacons at the sail tips',
      ],
      storyPrompt: 'Where is the crew sailing next on their silent six-month voyage?',
    },
    {
      titleBase: 'Crater-Side Mining Outpost',
      story: 'Robots and engineers harvest luminous crystal ore along the rim of an airless canyon.',
      objective: 'Build a modular lunar outpost with a pressurized dome and tiny utility rover.',
      coreElements: [
        'A sealed habitat pod connected by an airlock tunnel',
        'A tall communications mast or crane boom',
        'A four-wheeled cargo rover parked outside',
      ],
      storyPrompt: 'Why do the outpost lights blink blue whenever a dust storm approaches?',
    },
  ],
  city: [
    {
      titleBase: 'Riverfront Tram & Bookshop Corner',
      story: 'A vintage streetcar rings its bell outside a two-storey corner bookshop by the canal.',
      objective: 'Create a charming city street corner pairing a narrow building with a sidewalk transit stop.',
      coreElements: [
        'A corner shopfront with awning and upper-floor windows',
        'A tiled sidewalk with a streetlamp and transit shelter',
        'A compact tram car or delivery bicycle parked along the curb',
      ],
      storyPrompt: 'Which rare handwritten map is tucked inside the bookshop’s upstairs window?',
    },
    {
      titleBase: 'Glasshouse Botanical Pavilion',
      story: 'In the heart of a dense metropolis, a bright conservatory shelters tropical palms year-round.',
      objective: 'Build an urban glass pavilion framing lush indoor greenery and a gravel walkway.',
      coreElements: [
        'An airy frame of columns supporting a high arched or pitched roof',
        'Tall indoor trees, fern clusters, and a central bench',
        'A welcoming stone entry arch',
      ],
      storyPrompt: 'Who visits the pavilion every morning before the city rush begins?',
    },
    {
      titleBase: 'Twin-Deck Clocktower Square',
      story: 'Every town celebration gathers beneath the tall brick chime tower overlooking a sunny market.',
      objective: 'Design a civic plaza anchored by a stepped clocktower and outdoor café tables.',
      coreElements: [
        'A vertical clocktower with four distinct levels',
        'A tiled public plaza with café umbrellas or planters',
        'A grand arched ground-floor walkway',
      ],
      storyPrompt: 'What song do the clocktower bells play at midday?',
    },
  ],
  nature: [
    {
      titleBase: 'Redwood Ranger Canopy Perch',
      story: 'High among giant evergreens, a wooden lookout watches over migrating hawks and black bears.',
      objective: 'Build a towering forest tree wrapped around a cosy wooden lookout platform.',
      coreElements: [
        'A textured trunk with sprawling roots and moss',
        'Layered green branches framing an upper platform',
        'A small woodland animal exploring the forest floor',
      ],
      storyPrompt: 'What migrating flock did the ranger spot passing over the ridge at dawn?',
    },
    {
      titleBase: 'Golden Savanna Watering Hole',
      story: 'Beneath a flat-topped acacia tree, zebras and elephants pause beside a shimmering pool.',
      objective: 'Create a warm savanna diorama featuring a sculpted animal, shady tree, and shallow water.',
      coreElements: [
        'Dry amber and tan earth bordering a cool blue pool',
        'A wide, flat-topped savanna tree for shade',
        'A brick-built giraffe, elephant, or lion cub',
      ],
      storyPrompt: 'Which animal always arrives first when the afternoon shadows lengthen?',
    },
    {
      titleBase: 'Glacier Cove Penguin Colony',
      story: 'Stepped ice shelves plunge into dark arctic water where tuxedoed swimmers leap ashore.',
      objective: 'Build an icy coastal shelf with crystal ridges and two playful brick-built penguins.',
      coreElements: [
        'Crisp white and translucent blue ice ledges',
        'Dark ocean waves lapping at the lower step',
        'Two expressive penguins—one sliding, one standing tall',
      ],
      storyPrompt: 'Which penguin always leads the first dive into the chilly cove?',
    },
  ],
  vehicles: [
    {
      titleBase: 'Dune-Runner Desert Rally Rig',
      story: 'Built for endless sand dunes, this high-clearance buggy carries spare tires and roof lights.',
      objective: 'Build a rugged desert rally vehicle with oversized stance and expedition gear.',
      coreElements: [
        'A lifted frame with wide fenders or open suspension look',
        'Protective roll cage bars and roof floodlights',
        'A rear deck carrying a spare wheel or fuel cans',
      ],
      storyPrompt: 'How many kilometres across the canyon remain before the midnight checkpoint?',
    },
    {
      titleBase: 'Harbour Tugboat & Beacon Buoy',
      story: 'Squat, mighty, and bright red, this tireless tug nudges giant cargo ships safely to dock.',
      objective: 'Create a stout harbour tugboat with a chunky hull, tall funnel, and floating channel buoy.',
      coreElements: [
        'A sturdy flat-bottomed hull with rubber-look bumper trim',
        'A raised wheelhouse cabin and striped smokestack',
        'A small bobbing marker buoy alongside',
      ],
      storyPrompt: 'Which massive vessel is the tugboat guiding through the fog tonight?',
    },
    {
      titleBase: 'Rail-Runner Articulated Shunter',
      story: 'Compact industrial power on rails—hauling glowing battery cars through an underground yard.',
      objective: 'Build a chunky futuristic or vintage locomotive pulling a matching flatcar.',
      coreElements: [
        'A heavy engine cab with prominent grille and headlamp',
        'A short stretch of brick-built rail sleepers',
        'A coupled cargo wagon carrying a bright load',
      ],
      storyPrompt: 'What high-priority cargo is locked onto the flatcar tonight?',
    },
  ],
  everyday: [
    {
      titleBase: 'Rainy Day Neighbourhood Bakery',
      story: 'Golden croissants and tiered celebration cakes line a bright glass window on a quiet street.',
      objective: 'Design a warm bakery storefront with display window, brick oven, and striped awning.',
      coreElements: [
        'A welcoming shopfront with clear display shelf',
        'A cosy rear oven counter and pastry trays',
        'A bold street awning and potted flowerbox',
      ],
      storyPrompt: 'Which colourful pastry sells out within ten minutes every morning?',
    },
    {
      titleBase: 'Backyard Treehouse Hideout',
      story: 'Every summer adventure starts up a rope ladder inside a crooked wooden clubhouse.',
      objective: 'Build a sturdy backyard tree supporting a multi-window treehouse and tiny pulley bucket.',
      coreElements: [
        'A strong trunk and forked branches holding the deck',
        'A playful crooked cabin with lookout window',
        'A rope ladder, trapdoor, or snack basket (optional string/chain)',
      ],
      storyPrompt: 'What club rule is painted on the tiny sign nailed beside the treehouse door?',
    },
    {
      titleBase: 'Retro Desktop Camera Sculpture',
      story: 'Turn loose bricks into a tactile, chunky vintage camera complete with lens dial and viewfinder.',
      objective: 'Reimagine a classic pocket camera in interlocking bricks with tactile buttons and strap loops.',
      coreElements: [
        'A clean rectangular camera body in two contrasting tones',
        'A stepped circular lens barrel protruding from the front',
        'Top shutter button, dials, and pop-up flash detail',
      ],
      storyPrompt: 'If this brick camera took one magical photograph, what memory would it capture?',
    },
  ],
};

const CONSTRAINT_BANK: Record<QuestPreference, string[]> = {
  creative: [
    'Include at least one unexpected colour accent that breaks the main palette.',
    'Hide a tiny secret compartment or surprise detail inside your build.',
    'Repurpose one piece in a clever, non-obvious way (e.g., a cup as a thruster, fence as a grille).',
  ],
  challenging: [
    'Use no more than three main brick colours across the exterior.',
    'Create a dramatic overhang or bridge section that stands unsupported in the middle.',
    'Keep the footprint tidy while packing at least four distinct micro-details inside.',
  ],
  imaginative: [
    'Give the main scene a clear story focal point where characters can interact.',
    'Include a glowing beacon, crystal, or magical landmark visible from afar.',
    'Build one tiny companion creature or vehicle that fits the world.',
  ],
  realistic: [
    'Keep proportions consistent across doors, windows, and rooflines.',
    'Frame edges cleanly using tiles, slopes, or stepped trim for a finished look.',
    'Anchor the build on a clean plinth or sidewalk edge for display.',
  ],
  technical: [
    'Reinforce structural joins by overlapping bricks across seams rather than stacking columns.',
    'Include a hinged hatch, rotating turret, or removable roof section (optional if hinge/turntable pieces are on hand).',
    'Balance overhanging elements carefully with rear counterweight bricks.',
  ],
  playful: [
    'Leave open access on at least one side for hands-on storytelling play.',
    'Add a humorous tiny detail—like a misplaced snack, tiny pet, or crooked sign.',
    'Build one element you can pick up and move independently.',
  ],
};

const BRICK_REQUIREMENT_MAP: Record<BrickCategory, string> = {
  basic: 'Use classic stacked bricks to create a strong, colourful main frame',
  plates: 'Layer flat plates or tiles to shape clean floors, paths, or roof trims',
  wheels: 'Put your wheel pieces to work on a rolling vehicle, cart, or spinning prop',
  windows: 'Frame open doorways, windows, or archways using your window and door pieces',
  slopes: 'Use sloped bricks for angled roofs, rocky edges, or smooth streamlined shapes',
  transparent: 'Add glowing highlights, lamps, or energy accents with your clear/transparent pieces',
  technic: 'Build a moving joint, axle, or sturdy braced frame with your Technic pieces',
  special: 'Feature one of your special pieces (plants, hinges, minifigures, or curved shapes) front and centre',
};

const PREFERENCE_ANGLE: Record<QuestPreference, string> = {
  creative: 'Add your own playful twist or unexpected mash-up.',
  challenging: 'Push your skills with tighter rules and clever brick tricks.',
  imaginative: 'Focus on rich storytelling details and a lively world.',
  realistic: 'Aim for believable proportions and tidy edges.',
  technical: 'Focus on strong joins, balance, and clever moving parts.',
  playful: 'Keep it bright, fun, and easy to play with when finished.',
};

export function generateDeterministicQuest(
  input: QuestGeneratorInput,
  experienceMode: ExperienceMode,
  avoidTitles: string[] = []
): Quest {
  const categoryIds: CategoryId[] = ['fantasy', 'space', 'city', 'nature', 'vehicles', 'everyday'];
  const resolvedCategory: CategoryId =
    input.theme === 'surprise'
      ? categoryIds[Math.floor(Math.random() * categoryIds.length)]
      : input.theme === 'custom'
      ? 'everyday'
      : input.theme;

  const blueprints = THEME_BLUEPRINTS[resolvedCategory];
  const lowerAvoid = new Set(avoidTitles.map((t) => t.toLowerCase()));
  const timeMeta = getTimeMeta(input.timeTarget);
  const hasCustom = input.theme === 'custom' && input.customIdea.trim().length > 0;
  const cleanCustom = input.customIdea.trim();

  // Scale prefix reflects time selection cleanly
  const scaleTag =
    input.timeTarget === '10m'
      ? 'Mini '
      : input.timeTarget === '60m' || input.timeTarget === 'longer'
      ? 'Grand '
      : '';

  const modeTag =
    input.buildMode === 'friend'
      ? 'Duo '
      : input.buildMode === 'family' || input.buildMode === 'group'
      ? 'Team '
      : '';

  const buildCandidateTitle = (bp: ConceptBlueprint) =>
    hasCustom
      ? `${scaleTag}${cleanCustom.replace(/[.!?]+$/, '').slice(0, 38)} Quest`
      : `${scaleTag}${modeTag}${bp.titleBase}`;

  const freshBlueprints = blueprints.filter(
    (bp) => !lowerAvoid.has(buildCandidateTitle(bp).toLowerCase()) && !lowerAvoid.has(bp.titleBase.toLowerCase())
  );
  const pool = freshBlueprints.length ? freshBlueprints : blueprints;
  const chosen = pool[Math.floor(Math.random() * pool.length)];

  const title = buildCandidateTitle(chosen);

  const timeGuidance =
    timeMeta.minutes <= 10
      ? 'Keep it palm-sized and quick so you can finish in about 10 minutes.'
      : timeMeta.minutes <= 20
      ? 'Keep the footprint compact and focus on bold, fun shapes.'
      : timeMeta.minutes <= 45
      ? 'Take your time adding neat details around the main model.'
      : 'Plan an expanded multi-part build with extra scenes or interiors.';

  const modeGuidance =
    input.buildMode === 'solo'
      ? ''
      : input.buildMode === 'friend'
      ? ' Built by two builders side by side, then joined into one scene.'
      : input.buildMode === 'family'
      ? ' Designed for the whole family to build together with shared roles.'
      : ' Split across a group so everyone adds a connected piece to one world.';

  const prefAngle = PREFERENCE_ANGLE[input.preference] || PREFERENCE_ANGLE.creative;

  const story = hasCustom
    ? `Your own idea leads the way: bring "${cleanCustom}" to life with the bricks on your table. ${prefAngle}`
    : `${chosen.story} ${prefAngle}`;

  const objective = hasCustom
    ? `Build an original creation inspired by "${cleanCustom}" for a ${input.difficulty} session (${timeMeta.label} suggested). ${timeGuidance}${modeGuidance}`
    : `${chosen.objective} ${timeGuidance}${modeGuidance}`;

  // Requirements respond directly to theme, time, difficulty, ALL selected brick types, and special pieces
  const reqs: string[] = hasCustom
    ? [
        `A clear hero build showing "${cleanCustom}"`,
        input.timeTarget === '10m'
          ? 'One standout detail that makes the idea easy to spot right away'
          : 'At least two smaller props, rooms, or side features around the main build',
      ]
    : timeMeta.minutes <= 10
    ? chosen.coreElements.slice(0, 2)
    : [...chosen.coreElements];

  // Include guidance for user-selected brick types (not just first match!)
  const brickTypeReqs = input.brickTypes
    .map((b) => BRICK_REQUIREMENT_MAP[b])
    .filter(Boolean);
  if (brickTypeReqs.length > 0) {
    // Pick up to 2 distinct selected brick requirements so multiple brick selections show up clearly
    reqs.push(brickTypeReqs[0]);
    if (brickTypeReqs.length > 1 && timeMeta.minutes >= 20) {
      reqs.push(brickTypeReqs[1]);
    }
  }

  if (input.difficulty === 'advanced') {
    reqs.push('Extra depth: add angled bricks, layered textures, or an interior you can peek inside');
  } else if (input.difficulty === 'intermediate' && reqs.length < 5) {
    reqs.push('One extra side detail or mini prop to bring the scene to life');
  } else if (input.difficulty === 'beginner' && reqs.length < 4) {
    reqs.push('A fun finishing touch—like a flag, animal, or bright colour accent');
  }

  if (timeMeta.minutes >= 60 && reqs.length < 5) {
    reqs.push('A connected second zone, path, or companion vehicle to expand the scene');
  }

  if (input.customPiecesNote.trim()) {
    reqs.unshift(`Star piece: build around "${input.customPiecesNote.trim()}" as a key part of your creation`);
  }

  // Constraints reflect preference, difficulty, brick source, and build mode
  const prefPool = CONSTRAINT_BANK[input.preference] || CONSTRAINT_BANK.creative;
  const constraints: string[] = [
    prefPool[0],
    input.difficulty === 'beginner'
      ? 'Keep brick stacks sturdy and well-connected so nothing wobbles during play.'
      : input.difficulty === 'advanced'
      ? prefPool[1]
      : prefPool[2],
    input.hasMixedBox
      ? 'Build freely from your mixed box—swap colours anytime you run low on one shade.'
      : `Stick mainly to the brick types you picked (${
          input.brickTypes.length
            ? input.brickTypes
                .map((id) => BRICK_CATEGORIES.find((c) => c.id === id)?.label || id)
                .join(', ')
            : 'basic bricks'
        }).`,
  ];

  if (input.buildMode !== 'solo') {
    constraints.push(
      input.buildMode === 'friend'
        ? 'Both builders work on half the scene, then connect your two halves cleanly in the middle.'
        : 'Give every builder a section and agree on one shared road, bridge, or colour tie-in.'
    );
  }

  const bonusChallenge =
    input.preference === 'technical'
      ? 'Can you add a part that opens, spins, or slides smoothly by hand?'
      : input.difficulty === 'advanced'
      ? 'Can you make one wall or roof lift off cleanly to show a detailed room inside?'
      : input.difficulty === 'intermediate'
      ? 'Can you build a tiny companion creature, sign, or stand beside your model?'
      : 'Invent a fun name and a one-sentence story for your creation when you finish!';

  const brickGatherLabel = input.hasMixedBox
    ? 'Tip out a handful of bricks from your mixed box'
    : `Set aside your ${
        input.brickTypes.length
          ? input.brickTypes
              .map((id) => BRICK_CATEGORIES.find((c) => c.id === id)?.label.toLowerCase() || id)
              .slice(0, 3)
              .join(', ')
          : 'chosen'
      } bricks`;

  const checklistSteps = [
    brickGatherLabel,
    ...(input.customPiecesNote.trim()
      ? [`Place "${input.customPiecesNote.trim()}" where it will shine`]
      : []),
    `Build the main shape (${timeMeta.minutes <= 20 ? 'keep it quick and bold' : 'make a strong base first'})`,
    `Add: ${reqs[0]}`,
    input.buildMode === 'solo'
      ? 'Check your building rules and add one favourite detail'
      : 'Join everyone’s sections together and test that they hold',
    'Step back, admire what you built, and save it with Reveal My Build',
  ];

  const isFamily = input.buildMode !== 'solo';
  const participants = makeParticipants(resolvedCategory, input.buildMode);

  const id = `gen-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const expPrefix =
    experienceMode === 'kids'
      ? 'Adventure time: '
      : '';

  return {
    id,
    title,
    category: resolvedCategory,
    difficulty: input.difficulty,
    timeTarget: input.timeTarget,
    timeLabel: timeMeta.label,
    timeMinutes: timeMeta.minutes,
    buildMode: input.buildMode,
    preference: input.preference,
    brickTypes: input.brickTypes,
    hasMixedBox: input.hasMixedBox,
    customPiecesNote: input.customPiecesNote.trim() || undefined,
    customIdea: hasCustom ? cleanCustom : undefined,
    story: `${expPrefix}${story}`,
    objective,
    requirements: reqs.slice(0, 5),
    constraints: constraints.slice(0, 4),
    bonusChallenge,
    storyPrompt: hasCustom
      ? `If your "${cleanCustom}" build came alive for an afternoon, what would happen first?`
      : chosen.storyPrompt,
    checklist: makeChecklist(checklistSteps, id),
    status: 'draft',
    notes: '',
    elapsedSeconds: 0,
    timerRunning: false,
    createdAt: new Date().toISOString(),
    isFamilyCollaborative: isFamily,
    participants,
    source: 'generated',
  };
}
