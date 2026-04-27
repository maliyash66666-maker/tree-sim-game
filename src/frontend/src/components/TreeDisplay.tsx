import { STAGE_EMOJIS, STAGE_LABELS } from "@/types/game";
import type { AnimalType, TreeStage } from "@/types/game";

const TREE_STAGES_ORDER = ["seed", "sprout", "sapling", "mature"] as const;

interface TreeDisplayProps {
  treeStage: TreeStage;
  planted: boolean;
  animals: AnimalType[];
}

export function TreeDisplay({ treeStage, planted, animals }: TreeDisplayProps) {
  const stageIndex = TREE_STAGES_ORDER.indexOf(
    treeStage as (typeof TREE_STAGES_ORDER)[number],
  );
  const isMature = treeStage === "mature";

  return (
    <div className="flex flex-col items-center justify-end h-full pb-6 relative w-full">
      {/* Animal gallery floating above tree */}
      {animals.length > 0 && (
        <div className="absolute top-4 w-full flex justify-center gap-2 flex-wrap px-8 z-10">
          {animals.slice(0, 14).map((animal, i) => (
            <span
              key={`animal-${i}-${animal}`}
              className="text-2xl animate-float-gentle drop-shadow-md select-none"
              style={{ animationDelay: `${i * 0.28}s` }}
              title={animal}
              data-ocid={`animals.item.${i + 1}`}
            >
              {animal}
            </span>
          ))}
        </div>
      )}

      {/* Tree visual */}
      <div className="flex items-end justify-center flex-1 min-h-0">
        {isMature ? (
          <img
            src="/assets/generated/tree-mature.dim_400x480.png"
            alt="Mature Tree"
            className="w-52 h-64 object-contain drop-shadow-2xl animate-fade-in"
          />
        ) : planted ? (
          <span
            className="animate-fade-in transition-all duration-700 drop-shadow-lg leading-none"
            style={{ fontSize: treeStage === "sapling" ? "7rem" : "6rem" }}
          >
            {STAGE_EMOJIS[treeStage]}
          </span>
        ) : (
          <div className="flex flex-col items-center gap-3 opacity-60">
            <span className="text-7xl">🌱</span>
            <p className="text-white/70 font-body text-sm text-center">
              Plant a seed to begin!
            </p>
          </div>
        )}
      </div>

      {/* Stage progression tracker */}
      {planted && (
        <div
          className="mt-3 flex items-center gap-1.5 bg-black/20 backdrop-blur-sm rounded-2xl px-4 py-2"
          data-ocid="tree.stage_bar"
        >
          {TREE_STAGES_ORDER.map((stage, i) => {
            const isActive = stage === treeStage;
            const isPast = i < stageIndex;
            return (
              <div key={stage} className="flex items-center gap-1.5">
                <div
                  className={`flex flex-col items-center gap-0.5 transition-all duration-300 ${
                    isActive
                      ? "scale-110"
                      : isPast
                        ? "opacity-60"
                        : "opacity-30"
                  }`}
                >
                  <span
                    className={`text-lg ${isActive ? "animate-pulse-warm" : ""}`}
                  >
                    {STAGE_EMOJIS[stage]}
                  </span>
                  <span
                    className={`text-xs font-body font-semibold whitespace-nowrap ${
                      isActive ? "text-white" : "text-white/70"
                    }`}
                  >
                    {STAGE_LABELS[stage]}
                  </span>
                </div>
                {i < TREE_STAGES_ORDER.length - 1 && (
                  <span
                    className={`text-xs pb-4 transition-colors ${
                      isPast || isActive ? "text-white/80" : "text-white/30"
                    }`}
                  >
                    →
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
