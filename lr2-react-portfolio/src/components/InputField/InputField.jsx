import { useState } from 'react';
import PropTypes from 'prop-types';
import styles from './InputField.module.css';

function InputField({
  label,
  name,
  type = 'text',
  placeholder,
  initialValue = '',
  onChange,
  error,
}) {
  // Значение поля хранится в собственном состоянии компонента (useState)
  const [value, setValue] = useState(initialValue);
  const [focused, setFocused] = useState(false);

  const fieldClass = error
    ? `${styles.field} ${styles.fieldError}`
    : focused
      ? `${styles.field} ${styles.fieldFocused}`
      : styles.field;

  const handleChange = (event) => {
    const newValue = event.target.value;
    setValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
  };

  return (
    <label className={styles.wrapper}>
      <span className={styles.label}>{label}</span>
      {type === 'textarea' ? (
        <textarea
          name={name}
          className={`${fieldClass} ${styles.textarea}`}
          placeholder={placeholder}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={handleChange}
          rows={5}
        />
      ) : (
        <input
          name={name}
          type={type}
          className={fieldClass}
          placeholder={placeholder}
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={handleChange}
        />
      )}
      {error && <span className={styles.errorMessage}>{error}</span>}
    </label>
  );
}

InputField.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  type: PropTypes.oneOf(['text', 'email', 'textarea']),
  placeholder: PropTypes.string,
  initialValue: PropTypes.string,
  onChange: PropTypes.func,
  error: PropTypes.string,
};

export default InputField;
