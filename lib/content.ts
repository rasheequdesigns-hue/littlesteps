/**
 * Central content model for Little Steps Pre-Primary School.
 *
 * All copy here is bilingual (English + Malayalam) and intentionally kept out
 * of the components so it can be swapped for a CMS / database source later.
 * Fields whose real values are not yet verified by the school office are
 * flagged with `isPlaceholder: true` and rendered with an "Editable" chip.
 */

export type Lang = "en" | "ml";

export type Localized = { en: string; ml: string };

export const localize = (value: Localized, lang: Lang): string => value[lang] ?? value.en;

/* ------------------------------------------------------------------ Programs */

export type ProgramBadge = "core" | "foundation" | "enrichment";

export interface Program {
  id: string;
  icon: string;
  accent: "forest" | "leaf" | "sun";
  badge: ProgramBadge;
  /** Tailwind col-span classes for the bento grid (mobile → desktop). */
  span: string;
  age: Localized;
  title: Localized;
  description: Localized;
  focus: Localized;
}

export const programs: Program[] = [
  {
    id: "playgroup",
    icon: "blocks",
    accent: "forest",
    badge: "core",
    span: "sm:col-span-2 lg:col-span-2",
    age: { en: "2.5 - 3 years", ml: "2.5 - 3 വയസ്സ്" },
    title: { en: "Playgroup", ml: "പ്ലേഗ്രൂപ്പ്" },
    description: {
      en: "A warm settling-in year. Free play, rhymes, gentle routines and lots of reassurance so that a child's very first school experience feels safe and happy.",
      ml: "സ്കൂളിലേക്കുള്ള സൗമ്യമായ പ്രവേശന വർഷം. സ്വതന്ത്ര കളി, നാടൻ പാട്ടുകൾ, സൗമ്യമായ ദിനചര്യ - കുട്ടിയുടെ ആദ്യ സ്കൂൾ അനുഭവം സുരക്ഷിതവും സന്തോഷകരവുമാക്കാൻ.",
    },
    focus: { en: "Settling in, free play, rhymes", ml: "പരിചയപ്പെടൽ, കളി, പാട്ടുകൾ" },
  },
  {
    id: "nursery",
    icon: "sprout",
    accent: "leaf",
    badge: "core",
    span: "sm:col-span-1 lg:col-span-1",
    age: { en: "3 - 4 years", ml: "3 - 4 വയസ്സ്" },
    title: { en: "Nursery", ml: "നഴ്സറി" },
    description: {
      en: "Colours, shapes, numbers and picture talk through games and group activities that build confidence and curiosity.",
      ml: "നിറങ്ങൾ, രൂപങ്ങൾ, അക്കങ്ങൾ, ചിത്രസംഭാഷണം - കളികളിലൂടെയും കൂട്ടുപ്രവർത്തനങ്ങളിലൂടെയും ആത്മവിശ്വാസവും ജിജ്ഞാസയും വളർത്തുന്നു.",
    },
    focus: { en: "Colours, shapes, group play", ml: "നിറം, രൂപം, കൂട്ടുകളി" },
  },
  {
    id: "lkg-ukg",
    icon: "book",
    accent: "forest",
    badge: "core",
    span: "sm:col-span-1 lg:col-span-1",
    age: { en: "4 - 6 years", ml: "4 - 6 വയസ്സ്" },
    title: { en: "LKG / UKG Readiness", ml: "LKG / UKG തയ്യാറെടുപ്പ്" },
    description: {
      en: "A structured pre-literacy and pre-numeracy bridge that quietly prepares children for Class 1 - without pressure or rote learning.",
      ml: "ഭാരമില്ലാതെയും കാണാപ്പാഠമില്ലാതെയും കുട്ടികളെ ഒന്നാം ക്ലാസിന് സൗമ്യമായി ഒരുക്കുന്ന, ക്രമീകൃതമായ പഠന സംവിധാനം.",
    },
    focus: { en: "Letters, numbers, school readiness", ml: "അക്ഷരം, അക്കം, സ്കൂൾ തയ്യാറെടുപ്പ്" },
  },
  {
    id: "values",
    icon: "heart",
    accent: "sun",
    badge: "foundation",
    span: "sm:col-span-1 lg:col-span-1",
    age: { en: "All age groups", ml: "എല്ലാ പ്രായക്കാർക്കും" },
    title: { en: "Values & Ethics", ml: "മൂല്യങ്ങളും ധാർമികതയും" },
    description: {
      en: "Simple daily lessons in honesty, kindness, respect for elders and gratitude - rooted in the values of our own community.",
      ml: "സത്യസന്ധത, ദയ, മുതിർന്നവരോട് ബഹുമാനം, നന്ദി - നമ്മുടെ സമൂഹത്തിന്റെ മൂല്യങ്ങളിൽ വേരൂന്നിയ ദൈനംദിന പാഠങ്ങൾ.",
    },
    focus: { en: "Moral & ethical foundation", ml: "സാന്മാർഗിക അടിത്തറ" },
  },
  {
    id: "sensory",
    icon: "senses",
    accent: "leaf",
    badge: "enrichment",
    span: "sm:col-span-1 lg:col-span-1",
    age: { en: "2.5 - 5 years", ml: "2.5 - 5 വയസ്സ്" },
    title: { en: "Sensory Play", ml: "സെൻസറി കളി" },
    description: {
      en: "Sand, water, clay and texture trays that sharpen fine-motor control and let children learn by touching and exploring.",
      ml: "മണൽ, വെള്ളം, കളിമണ്ണ് തുടങ്ങിയ ട്രേകൾ - സ്പർശത്തിലൂടെയും പരീക്ഷണത്തിലൂടെയും സൂക്ഷ്മ ചലന നൈപുണ്യം വളർത്തുന്നു.",
    },
    focus: { en: "Sensory discovery, fine motor", ml: "സ്പർശാനുഭവം, സൂക്ഷ്മ ചലനം" },
  },
  {
    id: "storytelling",
    icon: "story",
    accent: "forest",
    badge: "enrichment",
    span: "sm:col-span-2 lg:col-span-1",
    age: { en: "All age groups", ml: "എല്ലാ പ്രായക്കാർക്കും" },
    title: { en: "Storytelling & Language", ml: "കഥപറച്ചിലും ഭാഷയും" },
    description: {
      en: "Malayalam and English stories, rhymes and puppet talk that grow vocabulary, listening skills and a lifelong love of books.",
      ml: "മലയാളത്തിലും ഇംഗ്ലീഷിലുമുള്ള കഥകൾ, പാട്ടുകൾ, പാവപ്രദർശനം - വാക്കുകളും ശ്രവണ നൈപുണ്യവും പുസ്തകപ്രേമവും വളർത്തുന്നു.",
    },
    focus: { en: "Vocabulary, listening, bilingual", ml: "വാക്കുശേഖരം, ശ്രവണം, ഇരുഭാഷ" },
  },
  {
    id: "art-motor",
    icon: "palette",
    accent: "sun",
    badge: "enrichment",
    span: "sm:col-span-1 lg:col-span-1",
    age: { en: "All age groups", ml: "എല്ലാ പ്രായക്കാർക്കും" },
    title: { en: "Art & Motor Skills", ml: "കലയും ചലന നൈപുണ്യവും" },
    description: {
      en: "Drawing, colouring, paper craft and action songs that build hand-eye coordination, patience and joyful self-expression.",
      ml: "വര, നിറം, കടലാസ് കരവിരുത്, ആക്ഷൻ പാട്ടുകൾ - കൈ-കണ്ണ് സമന്വയവും ക്ഷമയും സർഗ്ഗാത്മകതയും വളർത്തുന്നു.",
    },
    focus: { en: "Creativity, hand-eye coordination", ml: "സർഗ്ഗാത്മകത, കൈ-കണ്ണ് സമന്വയം" },
  },
];

