import { ANIMALS_SHOP } from "@/types/game";
import type { AnimalType } from "@/types/game";

interface ShopModalProps {
  open: boolean;
  onClose: () => void;
  coins: number;
  onBuy: (animal: AnimalType) => void;
  ownedAnimals: AnimalType[];
}

export function ShopModal({
  open,
  onClose,
  coins,
  onBuy,
  ownedAnimals,
}: ShopModalProps) {
  if (!open) return null;

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm w-full h-full max-w-none m-0 p-0"
      aria-label="Animal Haven shop"
      data-ocid="animal_shop.dialog"
      onKeyUp={(e) => e.key === "Escape" && onClose()}
    >
      <div className="bg-card rounded-3xl p-6 w-full max-w-md mx-4 shadow-2xl border border-border">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground">
              🦋 Animal Haven
            </h2>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              Bring friends to your tree
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-accent/15 border border-accent/30 rounded-full px-3 py-1.5">
              <span className="text-base">🪙</span>
              <span className="font-display font-bold text-foreground text-sm">
                {coins}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close animal shop"
              className="text-muted-foreground hover:text-foreground transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-muted text-lg"
              data-ocid="animal_shop.close_button"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Animal grid */}
        <div className="grid grid-cols-2 gap-2.5 max-h-96 overflow-y-auto pr-1">
          {ANIMALS_SHOP.map((animal) => {
            const owned = ownedAnimals.filter((a) => a === animal.type).length;
            const canAfford = coins >= animal.cost;
            return (
              <button
                key={animal.type}
                type="button"
                onClick={() => onBuy(animal.type)}
                disabled={!canAfford}
                className={`p-3.5 rounded-2xl border text-left transition-all duration-200 group relative ${
                  canAfford
                    ? "border-border hover:border-primary hover:bg-primary/10 active:scale-95 cursor-pointer shadow-sm hover:shadow-md"
                    : "border-border/30 opacity-40 cursor-not-allowed"
                }`}
                data-ocid={`animal_shop.buy_button.${animal.type}`}
              >
                <div className="flex items-start gap-2.5 mb-1.5">
                  <span className="text-3xl leading-none">{animal.type}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm text-foreground truncate">
                      {animal.name}
                    </p>
                    <p className="text-xs font-display font-bold text-accent">
                      🪙 {animal.cost}
                    </p>
                  </div>
                  {owned > 0 && (
                    <span className="shrink-0 text-xs bg-primary/20 text-primary rounded-full px-2 py-0.5 font-bold">
                      ×{owned}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground font-body leading-snug">
                  {animal.description}
                </p>
                {!canAfford && (
                  <div className="absolute inset-0 flex items-center justify-center rounded-2xl">
                    <span className="text-xs font-body font-semibold text-muted-foreground/60">
                      Need {animal.cost} 🪙
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer hint */}
        <p className="text-center text-xs text-muted-foreground font-body mt-4 opacity-70">
          Animals boost your tree's growth and earnings!
        </p>
      </div>
    </dialog>
  );
}
