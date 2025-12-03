import PropTypes from "prop-types";

export const Button = ({ children, onClick, variant }) => {
  return (
    <button 
      className={`btn ${variant}`} 
      onClick={onClick}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(["primary", "danger", "default"]),
};

Button.defaultProps = {
  variant: "default",
  onClick: () => {},
};
