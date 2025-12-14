import { cn } from "@/lib/utils";

interface TypeBadgeProps {
  type: string;
  selected?: boolean;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
}

const typeColors: Record<string, { bg: string; glow: string }> = {
  normal: { bg: "bg-pokemon-normal", glow: "shadow-[0_0_10px_hsl(var(--type-normal)/0.5)]" },
  fire: { bg: "bg-pokemon-fire", glow: "shadow-[0_0_10px_hsl(var(--type-fire)/0.5)]" },
  water: { bg: "bg-pokemon-water", glow: "shadow-[0_0_10px_hsl(var(--type-water)/0.5)]" },
  electric: { bg: "bg-pokemon-electric", glow: "shadow-[0_0_10px_hsl(var(--type-electric)/0.5)]" },
  grass: { bg: "bg-pokemon-grass", glow: "shadow-[0_0_10px_hsl(var(--type-grass)/0.5)]" },
  ice: { bg: "bg-pokemon-ice", glow: "shadow-[0_0_10px_hsl(var(--type-ice)/0.5)]" },
  fighting: { bg: "bg-pokemon-fighting", glow: "shadow-[0_0_10px_hsl(var(--type-fighting)/0.5)]" },
  poison: { bg: "bg-pokemon-poison", glow: "shadow-[0_0_10px_hsl(var(--type-poison)/0.5)]" },
  ground: { bg: "bg-pokemon-ground", glow: "shadow-[0_0_10px_hsl(var(--type-ground)/0.5)]" },
  flying: { bg: "bg-pokemon-flying", glow: "shadow-[0_0_10px_hsl(var(--type-flying)/0.5)]" },
  psychic: { bg: "bg-pokemon-psychic", glow: "shadow-[0_0_10px_hsl(var(--type-psychic)/0.5)]" },
  bug: { bg: "bg-pokemon-bug", glow: "shadow-[0_0_10px_hsl(var(--type-bug)/0.5)]" },
  rock: { bg: "bg-pokemon-rock", glow: "shadow-[0_0_10px_hsl(var(--type-rock)/0.5)]" },
  ghost: { bg: "bg-pokemon-ghost", glow: "shadow-[0_0_10px_hsl(var(--type-ghost)/0.5)]" },
  dragon: { bg: "bg-pokemon-dragon", glow: "shadow-[0_0_10px_hsl(var(--type-dragon)/0.5)]" },
  dark: { bg: "bg-pokemon-dark", glow: "shadow-[0_0_10px_hsl(var(--type-dark)/0.5)]" },
  steel: { bg: "bg-pokemon-steel", glow: "shadow-[0_0_10px_hsl(var(--type-steel)/0.5)]" },
  fairy: { bg: "bg-pokemon-fairy", glow: "shadow-[0_0_10px_hsl(var(--type-fairy)/0.5)]" },
};

export function TypeBadge({ type, selected, onClick, size = "md" }: TypeBadgeProps) {
  const colors = typeColors[type.toLowerCase()] || { bg: "bg-muted", glow: "" };
  
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-1.5 text-base",
  };

  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full font-display uppercase tracking-wider transition-all duration-300",
        colors.bg,
        sizeClasses[size],
        onClick && "cursor-pointer hover:scale-105",
        selected && [colors.glow, "ring-2 ring-foreground/50"],
        !selected && onClick && "opacity-60 hover:opacity-100",
        "text-background font-semibold"
      )}
    >
      {type}
    </button>
  );
}
