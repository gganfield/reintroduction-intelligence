import type { ProgramPhase, ProtocolWeek } from "./types";

export const STORAGE_KEY = "reintro-intelligence-v1";
export const PROTOCOL_PROGRESS_KEY = "reintro-protocol-progress-v1";

export const CATEGORIES = [
  "Eggs","Oils/Fats","Dairy","Meat/Fish","Sweeteners","Vinegars/Acids",
  "Leafy Greens","Alliums","Root Vegetables","Cruciferous","Legumes",
  "Nuts/Nut Butters","Gluten-Free Grains","Gluten","Fruit","Chocolate",
  "Protein Powder","Supplements","Mixed Meal",
];

export const FAT_LEVELS = ["Low","Medium","High"];
export const SLEEP_LEVELS = ["Poor","Fair","Good","Great"];
export const STRESS_LEVELS = ["Low","Moderate","High","Extreme"];
export const HRV_LEVELS = ["Below baseline","At baseline","Above baseline"];
export const GI_LEVELS = ["None","Rumble","Loose","Urgent","Waterfall"];
export const STOOL_LEVELS = ["Normal","Soft","Loose","Watery"];
export const ENERGY_LEVELS = ["Crashed","Low","Stable","Good","Dialed"];
export const CLARITY_LEVELS = ["Foggy","Dull","Normal","Sharp","Dialed"];
export const BLOAT_LEVELS = ["None","Mild","Moderate","Severe"];
export const VERDICTS = ["✅ Cleared","⚠️ Retest","❌ Flagged","⚠️ Context-Dependent"];

export const GI_COLORS: Record<string, string> = {
  None:"#4ade80", Rumble:"#fbbf24", Loose:"#fb923c", Urgent:"#f87171", Waterfall:"#ef4444",
};
export const ENERGY_COLORS: Record<string, string> = {
  Crashed:"#f87171", Low:"#fb923c", Stable:"#fbbf24", Good:"#86efac", Dialed:"#4ade80",
};
export const VERDICT_COLORS: Record<string, string> = {
  "✅ Cleared":"#4ade80", "⚠️ Retest":"#fbbf24", "❌ Flagged":"#f87171", "⚠️ Context-Dependent":"#f59e0b",
};

export const REACTIVE_GI = new Set(["Loose","Urgent","Waterfall"]);
export const BAD_STOOL = new Set(["Loose","Watery"]);
export const LOW_ENERGY = new Set(["Crashed","Low"]);
export const HIGH_BLOAT = new Set(["Moderate","Severe"]);
export const GOOD_ENERGY = new Set(["Good","Dialed"]);
export const HIGH_CLARITY = new Set(["Sharp","Dialed"]);

