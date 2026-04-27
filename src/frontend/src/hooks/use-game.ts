import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { Backend } from "../backend";
import {
  ANIMALS_SHOP,
  type AnimalType,
  type GameState,
  INITIAL_GAME_STATE,
  POINTS_PER_LEVEL,
  type TreeStage,
  type Weather,
} from "../types/game";

const WEATHER_POOL: Weather[] = [
  "sunny",
  "sunny",
  "rainy",
  "cloudy",
  "stormy",
  "hot",
];

function nextWeather(current: Weather): Weather {
  const options = WEATHER_POOL.filter((w) => w !== current);
  return options[Math.floor(Math.random() * options.length)];
}

function clamp(val: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, val));
}

function stageForPoints(points: number): TreeStage {
  if (points < 50) return "seed";
  if (points < 200) return "sprout";
  if (points < 500) return "sapling";
  return "mature";
}

export function useGame(actor: Backend | null) {
  const [state, setState] = useState<GameState>(INITIAL_GAME_STATE);
  const [loading, setLoading] = useState(false);
  const [animalShopOpen, setAnimalShopOpen] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  // Load game from backend on mount
  useEffect(() => {
    if (!actor) return;
    (async () => {
      try {
        setLoading(true);
        // Backend has empty interface — use localStorage as persistence layer
      } catch {
        // ignore
      } finally {
        setLoading(false);
      }
    })();

    const saved = localStorage.getItem("arboria_game");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Partial<GameState>;
        setState((prev) => ({ ...prev, ...parsed }));
        toast.success("Welcome back! Your tree is waiting 🌳");
      } catch {
        // ignore corrupt saves
      }
    }
  }, [actor]);

  // Weather tick — every 5s
  useEffect(() => {
    const id = setInterval(() => {
      const current = stateRef.current;
      const newWeather = nextWeather(current.weather);
      let waterDelta = 0;
      let msg = "";

      if (newWeather === "rainy") {
        waterDelta = 15;
        msg = "🌧️ Rain! Your tree drank deeply +15 water";
      } else if (newWeather === "stormy") {
        waterDelta = 8;
        msg = "⛈️ Storm rolling in! +8 water, watch out!";
      } else if (newWeather === "hot") {
        waterDelta = -10;
        msg = "🌡️ Heat wave! -10 water, water your tree!";
      } else if (newWeather === "sunny") {
        msg = "☀️ Beautiful sunny day for your tree!";
      }

      setState((prev) => ({
        ...prev,
        weather: newWeather,
        water: clamp(prev.water + waterDelta),
      }));

      if (msg) toast(msg, { duration: 3000 });
    }, 5000);

    return () => clearInterval(id);
  }, []);

  // Auto-tick — every 3s when planted
  useEffect(() => {
    const id = setInterval(() => {
      const current = stateRef.current;
      if (!current.planted) return;

      const animalBonus = current.animals.length;
      const newPoints = current.points + 5 + animalBonus;
      const newFruits = current.fruits + (Math.random() > 0.7 ? 1 : 0);
      const newCoins = current.coins + (Math.random() > 0.8 ? 1 : 0);
      const newStage = stageForPoints(newPoints);
      const prevStage = current.treeStage;
      const newLevel = Math.floor(newPoints / POINTS_PER_LEVEL) + 1;

      setState((prev) => ({
        ...prev,
        points: newPoints,
        fruits: newFruits,
        coins: newCoins,
        treeStage: newStage,
        level: newLevel,
      }));

      if (newStage !== prevStage && prevStage !== "none") {
        const stageNames: Record<TreeStage, string> = {
          none: "",
          seed: "Seed",
          sprout: "Sprout",
          sapling: "Sapling",
          mature: "Mature Tree",
        };
        toast.success(
          `🎉 Your tree reached ${stageNames[newStage]} stage! +50 Eco Points!`,
          { duration: 5000 },
        );
        setState((prev) => ({ ...prev, points: prev.points + 50 }));
      }
    }, 3000);

    return () => clearInterval(id);
  }, []);

  const plantSeed = useCallback(() => {
    const current = stateRef.current;
    if (current.planted) {
      toast.error("A tree is already growing! Care for it 🌱");
      return;
    }
    setState((prev) => ({
      ...prev,
      planted: true,
      treeStage: "seed",
      points: prev.points + 10,
    }));
    toast.success("🌰 Seed planted! Watch it grow!", { duration: 4000 });
  }, []);

  const waterPlant = useCallback(() => {
    const current = stateRef.current;
    if (!current.planted) {
      toast.error("Plant a seed first! 🌱");
      return;
    }
    if (current.water >= 100) {
      toast("💧 Water level is already full!", { duration: 3000 });
      return;
    }
    const delta = Math.min(20, 100 - current.water);
    setState((prev) => ({
      ...prev,
      water: clamp(prev.water + delta),
      points: prev.points + 8,
    }));
    toast.success(`💧 Tree watered! +${delta} water, +8 points`, {
      duration: 3000,
    });
  }, []);

  const fertilize = useCallback(() => {
    const current = stateRef.current;
    if (!current.planted) {
      toast.error("Plant a seed first! 🌱");
      return;
    }
    if (current.coins < 5) {
      toast.error("Not enough coins! Need 5 🪙");
      return;
    }
    if (current.soil >= 100) {
      toast("🌿 Soil is already rich!", { duration: 3000 });
      return;
    }
    const delta = Math.min(25, 100 - current.soil);
    setState((prev) => ({
      ...prev,
      soil: clamp(prev.soil + delta),
      coins: prev.coins - 5,
      points: prev.points + 12,
    }));
    toast.success(`🌿 Fertilized! +${delta} soil health, +12 points`, {
      duration: 3000,
    });
  }, []);

  const buyAnimal = useCallback((animalType: AnimalType) => {
    const current = stateRef.current;
    const animal = ANIMALS_SHOP.find((a) => a.type === animalType);
    if (!animal) return;

    if (current.coins < animal.cost) {
      toast.error(`Not enough coins! Need ${animal.cost} 🪙`);
      return;
    }
    setState((prev) => ({
      ...prev,
      coins: prev.coins - animal.cost,
      animals: [...prev.animals, animalType],
    }));
    toast.success(`${animalType} ${animal.name} joined your tree! 🎉`, {
      duration: 4000,
    });
  }, []);

  const saveGame = useCallback(async () => {
    const current = stateRef.current;
    try {
      localStorage.setItem("arboria_game", JSON.stringify(current));
      toast.success("🌳 Game saved successfully!", { duration: 3000 });
    } catch {
      toast.error("Failed to save game");
    }
  }, []);

  const resetGame = useCallback(() => {
    setState(INITIAL_GAME_STATE);
    localStorage.removeItem("arboria_game");
    toast("🌱 Game reset! Start fresh.", { duration: 3000 });
  }, []);

  return {
    state,
    loading,
    animalShopOpen,
    setAnimalShopOpen,
    plantSeed,
    waterPlant,
    fertilize,
    buyAnimal,
    saveGame,
    resetGame,
  };
}
