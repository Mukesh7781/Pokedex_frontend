// Mock data for development/demo when API is not available
import type { Pokemon, SearchResponse } from "./api";

export const mockPokemon: Pokemon[] = [
  {
    id: 1,
    name: "bulbasaur",
    height: 7,
    weight: 69,
    types: ["grass", "poison"],
    abilities: ["overgrow", "chlorophyll"],
    stats: { hp: 45, attack: 49, defense: 49, "special-attack": 65, "special-defense": 65, speed: 45 },
    description: "A strange seed was planted on its back at birth. The plant sprouts and grows with this Pokémon.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png" }
  },
  {
    id: 4,
    name: "charmander",
    height: 6,
    weight: 85,
    types: ["fire"],
    abilities: ["blaze", "solar-power"],
    stats: { hp: 39, attack: 52, defense: 43, "special-attack": 60, "special-defense": 50, speed: 65 },
    description: "Obviously prefers hot places. When it rains, steam is said to spout from the tip of its tail.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png" }
  },
  {
    id: 7,
    name: "squirtle",
    height: 5,
    weight: 90,
    types: ["water"],
    abilities: ["torrent", "rain-dish"],
    stats: { hp: 44, attack: 48, defense: 65, "special-attack": 50, "special-defense": 64, speed: 43 },
    description: "After birth, its back swells and hardens into a shell. Powerfully sprays foam from its mouth.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/7.png" }
  },
  {
    id: 25,
    name: "pikachu",
    height: 4,
    weight: 60,
    types: ["electric"],
    abilities: ["static", "lightning-rod"],
    stats: { hp: 35, attack: 55, defense: 40, "special-attack": 50, "special-defense": 50, speed: 90 },
    description: "When several of these Pokémon gather, their electricity could build and cause lightning storms.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" }
  },
  {
    id: 6,
    name: "charizard",
    height: 17,
    weight: 905,
    types: ["fire", "flying"],
    abilities: ["blaze", "solar-power"],
    stats: { hp: 78, attack: 84, defense: 78, "special-attack": 109, "special-defense": 85, speed: 100 },
    description: "Spits fire that is hot enough to melt boulders. Known to cause forest fires unintentionally.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png" }
  },
  {
    id: 150,
    name: "mewtwo",
    height: 20,
    weight: 1220,
    types: ["psychic"],
    abilities: ["pressure", "unnerve"],
    stats: { hp: 106, attack: 110, defense: 90, "special-attack": 154, "special-defense": 90, speed: 130 },
    description: "It was created by a scientist after years of horrific gene splicing and DNA engineering experiments.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/150.png" }
  },
  {
    id: 94,
    name: "gengar",
    height: 15,
    weight: 405,
    types: ["ghost", "poison"],
    abilities: ["cursed-body"],
    stats: { hp: 60, attack: 65, defense: 60, "special-attack": 130, "special-defense": 75, speed: 110 },
    description: "Under a full moon, this Pokémon likes to mimic the shadows of people and laugh at their fright.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/94.png" }
  },
  {
    id: 149,
    name: "dragonite",
    height: 22,
    weight: 2100,
    types: ["dragon", "flying"],
    abilities: ["inner-focus", "multiscale"],
    stats: { hp: 91, attack: 134, defense: 95, "special-attack": 100, "special-defense": 100, speed: 80 },
    description: "An extremely rarely seen marine Pokémon. Its intelligence is said to match that of humans.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/149.png" }
  },
  {
    id: 143,
    name: "snorlax",
    height: 21,
    weight: 4600,
    types: ["normal"],
    abilities: ["immunity", "thick-fat", "gluttony"],
    stats: { hp: 160, attack: 110, defense: 65, "special-attack": 65, "special-defense": 110, speed: 30 },
    description: "Very lazy. Just eats and sleeps. As its rotund bulk builds, it becomes steadily more slothful.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/143.png" }
  },
  {
    id: 131,
    name: "lapras",
    height: 25,
    weight: 2200,
    types: ["water", "ice"],
    abilities: ["water-absorb", "shell-armor", "hydration"],
    stats: { hp: 130, attack: 85, defense: 80, "special-attack": 85, "special-defense": 95, speed: 60 },
    description: "A Pokémon that has been overhunted almost to extinction. It can ferry people across the water.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/131.png" }
  },
  {
    id: 658,
    name: "greninja",
    height: 15,
    weight: 400,
    types: ["water", "dark"],
    abilities: ["torrent", "protean", "battle-bond"],
    stats: { hp: 72, attack: 95, defense: 67, "special-attack": 103, "special-defense": 71, speed: 122 },
    description: "It creates throwing stars out of compressed water. When it spins them and throws them at high speed, these stars can split metal in two.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/658.png" }
  },
  {
    id: 448,
    name: "lucario",
    height: 12,
    weight: 540,
    types: ["fighting", "steel"],
    abilities: ["steadfast", "inner-focus", "justified"],
    stats: { hp: 70, attack: 110, defense: 70, "special-attack": 115, "special-defense": 70, speed: 90 },
    description: "It has the ability to sense the Auras of all things. It understands human speech.",
    sprites: { front_default: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/448.png" }
  },
];

export const mockTypes = [
  "normal", "fire", "water", "electric", "grass", "ice",
  "fighting", "poison", "ground", "flying", "psychic", "bug",
  "rock", "ghost", "dragon", "dark", "steel", "fairy"
];

export function getMockSearchResponse(query: string, types: string[]): SearchResponse {
  let filtered = [...mockPokemon];
  
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.includes(q) || 
      p.types.some(t => t.includes(q)) ||
      p.description.toLowerCase().includes(q)
    );
  }
  
  if (types.length > 0) {
    filtered = filtered.filter(p => 
      p.types.some(t => types.includes(t))
    );
  }
  
  return {
    total: filtered.length,
    results: filtered,
    page: 1,
    total_pages: 1,
    search_type: "text"
  };
}