export const PROGRAM_PHASES: ProgramPhase[] = [
  {
    id: "75-hard-final", title: "75 Hard Final", days: "Days 53-75", color: "#c8102e",
    body: "Maximum leanness, stable digestion, no burnout. Hold meat, salt, butter, training, sleep, and the cooked/cooled/reheated prep rule.",
    sections: [
      { title: "Mission", body: "Maximum leanness. Stable digestion. No burnout. You are not losing more fat; you are losing water. Cortisol is the enemy." },
      { title: "Calories & Macros", items: ["2,600-2,800 kcal/day","Protein 260-280g","Fat 130-160g","Deficit around 400-600 kcal after training output"] },
      { title: "Food", items: ["Meat + salt + butter only","Daily: 85/15 turkey, bone-in chicken, beef chuck","Several weekly: 80/20 beef cooked/cooled/reheated, pork shoulder","Butter for flavor/cooking, not calorie chasing"] },
      { title: "Prep Rule", body: "Cook, cool completely, portion, and reheat before eating. Fresh hot rendered fat is the variable to control." },
      { title: "Training", items: ["Daily ruck","Strength 3x/week alternating Full Body / PPL","Mobility/stabilizer 2x/week","No intensity changes this phase"] },
      { title: "Sleep & Electrolytes", items: ["9pm lights out target","Caffeine cutoff by 1pm absolute maximum","Magnesium nightly","Sodium 6-10g/day and water 1-1.5 gallons/day"] },
    ],
  },
  {
    id: "phase-1-reintro", title: "Phase 1 - Reintro", days: "Days 76+", color: "#d97706",
    body: "Clean data only. One food variable at a time, with biometrics and symptoms tracked so stress does not get mistaken for sensitivity.",
    sections: [
      { title: "Mission", body: "75 Hard rules stay intact. The only changing variable is food. Stack variables and the data gets muddy." },
      { title: "Training", items: ["Daily ruck unchanged","Strength 3x/week","Mobility 2x/week","No rest days added yet"] },
      { title: "Calories & Macros", items: ["Shift toward 2,800-3,000 kcal","Protein 250-270g","Fat and carbs adjust naturally as foods come in","Goal is holding leanness, not a deeper cut"] },
      { title: "Rules", items: ["Minimum 2-3 days per item","5-7 days for higher-risk categories","GI reaction means flag, return to baseline, wait 3 days","Never introduce two new items simultaneously"] },
      { title: "Sequence", items: ["Eggs + oils","Acids + sweeteners","Leafy greens","Alliums","Root vegetables","Whey isolate","Sweeteners + chocolate + fruit","Cruciferous","Legumes","Nuts","Gluten-free grains","Gluten","Dairy"] },
      { title: "Biometric Framework", items: ["Yellow flag: HRV >15% below baseline or RHR 5+ bpm above baseline","Green light: HRV and RHR inside range","GI during high stress means retest later before permanent flagging"] },
      { title: "No-Gallbladder Flags", body: "Cruciferous and legumes carry the highest fat absorption interference risk. High fat urgency and fresh/hot fat delivery are context signals." },
    ],
  },
  {
    id: "phase-2-zone-ish", title: "Phase 2 - Zone-ish", days: "Post Phase 1", color: "#16a34a",
    body: "Build the sustainable performance diet from foods that cleared: protein anchor, carb source, fat source, less training volume.",
    sections: [
      { title: "Mission", body: "You know your tolerances. Now build a diet that performs without obsessive tracking." },
      { title: "Training", items: ["One rest day per week added","Daily ruck cut to 15-25 minutes","Strength 3x/week maintained","Mobility 2x/week maintained"] },
      { title: "Zone-Inspired Structure", items: ["Each meal: protein anchor + carb source + fat source","Protein from meat, eggs, isolate, later concentrate","Carbs from cleared grains, legumes, fruit, roots","Fat from avocado, olive oil, nuts, and meat"] },
      { title: "Carb Sources", items: ["Oats","Rice","Quinoa and farro","Sweet potato","Sourdough","Triscuits","Beans and lentils","Fruit"] },
      { title: "Sweetener Hierarchy", items: ["Honey and maple syrup","Monk fruit","Stevia drops","Allulose","Truvia only with quantity/fat pairing awareness","Coconut sugar via Hu chocolate"] },
      { title: "Physique Goal", body: "Hold the leanness from 75 Hard. Early carb fluctuations are glycogen and water, not fat." },
    ],
  },
  {
    id: "maintenance", title: "Maintenance", days: "Ongoing", color: "#6366f1",
    body: "The system runs in the background. Eat the established list, keep protein anchored, and revisit only when drift or symptoms return.",
    sections: [
      { title: "Mission", body: "You found your diet. This runs in the background while life and business move to the foreground." },
      { title: "Training", items: ["2x full-body strength per week","1x mobility per week","Daily ruck 20-25 minutes","No more daily doubles"] },
      { title: "Diet", items: ["Eat the established cleared list","Do not track unless physique drifts for 2+ weeks","Protein 200-220g minimum anchor","Adjust fat/carbs only if weight drifts"] },
      { title: "Sleep", items: ["7-8 hours target","Morning business block first","Magnesium nightly","Caffeine cutoff noon"] },
      { title: "Bowl Era", items: ["Ninja Creami","Yogurt bowls","Cottage cheese + Triscuits","Cherry dark chocolate combo"] },
      { title: "Revisit Protocol When", items: ["Physique drifts >5 lb for 2+ weeks","GI issues return 3+ times/week","Major life stress spikes cortisol for 3+ weeks"] },
    ],
  },
];

