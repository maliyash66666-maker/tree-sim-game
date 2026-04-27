import type { AnimalType } from "@/types/game";

interface AnimalGalleryProps {
  animals: AnimalType[];
}

export function AnimalGallery({ animals }: AnimalGalleryProps) {
  if (animals.length === 0) return null;

  // Count each animal type for display
  const counts: Partial<Record<AnimalType, number>> = {};
  for (const a of animals) {
    counts[a] = (counts[a] ?? 0) + 1;
  }

  return (
    <div
      className="flex flex-wrap gap-2 justify-center"
      data-ocid="animal_gallery.panel"
      aria-label="Your animal collection"
    >
      {(Object.entries(counts) as [AnimalType, number][]).map(
        ([type, count], i) => (
          <div
            key={type}
            className="flex items-center gap-1 bg-black/20 backdrop-blur-sm rounded-full px-2.5 py-1 border border-white/15"
            data-ocid={`animal_gallery.item.${i + 1}`}
          >
            <span
              className="text-xl animate-float-gentle"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              {type}
            </span>
            {count > 1 && (
              <span className="text-xs font-body font-bold text-white/80">
                ×{count}
              </span>
            )}
          </div>
        ),
      )}
    </div>
  );
}
