import { Pokemon, getPokemonSprite } from "@/lib/api";
import { TypeBadge } from "./TypeBadge";
import { StatsGrid } from "./StatBar";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X, Ruler, Weight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PokemonModalProps {
  pokemon: Pokemon | null;
  open: boolean;
  onClose: () => void;
}

export function PokemonModal({ pokemon, open, onClose }: PokemonModalProps) {
  if (!pokemon) return null;

  const spriteUrl = getPokemonSprite(pokemon);

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-2xl p-0 bg-card border-primary/30 overflow-hidden">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              {/* Header with gradient */}
              <div className="relative h-48 bg-gradient-to-br from-primary/20 via-secondary/10 to-accent/10">
                {/* Scanlines */}
                <div className="absolute inset-0 scanlines opacity-30" />
                
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 z-20 p-2 rounded-full bg-background/50 backdrop-blur-sm text-foreground hover:bg-background/80 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Pokemon ID */}
                <div className="absolute top-4 left-4">
                  <span className="font-mono text-2xl font-bold text-primary text-glow-cyan">
                    #{String(pokemon.id).padStart(3, "0")}
                  </span>
                </div>

                {/* Pokemon Image */}
                <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="relative"
                  >
                    <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full" />
                    <img
                      src={spriteUrl}
                      alt={pokemon.name}
                      className="relative w-40 h-40 object-contain drop-shadow-2xl animate-float"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Content */}
              <div className="pt-20 px-6 pb-6 space-y-6">
                {/* Name and types */}
                <div className="text-center space-y-3">
                  <h2 className="font-display text-3xl capitalize text-foreground text-glow-cyan">
                    {pokemon.name}
                  </h2>
                  <div className="flex justify-center gap-2">
                    {pokemon.types.map((type) => (
                      <TypeBadge key={type} type={type} size="lg" />
                    ))}
                  </div>
                </div>

                {/* Description */}
                <p className="text-center text-muted-foreground font-body leading-relaxed max-w-md mx-auto">
                  {pokemon.description}
                </p>

                {/* Physical stats */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Ruler className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-mono uppercase">Height</p>
                      <p className="font-display text-lg text-foreground">
                        {(pokemon.height / 10).toFixed(1)}m
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary/10 rounded-lg">
                      <Weight className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-mono uppercase">Weight</p>
                      <p className="font-display text-lg text-foreground">
                        {(pokemon.weight / 10).toFixed(1)}kg
                      </p>
                    </div>
                  </div>
                </div>

                {/* Abilities */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-accent" />
                    <h3 className="font-display text-sm uppercase tracking-wider text-muted-foreground">
                      Abilities
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {pokemon.abilities.map((ability) => (
                      <span
                        key={ability}
                        className="px-3 py-1 bg-muted rounded-full text-sm font-body capitalize text-foreground"
                      >
                        {ability.replace("-", " ")}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="space-y-3">
                  <h3 className="font-display text-sm uppercase tracking-wider text-muted-foreground">
                    Base Stats
                  </h3>
                  <StatsGrid stats={pokemon.stats} />
                </div>

                {/* Total stats */}
                <div className="flex justify-between items-center p-3 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-lg">
                  <span className="font-display text-sm uppercase tracking-wider text-muted-foreground">
                    Total
                  </span>
                  <span className="font-display text-2xl text-primary text-glow-cyan">
                    {Object.values(pokemon.stats).reduce((a, b) => a + b, 0)}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
