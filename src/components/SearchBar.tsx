import { useState } from "react";
import { Search, Sparkles, FileText, Blend } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  onSearch: (query: string, searchType: "text" | "semantic" | "hybrid") => void;
  isLoading?: boolean;
}

type SearchType = "text" | "semantic" | "hybrid";

const searchTypeInfo: Record<SearchType, { icon: React.ReactNode; label: string; description: string }> = {
  text: {
    icon: <FileText className="w-4 h-4" />,
    label: "Text",
    description: "Exact keyword matching",
  },
  semantic: {
    icon: <Sparkles className="w-4 h-4" />,
    label: "AI",
    description: "Meaning-based search",
  },
  hybrid: {
    icon: <Blend className="w-4 h-4" />,
    label: "Hybrid",
    description: "Combined search",
  },
};

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [searchType, setSearchType] = useState<SearchType>("text");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, searchType);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto space-y-4">
      {/* Main search input */}
      <div className="relative group">
        {/* Glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
        
        <div className="relative flex items-center bg-card rounded-xl border border-border overflow-hidden">
          <div className="pl-4 text-muted-foreground">
            <Search className="w-5 h-5" />
          </div>
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Pokémon by name, type, or description..."
            className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-lg h-14 placeholder:text-muted-foreground/50"
          />
          <Button
            type="submit"
            variant="neon"
            size="lg"
            disabled={isLoading}
            className="m-2 rounded-lg"
          >
            {isLoading ? (
              <span className="animate-pulse">Searching...</span>
            ) : (
              "Search"
            )}
          </Button>
        </div>
      </div>

      {/* Search type selector */}
      <div className="flex justify-center gap-2">
        {(Object.keys(searchTypeInfo) as SearchType[]).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setSearchType(type)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm transition-all duration-300",
              searchType === type
                ? "bg-primary/20 text-primary border border-primary/50 shadow-[0_0_15px_hsl(var(--primary)/0.3)]"
                : "bg-muted/30 text-muted-foreground border border-transparent hover:bg-muted/50 hover:text-foreground"
            )}
          >
            {searchTypeInfo[type].icon}
            <span className="font-semibold">{searchTypeInfo[type].label}</span>
          </button>
        ))}
      </div>

      {/* Search type description */}
      <p className="text-center text-xs text-muted-foreground font-mono">
        {searchTypeInfo[searchType].description}
      </p>
    </form>
  );
}
