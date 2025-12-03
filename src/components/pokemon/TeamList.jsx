import PropTypes from "prop-types";
import { PokemonCard } from "../pokemon/PokemonCard";

export const TeamList = ({ team, onDelete, onIncrement, onDecrement }) => {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
      {team.map((p) => (
        <PokemonCard 
          key={p.id}
          pokemon={p}
          onDelete={onDelete}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
        />
      ))}
    </div>
  );
};

TeamList.propTypes = {
  team: PropTypes.array.isRequired,
  onDelete: PropTypes.func.isRequired,
  onIncrement: PropTypes.func.isRequired,
  onDecrement: PropTypes.func.isRequired,
};
