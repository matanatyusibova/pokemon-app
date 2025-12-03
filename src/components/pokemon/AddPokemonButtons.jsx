import PropTypes from "prop-types";
import { Button } from "../ui/Button";

export const AddPokemonButtons = ({ pokemonList, onAdd }) => {
  return (
    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
      {pokemonList.map((p) => (
        <Button key={p.id} onClick={() => onAdd(p)} variant="primary">
          Add {p.name}
        </Button>
      ))}
    </div>
  );
};

AddPokemonButtons.propTypes = {
  pokemonList: PropTypes.array.isRequired,
  onAdd: PropTypes.func.isRequired,
};
