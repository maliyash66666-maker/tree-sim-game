export type TreeStage = "none" | "seed" | "sprout" | "sapling" | "mature";

export type Weather = "sunny" | "rainy" | "cloudy" | "stormy" | "hot";

export type AnimalType = "🐇" | "🦋" | "🐦" | "🦔" | "🐿️" | "🦉" | "🦊" | "🐸";

export interface Animal {
  type: AnimalType;
  name: string;
  cost: number;
  description: string;
}

export interface GameState {
  water: number;
  soil: number;
  points: number;
  fruits: number;
  coins: number;
  level: number;
  planted: boolean;
  treeStage: TreeStage;
  animals: AnimalType[];
  weather: Weather;
}

export const INITIAL_GAME_STATE: GameState = {
  water: 50,
  soil: 50,
  points: 0,
  fruits: 0,
  coins: 20,
  level: 1,
  planted: false,
  treeStage: "none",
  animals: [],
  weather: "sunny",
};

export const ANIMALS_SHOP: Animal[] = [
  {
    type: "🐇",
    name: "Bunny",
    cost: 15,
    description: "A fluffy friend who boosts soil health",
  },
  {
    type: "🦋",
    name: "Butterfly",
    cost: 10,
    description: "Pollinator that earns +2 pts/tick",
  },
  {
    type: "🐦",
    name: "Robin",
    cost: 12,
    description: "Sings to speed up tree growth",
  },
  {
    type: "🦔",
    name: "Hedgehog",
    cost: 18,
    description: "Protects tree from storms",
  },
  {
    type: "🐿️",
    name: "Squirrel",
    cost: 14,
    description: "Collects extra fruits",
  },
  {
    type: "🦉",
    name: "Owl",
    cost: 25,
    description: "Wise guardian, boosts XP",
  },
  {
    type: "🦊",
    name: "Fox",
    cost: 20,
    description: "Cunning hunter, finds rare coins",
  },
  {
    type: "🐸",
    name: "Frog",
    cost: 8,
    description: "Loves rain, boosts water",
  },
];

export const WEATHER_DATA: Record<
  Weather,
  { emoji: string; label: string; color: string }
> = {
  sunny: { emoji: "☀️", label: "Sunny", color: "text-yellow-500" },
  rainy: { emoji: "🌧️", label: "Rainy", color: "text-blue-400" },
  cloudy: { emoji: "☁️", label: "Cloudy", color: "text-slate-400" },
  stormy: { emoji: "⛈️", label: "Stormy", color: "text-purple-400" },
  hot: { emoji: "🌡️", label: "Hot & Dry", color: "text-orange-500" },
};

export const STAGE_EMOJIS: Record<TreeStage, string> = {
  none: "🌱",
  seed: "🌰",
  sprout: "🌿",
  sapling: "🌲",
  mature: "🌳",
};

export const STAGE_LABELS: Record<TreeStage, string> = {
  none: "No Tree",
  seed: "Seed",
  sprout: "Sprout",
  sapling: "Sapling",
  mature: "Mature Tree",
};

export const POINTS_PER_LEVEL = 500;
