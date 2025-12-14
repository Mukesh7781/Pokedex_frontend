import { cn } from "@/lib/utils";

interface StatBarProps {
  label: string;
  value: number;
  maxValue?: number;
  color?: "cyan" | "pink" | "yellow" | "green" | "blue" | "red";
}

const colorMap = {
  cyan: "bg-primary",
  pink: "bg-secondary",
  yellow: "bg-accent",
  green: "bg-pokemon-grass",
  blue: "bg-pokemon-water",
  red: "bg-pokemon-fire",
};

const glowMap = {
  cyan: "shadow-[0_0_10px_hsl(var(--primary)/0.5)]",
  pink: "shadow-[0_0_10px_hsl(var(--secondary)/0.5)]",
  yellow: "shadow-[0_0_10px_hsl(var(--accent)/0.5)]",
  green: "shadow-[0_0_10px_hsl(var(--type-grass)/0.5)]",
  blue: "shadow-[0_0_10px_hsl(var(--type-water)/0.5)]",
  red: "shadow-[0_0_10px_hsl(var(--type-fire)/0.5)]",
};

export function StatBar({ label, value, maxValue = 255, color = "cyan" }: StatBarProps) {
  const percentage = Math.min((value / maxValue) * 100, 100);

  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-xs font-mono uppercase text-muted-foreground tracking-wider">
          {label}
        </span>
        <span className="text-sm font-display text-foreground">{value}</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500 ease-out",
            colorMap[color],
            glowMap[color]
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export function StatsGrid({ stats }: { stats: {
  hp: number;
  attack: number;
  defense: number;
  "special-attack": number;
  "special-defense": number;
  speed: number;
}}) {
  return (
    <div className="grid gap-3">
      <StatBar label="HP" value={stats.hp} color="red" />
      <StatBar label="Attack" value={stats.attack} color="yellow" />
      <StatBar label="Defense" value={stats.defense} color="blue" />
      <StatBar label="Sp. Attack" value={stats["special-attack"]} color="pink" />
      <StatBar label="Sp. Defense" value={stats["special-defense"]} color="green" />
      <StatBar label="Speed" value={stats.speed} color="cyan" />
    </div>
  );
}