export const PROTOCOL_WEEKS: ProtocolWeek[] = [
  {
    id: "eggs-oils", title: "Week 1: Eggs + Oils", range: "Days 1-12", defaultOpen: false,
    days: [
      { id: "eggs-1", label: "Day 1", food: "Eggs - whole eggs, cooked/cooled", note: "Most important data point.", defaultDone: true },
      { id: "eggs-2", label: "Day 2", food: "Eggs repeat", note: "Same prep. Do not stack variables.", defaultDone: true },
      { id: "eggs-3", label: "Day 3", food: "Eggs confirm", note: "Clear only if symptoms stay quiet.", defaultDone: true },
      { id: "olive-1", label: "Day 4", food: "Olive oil", note: "Confirm tolerance.", defaultDone: true },
      { id: "olive-2", label: "Day 5", food: "Olive oil repeat", note: "Watch urgency and fat delivery.", defaultDone: true },
      { id: "avocado-oil-1", label: "Day 6", food: "Avocado oil", note: "Two-day confirmation.", defaultDone: true },
      { id: "avocado-oil-2", label: "Day 7", food: "Avocado oil repeat", note: "Keep quantity controlled.", defaultDone: true },
      { id: "avocado-1", label: "Day 8", food: "Whole avocado", note: "Start modest.", defaultDone: true },
      { id: "avocado-2", label: "Day 9", food: "Whole avocado repeat", note: "Watch fat load.", defaultDone: true },
      { id: "avocado-3", label: "Day 10", food: "Whole avocado confirm", note: "Optional third day.", defaultDone: true },
      { id: "coconut-oil-1", label: "Day 11", food: "Coconut oil", note: "Two-day test.", defaultDone: true },
      { id: "coconut-oil-2", label: "Day 12", food: "Coconut oil repeat", note: "Close week 1.", defaultDone: true },
    ],
  },
  {
    id: "acids-sweeteners", title: "Week 2: Acids + Sweeteners", range: "Days 13-21", defaultOpen: false,
    days: [
      { id: "vinegar-1", label: "Day 13", food: "Vinegars - ACV first", note: "Then white/red wine or rice vinegar.", defaultDone: true },
      { id: "vinegar-2", label: "Day 14", food: "Vinegars repeat", note: "Balsamic last.", defaultDone: true },
      { id: "monk-fruit", label: "Day 15", food: "Monk fruit powder", note: "Single ingredient.", defaultDone: true },
      { id: "stevia-1", label: "Day 16", food: "Stevia drops", note: "Standalone.", defaultDone: true },
      { id: "stevia-2", label: "Day 17", food: "Stevia drops repeat", note: "Confirm.", defaultDone: true },
      { id: "truvia-white-1", label: "Day 18", food: "Truvia White", note: "Erythritol + stevia. Watch GI.", defaultDone: true },
      { id: "truvia-white-2", label: "Day 19", food: "Truvia White repeat", note: "Watch dose threshold.", defaultDone: true },
      { id: "truvia-brown-1", label: "Day 20", food: "Truvia Brown", note: "Erythritol + stevia + molasses.", defaultDone: true },
      { id: "truvia-brown-2", label: "Day 21", food: "Truvia Brown repeat", note: "Watch fat pairing.", defaultDone: true },
    ],
  },
  {
    id: "leafy-greens", title: "Week 3: Leafy Greens", range: "Days 22-28", defaultOpen: false,
    days: Array.from({ length: 7 }, (_, i) => ({
      id: `leafy-${i + 1}`,
      label: `Day ${22 + i}`,
      food: i < 3 ? "Cooked leafy greens" : "Leafy greens, raw later only if clean",
      note: "Spinach, arugula, romaine.",
      defaultDone: true,
    })),
  },
  {
    id: "alliums", title: "Week 4: Alliums", range: "Days 29-35", defaultOpen: true,
    days: [
      { id: "alliums-1", label: "Day 29", food: "Cooked onion/garlic", note: "Day 1 complete. No stacked variables.", defaultDone: true },
      { id: "alliums-2", label: "Day 30", food: "Cooked alliums repeat", note: "Current day 2. Keep dose and prep controlled.", current: true },
      { id: "alliums-3", label: "Day 31", food: "Cooked alliums confirm", note: "If clean, continue building data." },
      { id: "alliums-4", label: "Day 32", food: "Alliums, modest increase", note: "Quantity threshold watch." },
      { id: "alliums-5", label: "Day 33", food: "Alliums repeat", note: "Avoid adding new foods." },
      { id: "alliums-6", label: "Day 34", food: "Raw alliums only if clean", note: "Higher risk than cooked." },
      { id: "alliums-7", label: "Day 35", food: "Alliums final confirmation", note: "Clear, retest, or context-dependent." },
    ],
  },
  {
    id: "root-vegetables", title: "Week 5: Root Vegetables", range: "Days 36-42",
    days: ["Sweet potato","Sweet potato repeat","Carrots","Carrots repeat","Beets","Beets repeat","Root veg final confirmation"].map((food, i) => ({
      id: `root-${i + 1}`, label: `Day ${36 + i}`, food, note: "Keep prep and fat level consistent.",
    })),
  },
  {
    id: "whey-isolate", title: "Week 6: Whey Isolate", range: "Days 43-49",
    days: Array.from({ length: 7 }, (_, i) => ({
      id: `whey-${i + 1}`, label: `Day ${43 + i}`, food: "Whey isolate", note: "Water only, no additives.",
    })),
  },
  {
    id: "sweeteners-chocolate-fruit", title: "Week 7: Sweeteners + Chocolate + Fruit", range: "Days 50-68",
    days: [
      ["Day 50","Raw honey"],["Day 51","Raw honey repeat"],["Day 52","Maple syrup"],["Day 53","Maple syrup repeat"],
      ["Day 54","Pure cocoa powder"],["Day 55","Hu Simple or Salty"],["Day 56","Berries"],["Day 57","Berries repeat"],
      ["Day 58","Cherries"],["Day 59","Cherries repeat"],["Day 60","Kiwi + peaches"],["Day 61","Kiwi + peaches repeat"],
      ["Day 62","Grapes + oranges"],["Day 63","Grapes + oranges repeat"],["Day 64","Apples + pears"],["Day 65","Apples + pears repeat"],
      ["Day 66","Bananas + lemon/lime"],["Day 67","Bananas repeat"],["Day 68","Fruit week confirmation"],
    ].map(([label, food], i) => ({
      id: `fruit-${i + 1}`, label, food, note: "Watch sugar alcohol/fructose/sorbitol response where relevant.",
    })),
  },
  {
    id: "cruciferous", title: "Week 8: Cruciferous", range: "Days 69-75",
    days: Array.from({ length: 7 }, (_, i) => ({
      id: `cruciferous-${i + 1}`, label: `Day ${69 + i}`,
      food: "Broccoli, cauliflower, or Brussels sprouts",
      note: "Highest gas/bloat risk plus fat absorption interference.",
    })),
  },
  {
    id: "legumes", title: "Week 9: Legumes", range: "Days 76-82",
    days: Array.from({ length: 7 }, (_, i) => ({
      id: `legumes-${i + 1}`, label: `Day ${76 + i}`,
      food: i < 3 ? "Lentils" : "Beans only after lentils",
      note: "Second highest fat interference risk.",
    })),
  },
  {
    id: "nuts", title: "Week 10: Nuts + Nut Butters", range: "Days 83-89",
    days: Array.from({ length: 7 }, (_, i) => ({
      id: `nuts-${i + 1}`, label: `Day ${83 + i}`,
      food: i < 3 ? "Almonds/cashews" : "Nut butters",
      note: "Unlock Hu nut varieties if clean.",
    })),
  },
  {
    id: "gf-grains", title: "Week 11: Gluten-Free Grains", range: "Days 90-96",
    days: ["Oats","Oats repeat","Rice","Rice repeat","Quinoa","Farro","Grain week confirmation"].map((food, i) => ({
      id: `grains-${i + 1}`, label: `Day ${90 + i}`, food, note: "Unlock puffed quinoa products if clean.",
    })),
  },
  {
    id: "gluten", title: "Week 12: Sourdough + Bread", range: "Days 97-103",
    days: Array.from({ length: 7 }, (_, i) => ({
      id: `gluten-${i + 1}`, label: `Day ${97 + i}`,
      food: "Sourdough / clean bread",
      note: "Gluten comes last. Highest inflammatory risk.",
    })),
  },
  {
    id: "dairy", title: "Week 13: Dairy", range: "Days 104-110",
    days: ["Hard cheese","Hard cheese repeat","Greek yogurt","Cottage cheese","Whole milk","Whey concentrate","Dairy final confirmation"].map((food, i) => ({
      id: `dairy-${i + 1}`, label: `Day ${104 + i}`, food, note: "Unlock bars, Creami, yogurt bowls if clean.",
    })),
  },
];