/* ------------------------------------------------------------- Daily routine */

export interface RoutineStep {
  id: string;
  icon: string;
  time: Localized;
  title: Localized;
  description: Localized;
}

export const routine: RoutineStep[] = [
  {
    id: "arrival",
    icon: "sun",
    time: { en: "8:45 AM", ml: "രാവിലെ 8:45" },
    title: { en: "Arrival & free play", ml: "എത്തിച്ചേരലും സ്വതന്ത്ര കളിയും" },
    description: {
      en: "Children are welcomed by name, settle in with a quiet activity and say goodbye to parents calmly.",
      ml: "കുട്ടികളെ പേര് വിളിച്ച് സ്വീകരിക്കുന്നു, ശാന്തമായ ഒരു പ്രവർത്തനത്തോടെ അവർ ക്ലാസിലേക്ക് ചേരുന്നു.",
    },
  },
  {
    id: "circle",
    icon: "story",
    time: { en: "9:15 AM", ml: "രാവിലെ 9:15" },
    title: { en: "Circle time & morning prayer", ml: "സർക്കിൾ ടൈമും പ്രഭാത പ്രാർത്ഥനയും" },
    description: {
      en: "The whole class gathers to greet each other, sing together and share how they are feeling today.",
      ml: "ക്ലാസ് മുഴുവൻ ഒത്തുചേർന്ന് പരസ്പരം അഭിവാദ്യം ചെയ്യുന്നു, ഒന്നിച്ച് പാടുന്നു.",
    },
  },
  {
    id: "learning",
    icon: "book",
    time: { en: "9:45 AM", ml: "രാവിലെ 9:45" },
    title: { en: "Learning activity", ml: "പഠന പ്രവർത്തനം" },
    description: {
      en: "Hands-on activity for the day - letters, numbers, colours, shapes or theme-based discovery.",
      ml: "അന്നത്തെ പ്രവർത്തനം - അക്ഷരം, അക്കം, നിറം, രൂപം അല്ലെങ്കിൽ പ്രമേയാധിഷ്ഠിത കണ്ടെത്തൽ.",
    },
  },
  {
    id: "snack",
    icon: "apple",
    time: { en: "10:30 AM", ml: "രാവിലെ 10:30" },
    title: { en: "Snack & hygiene break", ml: "സ്നാക്കും ശുചിത്വ ഇടവേളയും" },
    description: {
      en: "A supervised snack time with hand-washing before and after. Teachers encourage healthy, home-packed food.",
      ml: "മുൻപും പിൻപും കൈ കഴുകിയ ശേഷം മേൽനോട്ടത്തിൽ സ്നാക്ക്. വീട്ടിൽ നിന്നുള്ള ആരോഗ്യകരമായ ഭക്ഷണം പ്രോത്സാഹിപ്പിക്കുന്നു.",
    },
  },
  {
    id: "outdoor",
    icon: "ball",
    time: { en: "11:00 AM", ml: "രാവിലെ 11:00" },
    title: { en: "Outdoor play", ml: "പുറം കളി" },
    description: {
      en: "Fresh air, running, balancing games and free play on the child-safe outdoor area under supervision.",
      ml: "മേൽനോട്ടത്തിൽ ശുദ്ധവായുവിൽ ഓട്ടവും സന്തുലന കളികളും സ്വതന്ത്ര കളിയും.",
    },
  },
  {
    id: "story",
    icon: "story",
    time: { en: "11:45 AM", ml: "രാവിലെ 11:45" },
    title: { en: "Story & rhyme time", ml: "കഥയും പാട്ടും" },
    description: {
      en: "A gentle wind-down with a picture story, rhymes and action songs that end the day on a happy note.",
      ml: "ചിത്രകഥയും പാട്ടുകളും - ദിവസം സന്തോഷത്തോടെ അവസാനിപ്പിക്കുന്നു.",
    },
  },
  {
    id: "dismissal",
    icon: "shield",
    time: { en: "12:15 PM", ml: "ഉച്ചയ്ക്ക് 12:15" },
    title: { en: "Dismissal & handover", ml: "വിടവും കൈമാറ്റവും" },
    description: {
      en: "Children are handed over only to registered guardians after ID verification. Every child is logged out safely.",
      ml: "രജിസ്റ്റർ ചെയ്ത രക്ഷിതാക്കൾക്ക് മാത്രം, ഐഡി പരിശോധിച്ച ശേഷം കുട്ടികളെ കൈമാറുന്നു.",
    },
  },
];

