import { clsx } from "clsx";

interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

interface StatsGridProps {
  stats: Stat[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export function StatsGrid({ stats, columns = 4, className }: StatsGridProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <div className={clsx("grid grid-cols-1 gap-8", gridCols[columns], className)}>
      {stats.map((stat, index) => (
        <div key={index} className="text-center">
          <div className="text-4xl md:text-5xl font-bold text-white mb-2">
            {stat.value}
            {stat.suffix && (
              <span className="text-accent-500">{stat.suffix}</span>
            )}
          </div>
          <div className="text-dark-400 text-sm">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
