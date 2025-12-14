import { useState, useCallback, useMemo, useEffect } from "react";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { TypeFilter } from "@/components/TypeFilter";
import { PokemonCard } from "@/components/PokemonCard";
import { PokemonModal } from "@/components/PokemonModal";
import { LoadingGrid } from "@/components/LoadingSpinner";
import { mockPokemon, mockTypes, getMockSearchResponse } from "@/lib/mockData";
import { pokemonApi, type Pokemon } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { AlertCircle, Database, Wifi, WifiOff } from "lucide-react";

export default function Index() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [availableTypes, setAvailableTypes] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [totalResults, setTotalResults] = useState(0);
  const [isUsingMock, setIsUsingMock] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [types, allPokemon] = await Promise.all([
          pokemonApi.getTypes(),
          pokemonApi.getAllPokemonFull(100),
        ]);

        setAvailableTypes(types);
        setPokemon(allPokemon);
        setTotalResults(allPokemon.length);
        setIsConnected(true);
        setIsUsingMock(false);
      } catch (error) {
        setAvailableTypes(mockTypes);
        setPokemon(mockPokemon);
        setTotalResults(mockPokemon.length);
        setIsConnected(false);
        setIsUsingMock(true);

        toast({
          title: "Using demo data",
          description: "API not available. Showing sample Pokemon.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [toast]);

  const handleSearch = useCallback(
    async (query: string, searchType: "text" | "semantic" | "hybrid") => {
      setIsLoading(true);
      const requestedType = searchType;

      const runSearch = async (type: "text" | "semantic" | "hybrid") => {
        const response = await pokemonApi.search({
          query: query || undefined,
          search_type: type,
          filters: selectedTypes.length > 0 ? { types: selectedTypes } : undefined,
          limit: 100,
          offset: 0,
        });
        return { response, usedType: type };
      };

      try {
        const { response, usedType } = await runSearch(requestedType);

        setPokemon(response.results);
        setTotalResults(response.total);
        setIsConnected(true);
        setIsUsingMock(false);

        toast({
          title: "Search complete",
          description: `Found ${response.total} Pokemon using ${usedType} search`,
        });
      } catch (error: any) {
        if (error?.status === 501 && requestedType !== "text") {
          try {
            const { response } = await runSearch("text");
            setPokemon(response.results);
            setTotalResults(response.total);
            setIsConnected(true);
            setIsUsingMock(false);

            toast({
              title: "Semantic search unavailable",
              description: "Fell back to text search.",
              variant: "destructive",
            });
            return;
          } catch (fallbackError) {
            // fall through to mock
          }
        }

        const mockResponse = getMockSearchResponse(query, selectedTypes);
        setPokemon(mockResponse.results);
        setTotalResults(mockResponse.total);
        setIsConnected(false);
        setIsUsingMock(true);

        toast({
          title: "Using demo data",
          description: "API not available. Showing sample Pokemon.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    },
    [selectedTypes, toast]
  );

  const handleTypeToggle = useCallback((type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  }, []);

  const handleClearTypes = useCallback(() => {
    setSelectedTypes([]);
  }, []);

  // Filter pokemon by selected types (client-side for demo)
  const filteredPokemon = useMemo(() => {
    if (selectedTypes.length === 0) return pokemon;
    return pokemon.filter((p) => p.types.some((t) => selectedTypes.includes(t)));
  }, [pokemon, selectedTypes]);

  return (
    <div className="min-h-screen bg-background">
      {/* Ambient background */}
      <div className="fixed inset-0 bg-cyber-grid bg-[size:100px_100px] opacity-5 pointer-events-none" />
      
      <div className="relative container mx-auto px-4 pb-16">
        <Header />

        {/* Connection status */}
        <div className="flex justify-center mb-6">
          <div
            className={`
            flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono
            ${isConnected === true 
              ? "bg-pokemon-grass/20 text-pokemon-grass border border-pokemon-grass/30" 
              : isConnected === false 
              ? "bg-pokemon-fire/20 text-pokemon-fire border border-pokemon-fire/30"
              : "bg-muted text-muted-foreground border border-border"
            }
          `}
          >
            {isConnected === true ? (
              <>
                <Wifi className="w-3 h-3" />
                <span>Connected to API</span>
              </>
            ) : isConnected === false ? (
              <>
                <WifiOff className="w-3 h-3" />
                <span>{isUsingMock ? "Demo Mode" : "Offline"}</span>
              </>
            ) : (
              <>
                <Database className="w-3 h-3 animate-pulse" />
                <span>Checking connection...</span>
              </>
            )}
          </div>
        </div>

        {/* Search section */}
        <section className="space-y-8 mb-12">
          <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          
          <div className="max-w-4xl mx-auto">
            <TypeFilter
              types={availableTypes.length > 0 ? availableTypes : mockTypes}
              selectedTypes={selectedTypes}
              onToggle={handleTypeToggle}
              onClear={handleClearTypes}
            />
          </div>
        </section>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-lg">
            <span className="text-muted-foreground">Results:</span>{" "}
            <span className="text-primary">{filteredPokemon.length}</span>
            {selectedTypes.length > 0 && (
              <span className="text-muted-foreground text-sm ml-2">
                (filtered from {totalResults})
              </span>
            )}
          </h2>
        </div>

        {/* Pokemon grid */}
        {isLoading ? (
          <LoadingGrid />
        ) : filteredPokemon.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPokemon.map((p, index) => (
              <PokemonCard
                key={p.id}
                pokemon={p}
                index={index}
                onClick={() => setSelectedPokemon(p)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <AlertCircle className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="font-display text-xl text-foreground mb-2">
              No Pokemon Found
            </h3>
            <p className="text-muted-foreground max-w-md">
              Try adjusting your search query or filters to find what you're looking for.
            </p>
          </div>
        )}

        {/* Pokemon detail modal */}
        <PokemonModal
          pokemon={selectedPokemon}
          open={!!selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8 text-center">
        <p className="text-sm text-muted-foreground font-mono">
          <span className="text-primary">dex</span>
          {" // "}
          Powered by{" "}
          <a 
            href="https://pokeapi.co" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-secondary hover:text-secondary/80 transition-colors"
          >
            PokeAPI
          </a>
        </p>
      </footer>
    </div>
  );
}