/* -------------------------------------------------------------- Safety points */

export interface SafetyPoint {
  id: string;
  icon: string;
  title: Localized;
  description: Localized;
}

export const safetyPoints: SafetyPoint[] = [
  {
    id: "cctv",
    icon: "camera",
    title: { en: "CCTV monitored campus", ml: "CCTV നിരീക്ഷണം" },
    description: {
      en: "Classrooms, corridors and play areas are covered by cameras for transparency and safety.",
      ml: "ക്ലാസ്മുറികളും ഇടനാഴികളും കളിസ്ഥലവും ക്യാമറകളുടെ നിരീക്ഷണത്തിലാണ്.",
    },
  },
  {
    id: "furniture",
    icon: "shield",
    title: { en: "Child-safe furniture", ml: "സുരക്ഷിത ഫർണിച്ചർ" },
    description: {
      en: "Rounded edges, non-toxic paints and age-appropriate furniture sized for tiny hands.",
      ml: "വളഞ്ഞ അരികുകൾ, വിഷരഹിത പെയിന്റ്, കുട്ടികൾക്ക് അനുയോജ്യമായ ഫർണിച്ചർ.",
    },
  },
  {
    id: "ratio",
    icon: "users",
    title: { en: "Close adult supervision", ml: "അടുത്ത മേൽനോട്ടം" },
    description: {
      en: "A caring adult for roughly every ten children, with trained female staff in every classroom.",
      ml: "ഏകദേശം പത്ത് കുട്ടികൾക്ക് ഒരു പരിചരണക്കാരി; പരിശീലനം ലഭിച്ച വനിതാ ജീവനക്കാർ.",
    },
  },
  {
    id: "hygiene",
    icon: "hands",
    title: { en: "Hygiene routine", ml: "ശുചിത്വ ചര്യ" },
    description: {
      en: "Hand-washing before and after every snack, sanitised toys and cleaned washrooms through the day.",
      ml: "ഓരോ സ്നാക്കിനും മുൻപും പിൻപും കൈ കഴുകൽ, കളിപ്പാട്ടങ്ങൾ അണുവിമുക്തമാക്കൽ.",
    },
  },
  {
    id: "water",
    icon: "drop",
    title: { en: "Safe drinking water", ml: "സുരക്ഷിത കുടിവെള്ളം" },
    description: {
      en: "Purified drinking water available at all times, with individually labelled bottles encouraged.",
      ml: "എപ്പോഴും ശുദ്ധീകരിച്ച കുടിവെള്ളം; കുട്ടികളുടെ പേരെഴുതിയ കുപ്പികൾ പ്രോത്സാഹിപ്പിക്കുന്നു.",
    },
  },
  {
    id: "pickup",
    icon: "key",
    title: { en: "Verified pick-up", ml: "പരിശോധിച്ച കൈമാറ്റം" },
    description: {
      en: "Only parent-authorised guardians with valid ID may collect a child. No child leaves alone.",
      ml: "രക്ഷിതാവ് അനുമതി നൽകിയ വ്യക്തികൾക്ക് മാത്രം, ഐഡി പരിശോധിച്ച് കുട്ടിയെ കൈമാറുന്നു.",
    },
  },
  {
    id: "firstaid",
    icon: "medkit",
    title: { en: "First-aid ready", ml: "പ്രഥമശുശ്രൂഷ സജ്ജം" },
    description: {
      en: "First-aid trained staff on campus and a tie-up with the nearest clinic for anything urgent.",
      ml: "പ്രഥമശുശ്രൂഷയിൽ പരിശീലനം ലഭിച്ച ജീവനക്കാരും അടുത്തുള്ള ക്ലിനിക്കുമായി ബന്ധവും.",
    },
  },
  {
    id: "ventilation",
    icon: "sun",
    title: { en: "Clean & ventilated rooms", ml: "വൃത്തിയും വായുസഞ്ചാരവും" },
    description: {
      en: "Bright, cross-ventilated classrooms with safe, age-appropriate play equipment checked regularly.",
      ml: "തെളിച്ചവും വായുസഞ്ചാരവുമുള്ള ക്ലാസ്മുറികൾ; കളിപ്പാട്ടങ്ങൾ കൃത്യമായി പരിശോധിക്കുന്നു.",
    },
  },
];

