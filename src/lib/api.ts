// Pokemon API types and client

export interface PokemonStats {
  hp: number;
  attack: number;
  defense: number;
  "special-attack": number;
  "special-defense": number;
  speed: number;
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: string[];
  abilities: string[];
  stats: PokemonStats;
  description: string;
  sprites: {
    front_default?: string;
    front_shiny?: string;
    other?: {
      "official-artwork"?: {
        front_default?: string;
        front_shiny?: string;
      };
      dream_world?: {
        front_default?: string;
      };
    };
  };
  similarity_score?: number;
}

export interface SearchFilters {
  types?: string[];
  abilities?: string[];
  min_hp?: number;
  max_hp?: number;
  min_attack?: number;
  max_attack?: number;
  min_defense?: number;
  max_defense?: number;
  min_speed?: number;
  max_speed?: number;
}

export interface SearchRequest {
  query?: string;
  search_type: "text" | "semantic" | "hybrid";
  filters?: SearchFilters;
  sort_by?: string;
  sort_order?: "asc" | "desc";
  limit?: number;
  offset?: number;
}

export interface SearchResponse {
  total: number;
  results: Pokemon[];
  page: number;
  total_pages: number;
  search_type: string;
}

export interface PaginatedResponse {
  total: number;
  results: Pokemon[];
  page: number;
  total_pages: number;
}

export interface StatRange {
  min: number;
  max: number;
  avg: number;
}

export interface StatsSummary {
  hp: StatRange;
  attack: StatRange;
  defense: StatRange;
  speed: StatRange;
  weight: StatRange;
  height: StatRange;
}

// API Base URL - Change this to your FastAPI backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

class PokemonAPI {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  async search(request: SearchRequest): Promise<SearchResponse> {
    const response = await fetch(`${this.baseUrl}/api/search`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    
    if (!response.ok) {
      const error: Error & { status?: number } = new Error(`Search failed: ${response.statusText}`);
      error.status = response.status;
      throw error;
    }
    
    return response.json();
  }

  async getPokemonById(id: number): Promise<Pokemon> {
    const response = await fetch(`${this.baseUrl}/api/pokemon/${id}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon: ${response.statusText}`);
    }
    
    return response.json();
  }

  async getAllPokemon(params: {
    limit?: number;
    offset?: number;
    sort_by?: string;
    sort_order?: "asc" | "desc";
  } = {}): Promise<PaginatedResponse> {
    const searchParams = new URLSearchParams();
    if (params.limit) searchParams.set("limit", String(params.limit));
    if (params.offset) searchParams.set("offset", String(params.offset));
    if (params.sort_by) searchParams.set("sort_by", params.sort_by);
    if (params.sort_order) searchParams.set("sort_order", params.sort_order);

    const response = await fetch(`${this.baseUrl}/api/pokemon?${searchParams}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon: ${response.statusText}`);
    }
    
    return response.json();
  }

  async getAllPokemonFull(pageSize: number = 100): Promise<Pokemon[]> {
    // Backend caps limit at 100; clamp to avoid validation errors.
    const size = Math.min(Math.max(pageSize, 1), 100);
    let offset = 0;
    let total = Infinity;
    const all: Pokemon[] = [];

    while (offset < total) {
      const page = await this.getAllPokemon({ limit: size, offset });
      all.push(...page.results);
      total = page.total;
      offset += size;
      if (page.results.length === 0) break; // safety to avoid infinite loop on unexpected responses
    }

    return all;
  }

  async getTypes(): Promise<string[]> {
    const response = await fetch(`${this.baseUrl}/api/types`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch types: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.types;
  }

  async getAbilities(): Promise<string[]> {
    const response = await fetch(`${this.baseUrl}/api/abilities`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch abilities: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.abilities;
  }

  async getStats(): Promise<StatsSummary> {
    const response = await fetch(`${this.baseUrl}/api/stats/summary`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch stats: ${response.statusText}`);
    }
    
    return response.json();
  }
}

export const pokemonApi = new PokemonAPI();

// Helper to get Pokemon sprite URL
export function getPokemonSprite(pokemon: Pokemon): string {
  return (
    pokemon.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon.sprites?.other?.dream_world?.front_default ||
    pokemon.sprites?.front_default ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`
  );
}

// Helper to get type color class
export function getTypeColorClass(type: string): string {
  const typeMap: Record<string, string> = {
    normal: "bg-pokemon-normal",
    fire: "bg-pokemon-fire",
    water: "bg-pokemon-water",
    electric: "bg-pokemon-electric",
    grass: "bg-pokemon-grass",
    ice: "bg-pokemon-ice",
    fighting: "bg-pokemon-fighting",
    poison: "bg-pokemon-poison",
    ground: "bg-pokemon-ground",
    flying: "bg-pokemon-flying",
    psychic: "bg-pokemon-psychic",
    bug: "bg-pokemon-bug",
    rock: "bg-pokemon-rock",
    ghost: "bg-pokemon-ghost",
    dragon: "bg-pokemon-dragon",
    dark: "bg-pokemon-dark",
    steel: "bg-pokemon-steel",
    fairy: "bg-pokemon-fairy",
  };
  return typeMap[type.toLowerCase()] || "bg-muted";
}
