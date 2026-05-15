import {
  Apple,
  Beef,
  Carrot,
  Cherry,
  Citrus,
  Cookie,
  Croissant,
  Donut,
  Drumstick,
  Egg,
  Fish,
  Flower2,
  Leaf,
  Milk,
  Nut,
  Salad,
  Sandwich,
  Sprout,
  Wheat,
  type LucideIcon,
} from "lucide-react";

export interface CategoryMeta {
  color: string;
  soft: string;
  ring: string;
  icon: LucideIcon;
}

export const CATEGORY_META: Record<string, CategoryMeta> = {
  Eggs: { color: "#fbbf24", soft: "rgba(251,191,36,0.16)", ring: "rgba(251,191,36,0.4)", icon: Egg },
  "Oils/Fats": { color: "#f59e0b", soft: "rgba(245,158,11,0.16)", ring: "rgba(245,158,11,0.4)", icon: Donut },
  Dairy: { color: "#e0e7ff", soft: "rgba(224,231,255,0.16)", ring: "rgba(224,231,255,0.4)", icon: Milk },
  "Meat/Fish": { color: "#fb7185", soft: "rgba(251,113,133,0.16)", ring: "rgba(251,113,133,0.4)", icon: Drumstick },
  Sweeteners: { color: "#fde68a", soft: "rgba(253,230,138,0.16)", ring: "rgba(253,230,138,0.4)", icon: Cookie },
  "Vinegars/Acids": { color: "#a78bfa", soft: "rgba(167,139,250,0.16)", ring: "rgba(167,139,250,0.4)", icon: Drumstick },
  "Leafy Greens": { color: "#86efac", soft: "rgba(134,239,172,0.16)", ring: "rgba(134,239,172,0.4)", icon: Salad },
  Alliums: { color: "#a3e635", soft: "rgba(163,230,53,0.16)", ring: "rgba(163,230,53,0.4)", icon: Sprout },
  "Root Vegetables": { color: "#fb923c", soft: "rgba(251,146,60,0.16)", ring: "rgba(251,146,60,0.4)", icon: Carrot },
  Cruciferous: { color: "#34d399", soft: "rgba(52,211,153,0.16)", ring: "rgba(52,211,153,0.4)", icon: Flower2 },
  Legumes: { color: "#fbbf24", soft: "rgba(251,191,36,0.16)", ring: "rgba(251,191,36,0.4)", icon: Sprout },
  "Nuts/Nut Butters": { color: "#fbbf24", soft: "rgba(251,191,36,0.16)", ring: "rgba(251,191,36,0.4)", icon: Nut },
  "Gluten-Free Grains": { color: "#facc15", soft: "rgba(250,204,21,0.16)", ring: "rgba(250,204,21,0.4)", icon: Wheat },
  Gluten: { color: "#f97316", soft: "rgba(249,115,22,0.16)", ring: "rgba(249,115,22,0.4)", icon: Croissant },
  Fruit: { color: "#f472b6", soft: "rgba(244,114,182,0.16)", ring: "rgba(244,114,182,0.4)", icon: Apple },
  Chocolate: { color: "#c084fc", soft: "rgba(192,132,252,0.16)", ring: "rgba(192,132,252,0.4)", icon: Cherry },
  "Protein Powder": { color: "#60a5fa", soft: "rgba(96,165,250,0.16)", ring: "rgba(96,165,250,0.4)", icon: Beef },
  Supplements: { color: "#22d3ee", soft: "rgba(34,211,238,0.16)", ring: "rgba(34,211,238,0.4)", icon: Citrus },
  "Mixed Meal": { color: "#a1a1aa", soft: "rgba(161,161,170,0.16)", ring: "rgba(161,161,170,0.4)", icon: Sandwich },
};

export function categoryMeta(category: string): CategoryMeta {
  return (
    CATEGORY_META[category] ?? {
      color: "#a1a1aa",
      soft: "rgba(161,161,170,0.16)",
      ring: "rgba(161,161,170,0.4)",
      icon: Leaf,
    }
  );
}

export const VERDICT_TONE: Record<string, "good" | "warn" | "bad" | "neutral"> = {
  "✅ Cleared": "good",
  "⚠️ Retest": "warn",
  "❌ Flagged": "bad",
  "⚠️ Context-Dependent": "warn",
};

export const VERDICT_LABEL_SHORT: Record<string, string> = {
  "✅ Cleared": "Cleared",
  "⚠️ Retest": "Retest",
  "❌ Flagged": "Flagged",
  "⚠️ Context-Dependent": "Context",
};
