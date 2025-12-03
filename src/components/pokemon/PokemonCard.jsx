import PropTypes from "prop-types";
import { Card } from "../ui/Card";
import { Image } from "../ui/Image";
import { Button } from "../ui/Button";
import { Counter } from "../ui/Counter";

export const PokemonCard = ({ pokemon, onDelete, onIncrement, onDecrement }) => {
  const imgUrl = `https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${String(
    pokemon.id
  ).padStart(3, "0")}.png`;

  return (
    <Card>
      <Image src={imgUrl} alt={pokemon.name} />
      <h3>{pokemon.name}</h3>
      <p>Type: {pokemon.type}</p>

      <Counter 
        count={pokemon.count}
        onIncrement={() => onIncrement(pokemon.id)}
        onDecrement={() => onDecrement(pokemon.id)}
      />

      <Button 
        variant="danger"
        onClick={() => onDelete(pokemon.id)}
      >
        Delete
      </Button>
    </Card>
  );
};

PokemonCard.propTypes = {
  pokemon: PropTypes.object.isRequired,
  onDelete: PropTypes.func.isRequired,
  onIncrement: PropTypes.func.isRequired,
  onDecrement: PropTypes.func.isRequired,
};