/* ------------------------------------------------------------- Announcements */

export type NoticeCategory = "admission" | "event" | "general" | "academic";

export interface Notice {
  id: string;
  category: NoticeCategory;
  icon: string;
  pinned: boolean;
  isPlaceholder: boolean;
  date: Localized;
  title: Localized;
  body: Localized;
  meta?: Localized;
}

export const notices: Notice[] = [
  {
    id: "admissions-open",
    category: "admission",
    icon: "megaphone",
    pinned: true,
    isPlaceholder: true,
    date: { en: "Updated 01 Dec", ml: "ഡിസംബർ 01-ന് പുതുക്കി" },
    title: { en: "Admissions open for the 2026-27 academic year", ml: "2026-27 അധ്യയന വർഷത്തെ പ്രവേശനം ആരംഭിച്ചു" },
    body: {
      en: "Applications are open for Playgroup, Nursery, LKG and UKG. Limited seats in each class - apply early to avoid disappointment.",
      ml: "പ്ലേഗ്രൂപ്പ്, നഴ്സറി, LKG, UKG ക്ലാസുകളിലേക്ക് അപേക്ഷ ആരംഭിച്ചു. ഓരോ ക്ലാസിലും സീറ്റുകൾ പരിമിതം - നേരത്തെ അപേക്ഷിക്കുക.",
    },
    meta: { en: "Last date: 31 March (placeholder)", ml: "അവസാന തീയതി: മാർച്ച് 31 (താൽക്കാലികം)" },
  },
  {
    id: "orientation",
    category: "event",
    icon: "users",
    pinned: true,
    isPlaceholder: true,
    date: { en: "To be confirmed", ml: "സ്ഥിരീകരിക്കാനുള്ളത്" },
    title: { en: "Parent orientation for new admissions", ml: "പുതിയ പ്രവേശനത്തിനുള്ള രക്ഷിതാവ് ഓറിയന്റേഷൻ" },
    body: {
      en: "Meet the teachers, walk through the daily routine and understand how we keep your child safe. Both parents are welcome.",
      ml: "അധ്യാപകരെ കാണുക, ദിനചര്യ മനസ്സിലാക്കുക, കുട്ടിയുടെ സുരക്ഷ എങ്ങനെ ഉറപ്പാക്കുന്നു എന്നറിയുക.",
    },
    meta: { en: "Time & venue: editable placeholder", ml: "സമയവും സ്ഥലവും: താൽക്കാലികം" },
  },
  {
    id: "annual-day",
    category: "event",
    icon: "star",
    pinned: false,
    isPlaceholder: true,
    date: { en: "Date: placeholder", ml: "തീയതി: താൽക്കാലികം" },
    title: { en: "Little Steps Day - annual celebration", ml: "ലിറ്റിൽ സ്റ്റെപ്സ് ഡേ - വാർഷിക ആഘോഷം" },
    body: {
      en: "An evening of songs, rhymes and tiny performances by every class. Families are warmly invited to join the celebrations.",
      ml: "ഓരോ ക്ലാസിലെയും കുട്ടികളുടെ പാട്ടും നൃത്തവും നിറഞ്ഞ സായാഹ്നം. കുടുംബങ്ങളെ സ്വാഗതം ചെയ്യുന്നു.",
    },
  },
  {
    id: "sports",
    category: "event",
    icon: "ball",
    pinned: false,
    isPlaceholder: true,
    date: { en: "Date: placeholder", ml: "തീയതി: താൽക്കാലികം" },
    title: { en: "Annual sports meet for tiny athletes", ml: "കൊച്ചു കായികതാരങ്ങളുടെ വാർഷിക കായികമേള" },
    body: {
      en: "Fun races, balancing games and team activities designed for our youngest learners. Every child receives a participation ribbon.",
      ml: "രസകരമായ ഓട്ടമത്സരങ്ങളും സന്തുലന കളികളും. ഓരോ കുട്ടിക്കും പങ്കാളിത്ത റിബൺ നൽകുന്നു.",
    },
  },
  {
    id: "fee",
    category: "general",
    icon: "receipt",
    pinned: false,
    isPlaceholder: true,
    date: { en: "Ongoing", ml: "തുടരുന്നു" },
    title: { en: "Fee structure for 2026-27 released", ml: "2026-27 വർഷത്തെ ഫീസ് വിവരം പ്രസിദ്ധീകരിച്ചു" },
    body: {
      en: "A simple, transparent fee card with no hidden charges. Concessions are available for families who need support - please speak to the office.",
      ml: "മറഞ്ഞ ചെലവുകളില്ലാത്ത, ലളിതവും സുതാര്യവുമായ ഫീസ് വിവരം. സഹായം ആവശ്യമുള്ള കുടുംബങ്ങൾക്ക് ഇളവുകൾ ലഭ്യം.",
    },
    meta: { en: "Amounts: editable placeholder", ml: "തുക: താൽക്കാലികം" },
  },
  {
    id: "health",
    category: "general",
    icon: "medkit",
    pinned: false,
    isPlaceholder: false,
    date: { en: "Routine", ml: "നിത്യം" },
    title: { en: "Daily health check at the gate", ml: "ഗേറ്റിൽ ദൈനംദിന ആരോഗ്യ പരിശോധന" },
    body: {
      en: "Please keep your child at home if they have fever, cough or cold. Our teachers check every child at arrival for everyone's wellbeing.",
      ml: "പനി, ചുമയോ ജലദോഷമോ ഉണ്ടെങ്കിൽ കുട്ടിയെ വീട്ടിൽ നിർത്തുക. എല്ലാവരുടെയും ക്ഷേമത്തിനായി അധ്യാപകർ എല്ലാ കുട്ടികളെയും പരിശോധിക്കുന്നു.",
    },
  },
];

