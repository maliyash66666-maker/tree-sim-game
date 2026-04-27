import { useActor } from "@caffeineai/core-infrastructure";
import { Toaster } from "sonner";
import { createActor } from "./backend";
import { ActionButtons } from "./components/ActionButtons";
import { AnimalGallery } from "./components/AnimalGallery";
import { ShopModal } from "./components/ShopModal";
import { StatsPanel } from "./components/StatsPanel";
import { TreeDisplay } from "./components/TreeDisplay";
import { WeatherOverlay, WeatherStyles } from "./components/WeatherOverlay";
import { useGame } from "./hooks/use-game";

export default function App() {
  const { actor } = useActor(createActor);
  const {
    state,
    animalShopOpen,
    setAnimalShopOpen,
    plantSeed,
    waterPlant,
    fertilize,
    buyAnimal,
    saveGame,
    resetGame,
  } = useGame(actor);

  const {
    water,
    soil,
    points,
    fruits,
    coins,
    level,
    planted,
    treeStage,
    animals,
    weather,
  } = state;

  return (
    <div
      className="min-h-screen w-full flex flex-col overflow-hidden gradient-sky-earth relative"
      data-ocid="app.page"
    >
      <WeatherStyles />

      {/* Decorative ground strips */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 rounded-t-full"
        style={{ background: "oklch(0.5 0.14 142)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-16 rounded-t-full"
        style={{ background: "oklch(0.45 0.15 142)" }}
      />

      {/* Weather atmospheric overlay */}
      <WeatherOverlay weather={weather} />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 pt-5 pb-2">
        <div>
          <h1 className="text-4xl font-display font-bold text-white drop-shadow-md tracking-tight">
            Arboria
          </h1>
          <p className="text-white/70 font-body text-sm">
            Level {level} Gardener
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="bg-black/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
            <span className="text-lg">⭐</span>
            <span className="font-display font-bold text-white">
              {points.toLocaleString()}
            </span>
            <span className="text-white/60 text-sm font-body">pts</span>
          </div>
          <div className="bg-black/20 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2">
            <span className="text-lg">🪙</span>
            <span className="font-display font-bold text-white">{coins}</span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-stretch px-4 gap-4 pb-4">
        {/* Stats */}
        <StatsPanel
          water={water}
          soil={soil}
          points={points}
          fruits={fruits}
          animalsCount={animals.length}
        />

        {/* Tree canvas */}
        <div className="flex-1 relative flex flex-col items-center justify-center min-h-64 gap-3">
          <TreeDisplay
            treeStage={treeStage}
            planted={planted}
            animals={animals}
          />
          {animals.length > 0 && (
            <div className="relative z-10 pb-2">
              <AnimalGallery animals={animals} />
            </div>
          )}
        </div>

        {/* Actions */}
        <ActionButtons
          planted={planted}
          water={water}
          soil={soil}
          coins={coins}
          onWater={waterPlant}
          onFertilize={fertilize}
          onPlant={plantSeed}
          onOpenShop={() => setAnimalShopOpen(true)}
          onSave={saveGame}
          onReset={resetGame}
        />
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center py-2 px-4">
        <p className="text-white/40 text-xs font-body">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white/60 transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      {/* Shop modal */}
      <ShopModal
        open={animalShopOpen}
        onClose={() => setAnimalShopOpen(false)}
        coins={coins}
        onBuy={buyAnimal}
        ownedAnimals={animals}
      />

      <Toaster
        position="bottom-right"
        richColors
        toastOptions={{
          className: "font-body",
          duration: 4000,
        }}
      />
    </div>
  );
}
