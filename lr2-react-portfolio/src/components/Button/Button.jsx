import PropTypes from 'prop-types';
import styles from './Button.module.css';

function Button({ children, variant = 'primary', type = 'button', onClick }) {
  const buttonClass =
    variant === 'secondary' ? styles.buttonSecondary : styles.buttonPrimary;

  return (
    <button
      type={type}
      className={`${styles.button} ${buttonClass}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary']),
  type: PropTypes.oneOf(['button', 'submit']),
  onClick: PropTypes.func,
};

export default Button;