/* ------------------------------------------------------------------- Gallery */

export type GalleryCategory = "classrooms" | "play" | "activities" | "events";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  src: string;
  alt: Localized;
  caption: Localized;
}

const galleryImage = (prompt: string, size = "landscape_4_3") =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt
  )}&image_size=${size}`;

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    category: "classrooms",
    src: galleryImage(
      "Bright cheerful pre-primary classroom with small wooden tables, colourful alphabet wall art and warm natural light, no text"
    ),
    alt: { en: "A bright, colourful pre-primary classroom", ml: "തെളിച്ചമുള്ള നിറങ്ങൾ നിറഞ്ഞ പ്രീ-പ്രൈമറി ക്ലാസ്മുറി" },
    caption: { en: "Our main classroom", ml: "ഞങ്ങളുടെ പ്രധാന ക്ലാസ്മുറി" },
  },
  {
    id: "g2",
    category: "play",
    src: galleryImage(
      "Toddlers playing happily on a soft safe indoor play area with colourful foam blocks, warm daylight, candid documentary photo"
    ),
    alt: { en: "Children playing with soft foam blocks", ml: "മൃദുവായ ബ്ലോക്കുകളിൽ കളിക്കുന്ന കുട്ടികൾ" },
    caption: { en: "Indoor play corner", ml: "ഉൾവന കളിമൂല" },
  },
  {
    id: "g3",
    category: "activities",
    src: galleryImage(
      "Young children finger painting with bright colours at a low table in a sunny nursery, happy focused faces, candid photo"
    ),
    alt: { en: "Children doing finger painting", ml: "ഫിംഗർ പെയിന്റിംഗ് ചെയ്യുന്ന കുട്ടികൾ" },
    caption: { en: "Art & colour day", ml: "കലാ-നിറ ദിനം" },
  },
  {
    id: "g4",
    category: "events",
    src: galleryImage(
      "Happy pre-school annual day celebration on a small decorated stage with balloons and bunting, children in colourful clothes"
    ),
    alt: { en: "Annual day celebration on stage", ml: "വാർഷിക ദിനാഘോഷം വേദിയിൽ" },
    caption: { en: "Little Steps Day", ml: "ലിറ്റിൽ സ്റ്റെപ്സ് ഡേ" },
  },
  {
    id: "g5",
    category: "classrooms",
    src: galleryImage(
      "Cozy reading corner in a nursery classroom with floor cushions, picture books and a small play tent, soft light"
    ),
    alt: { en: "A cosy reading corner with cushions and books", ml: "തലയിണകളും പുസ്തകങ്ങളുമുള്ള വായനാ മൂല" },
    caption: { en: "Reading corner", ml: "വായനാ മൂല" },
  },
  {
    id: "g6",
    category: "activities",
    src: galleryImage(
      "Children doing clay and sand sensory play with trays on a table in a bright classroom, hands in focus, candid photo"
    ),
    alt: { en: "Children exploring clay and sand trays", ml: "കളിമണ്ണും മണലും പരീക്ഷിക്കുന്ന കുട്ടികൾ" },
    caption: { en: "Sensory play session", ml: "സെൻസറി കളി സെഷൻ" },
  },
  {
    id: "g7",
    category: "play",
    src: galleryImage(
      "Preschool outdoor playground with a safe slide and swing on green rubber matting under shady trees, sunny day"
    ),
    alt: { en: "Safe outdoor playground with slide and swing", ml: "സുരക്ഷിതമായ പുറം കളിസ്ഥലം" },
    caption: { en: "Outdoor play area", ml: "പുറം കളിസ്ഥലം" },
  },
  {
    id: "g8",
    category: "events",
    src: galleryImage(
      "Children in traditional Kerala dress celebrating Onam at a small school with a flower carpet pookalam on the ground, festive"
    ),
    alt: { en: "Onam celebration with a flower carpet", ml: "പൂക്കളവുമായി ഓണാഘോഷം" },
    caption: { en: "Festival celebrations", ml: "ഉത്സവാഘോഷങ്ങൾ" },
  },
  {
    id: "g9",
    category: "activities",
    src: galleryImage(
      "Teacher reading a big picture storybook to attentive toddlers sitting in a circle on a colourful rug, warm classroom"
    ),
    alt: { en: "Teacher reading a story to children in a circle", ml: "വട്ടത്തിൽ ഇരുന്ന് കഥ കേൾക്കുന്ന കുട്ടികൾ" },
    caption: { en: "Story circle", ml: "കഥാവലയം" },
  },
];

/* --------------------------------------------------------- Trust / hero chips */

export const heroStats: { id: string; value: string; labelKey: string }[] = [
  { id: "ages", value: "4", labelKey: "hero.stat1" },
  { id: "ratio", value: "1:10", labelKey: "hero.stat2" },
  { id: "days", value: "5", labelKey: "hero.stat3" },
];

/* ------------------------------------------------------------- Activities */

export interface ActivityItem {
  id: string;
  icon: string;
  title: Localized;
  description: Localized;
}

export const activities: ActivityItem[] = [
  {
    id: "art",
    icon: "palette",
    title: { en: "Art & Craft", ml: "കലയും കരവിരുതും" },
    description: {
      en: "Drawing, colouring, clay and paper craft that build fine-motor control, patience and joyful self-expression.",
      ml: "വര, നിറം, കളിമണ്ണ്, കടലാസ് കരവിരുത് - സൂക്ഷ്മ ചലനവും ക്ഷമയും സർഗ്ഗാത്മകതയും വളർത്തുന്നു.",
    },
  },
  {
    id: "music",
    icon: "star",
    title: { en: "Music & Rhymes", ml: "സംഗീതവും പാട്ടുകളും" },
    description: {
      en: "Action songs, rhythm clapping and simple instruments that grow listening skills, memory and confidence.",
      ml: "ആക്ഷൻ പാട്ടുകളും താളവും ലളിത വാദ്യങ്ങളും - ശ്രവണ നൈപുണ്യവും ഓർമ്മശക്തിയും വളർത്തുന്നു.",
    },
  },
  {
    id: "festivals",
    icon: "sun",
    title: { en: "Festivals & Culture", ml: "ഉത്സവങ്ങളും സംസ്കാരവും" },
    description: {
      en: "Onam, Eid, Christmas and Independence Day celebrations that root children in their own culture with joy.",
      ml: "ഓണം, ഈദ്, ക്രിസ്മസ്, സ്വാതന്ത്ര്യദിനം - സന്തോഷത്തോടെ സ്വന്തം സംസ്കാരത്തിൽ വേരൂന്നൽ.",
    },
  },
  {
    id: "sports",
    icon: "ball",
    title: { en: "Sports & Movement", ml: "കായികവും ചലനവും" },
    description: {
      en: "Races, balancing games, hopping and team play that develop gross-motor strength and healthy habits.",
      ml: "ഓട്ടം, സന്തുലന കളികൾ, ചാട്ടം, കൂട്ടുകളി - ശാരീരിക ശക്തിയും ആരോഗ്യശീലങ്ങളും വളർത്തുന്നു.",
    },
  },
  {
    id: "puppetry",
    icon: "story",
    title: { en: "Storytelling & Puppetry", ml: "കഥയും പാവകളിയും" },
    description: {
      en: "Picture stories, puppet shows and role play that spark imagination and a lifelong love of language.",
      ml: "ചിത്രകഥകൾ, പാവപ്രദർശനം, വേഷവിധാനം - ഭാവനയും ഭാഷാപ്രേമവും ഉണർത്തുന്നു.",
    },
  },
  {
    id: "nature",
    icon: "sprout",
    title: { en: "Nature & Gardening", ml: "പ്രകൃതിയും പൂന്തോട്ടവും" },
    description: {
      en: "Tending a tiny school garden, watering plants and observing seeds - gentle first lessons in caring for the world.",
      ml: "ചെറിയ സ്കൂൾ പൂന്തോട്ടം പരിപാലിക്കൽ, തൈ നനയ്ക്കൽ, വിത്ത് നിരീക്ഷണം - ലോകത്തെ പരിപാലിക്കാനുള്ള ആദ്യ പാഠങ്ങൾ.",
    },
  },
];
