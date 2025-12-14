import { TypeBadge } from "./TypeBadge";
import { cn } from "@/lib/utils";

interface TypeFilterProps {
  types: string[];
  selectedTypes: string[];
  onToggle: (type: string) => void;
  onClear: () => void;
}

export function TypeFilter({ types, selectedTypes, onToggle, onClear }: TypeFilterProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-sm uppercase tracking-wider text-muted-foreground">
          Filter by Type
        </h3>
        {selectedTypes.length > 0 && (
          <button
            onClick={onClear}
            className="text-xs font-mono text-primary hover:text-primary/80 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {types.map((type) => (
          <TypeBadge
            key={type}
            type={type}
            selected={selectedTypes.includes(type)}
            onClick={() => onToggle(type)}
            size="sm"
          />
        ))}
      </div>
    </div>
  );
}
