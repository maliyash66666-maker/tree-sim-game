interface ActionButtonsProps {
  planted: boolean;
  water: number;
  soil: number;
  coins: number;
  onWater: () => void;
  onFertilize: () => void;
  onPlant: () => void;
  onOpenShop: () => void;
  onSave: () => void;
  onReset: () => void;
}

export function ActionButtons({
  planted,
  water,
  soil,
  coins,
  onWater,
  onFertilize,
  onPlant,
  onOpenShop,
  onSave,
  onReset,
}: ActionButtonsProps) {
  return (
    <div
      className="flex flex-col gap-2.5 w-full lg:w-52 lg:py-4"
      data-ocid="actions.panel"
    >
      <button
        type="button"
        onClick={onWater}
        disabled={!planted || water >= 100}
        className="w-full py-3.5 px-5 rounded-2xl bg-primary text-primary-foreground font-display font-bold text-base shadow-lg hover:bg-primary/90 active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        data-ocid="actions.water_button"
      >
        💧 Water Tree
      </button>

      <button
        type="button"
        onClick={onFertilize}
        disabled={!planted || coins < 5 || soil >= 100}
        className="w-full py-3.5 px-5 rounded-2xl font-display font-bold text-base shadow-md transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 flex items-center justify-center gap-2 text-white"
        style={{ background: "oklch(0.6 0.14 74)" }}
        data-ocid="actions.fertilize_button"
      >
        🌿 Fertilize Soil
      </button>

      <button
        type="button"
        onClick={onPlant}
        disabled={planted}
        className="w-full py-3.5 px-5 rounded-2xl font-display font-bold text-base shadow-md hover:opacity-90 active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 bg-secondary text-secondary-foreground"
        data-ocid="actions.plant_button"
      >
        🌰 Plant New Seed
      </button>

      <button
        type="button"
        onClick={onOpenShop}
        className="w-full py-3.5 px-5 rounded-2xl font-display font-bold text-base shadow-md hover:opacity-90 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 text-white"
        style={{ background: "oklch(0.4 0.1 142)" }}
        data-ocid="actions.animal_haven_button"
      >
        🦋 Animal Haven
      </button>

      <div className="flex-1" />

      <div className="flex items-center gap-1.5 text-white/50 text-xs font-body px-1">
        <span className="text-sm">🪙</span>
        <span>{coins} coins available</span>
      </div>

      <button
        type="button"
        onClick={onSave}
        className="w-full py-2.5 px-5 rounded-2xl font-body font-semibold text-sm shadow-sm border border-white/30 text-white bg-black/20 backdrop-blur-sm hover:bg-black/30 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
        data-ocid="actions.save_button"
      >
        💾 Save Progress
      </button>

      <button
        type="button"
        onClick={onReset}
        className="w-full py-2.5 px-5 rounded-2xl font-body font-semibold text-sm border border-white/20 text-white/60 bg-transparent hover:bg-white/10 active:scale-95 transition-all duration-200"
        data-ocid="actions.reset_button"
      >
        🔄 Reset Game
      </button>
    </div>
  );
}
