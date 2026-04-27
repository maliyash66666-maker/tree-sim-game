interface StatCardProps {
  emoji: string;
  label: string;
  value: string | number;
  barValue?: number;
  barColor?: string;
  cardColor: string;
}

function StatCard({
  emoji,
  label,
  value,
  barValue,
  barColor,
  cardColor,
}: StatCardProps) {
  return (
    <div className={`rounded-2xl p-3.5 shadow-md ${cardColor}`}>
      <div className="flex items-center gap-3">
        <span className="text-2xl shrink-0">{emoji}</span>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-body opacity-75 font-semibold uppercase tracking-wide truncate">
            {label}
          </p>
          <p className="text-xl font-display font-bold leading-tight">
            {value}
          </p>
        </div>
      </div>
      {barValue !== undefined && barColor && (
        <div className="mt-2 h-2 rounded-full bg-black/20 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ease-out ${barColor}`}
            style={{ width: `${Math.min(100, barValue)}%` }}
          />
        </div>
      )}
    </div>
  );
}

interface StatsPanelProps {
  water: number;
  soil: number;
  points: number;
  fruits: number;
  animalsCount: number;
}

export function StatsPanel({
  water,
  soil,
  points,
  fruits,
  animalsCount,
}: StatsPanelProps) {
  return (
    <div
      className="flex flex-col gap-2.5 w-full lg:w-56 lg:py-4"
      data-ocid="stats.panel"
    >
      <StatCard
        emoji="💧"
        label="Water Level"
        value={`${water}%`}
        barValue={water}
        barColor="bg-blue-400"
        cardColor="bg-blue-500/35 text-white"
      />
      <StatCard
        emoji="🌿"
        label="Soil Health"
        value={`${soil}%`}
        barValue={soil}
        barColor="bg-amber-400"
        cardColor="bg-amber-700/45 text-white"
      />
      <StatCard
        emoji="⭐"
        label="Eco Points"
        value={points.toLocaleString()}
        cardColor="bg-yellow-500/30 text-white"
      />
      <StatCard
        emoji="🍎"
        label="Fruits"
        value={fruits}
        cardColor="bg-red-500/30 text-white"
      />
      <StatCard
        emoji="🦎"
        label="Animals"
        value={animalsCount}
        cardColor="bg-primary/30 text-white"
      />
    </div>
  );
}
