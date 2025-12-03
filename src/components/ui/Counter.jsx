import PropTypes from "prop-types";
import { Button } from "../ui/Button";

export const Counter = ({ count, onDecrement, onIncrement }) => {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <Button onClick={onDecrement}>-</Button>
      <span>{count}</span>
      <Button onClick={onIncrement}>+</Button>
    </div>
  );
};

Counter.propTypes = {
  count: PropTypes.number.isRequired,
  onDecrement: PropTypes.func.isRequired,
  onIncrement: PropTypes.func.isRequired,
};
