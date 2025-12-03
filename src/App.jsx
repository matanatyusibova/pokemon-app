import { useState } from "react";
import { pokemonList } from "./components/data/pokemonList";
import { AddPokemonButtons } from "./components/pokemon/AddPokemonButtons";
import { TeamList } from "./components/pokemon/TeamList";

function App() {
  const [team, setTeam] = useState([]);

  const addPokemonToTeam = (pokemon) => {
    const exists = team.find((p) => p.id === pokemon.id);
    if (exists) return;

    setTeam([...team, { ...pokemon, count: 1 }]);
  };

  const deletePokemon = (id) => {
    setTeam(team.filter((p) => p.id !== id));
  };

  const increment = (id) => {
    setTeam(
      team.map((p) =>
        p.id === id ? { ...p, count: p.count + 1 } : p
      )
    );
  };

  const decrement = (id) => {
    setTeam(
      team.map((p) =>
        p.id === id && p.count > 1
          ? { ...p, count: p.count - 1 }
          : p
      )
    );
  };

  const total = team.reduce((s, p) => s + p.count, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Pokémon Team Manager</h1>
      <h3>Total Pokémon: {total}</h3>

      <AddPokemonButtons pokemonList={pokemonList} onAdd={addPokemonToTeam} />

      <hr />

      <TeamList 
        team={team}
        onDelete={deletePokemon}
        onIncrement={increment}
        onDecrement={decrement}
      />
    </div>
  );
}

export default App;

