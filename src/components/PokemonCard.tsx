import { Pokemon, getPokemonSprite } from "@/lib/api";
import { TypeBadge } from "./TypeBadge";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PokemonCardProps {
  pokemon: Pokemon;
  onClick: () => void;
  index?: number;
}

export function PokemonCard({ pokemon, onClick, index = 0 }: PokemonCardProps) {
  const spriteUrl = getPokemonSprite(pokemon);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onClick={onClick}
      className={cn(
        "group relative cursor-pointer rounded-xl overflow-hidden",
        "bg-card border border-border/50",
        "transition-all duration-300",
        "hover:border-primary/50 hover:shadow-[0_0_30px_hsl(var(--primary)/0.2)]",
        "hover:scale-[1.02]"
      )}
    >
      {/* Scanline overlay */}
      <div className="absolute inset-0 scanlines opacity-50 pointer-events-none" />
      
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* ID Badge */}
      <div className="absolute top-3 right-3 z-10">
        <span className="font-mono text-xs text-muted-foreground bg-background/80 px-2 py-1 rounded">
          #{String(pokemon.id).padStart(3, "0")}
        </span>
      </div>

      {/* Pokemon Image */}
      <div className="relative pt-6 px-6 flex justify-center">
        <div className="relative w-32 h-32 group-hover:scale-110 transition-transform duration-500">
          {/* Glow effect behind image */}
          <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <img
            src={spriteUrl}
            alt={pokemon.name}
            className="relative w-full h-full object-contain drop-shadow-2xl"
            loading="lazy"
          />
        </div>
      </div>

      {/* Info */}
      <div className="p-4 space-y-3">
        <h3 className="font-display text-lg capitalize text-foreground group-hover:text-primary transition-colors">
          {pokemon.name}
        </h3>
        
        <div className="flex flex-wrap gap-2">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} size="sm" />
          ))}
        </div>

        {/* Quick stats preview */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border/50">
          <div className="text-center">
            <p className="text-xs text-muted-foreground font-mono">HP</p>
            <p className="text-sm font-display text-primary">{pokemon.stats.hp}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground font-mono">ATK</p>
            <p className="text-sm font-display text-secondary">{pokemon.stats.attack}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground font-mono">SPD</p>
            <p className="text-sm font-display text-accent">{pokemon.stats.speed}</p>
          </div>
        </div>
      </div>

      {/* Cyber corner accents */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.article>
  );
}
