import { useState } from 'react';

export default function InputField({ label, name, type = 'text', placeholder, initialValue = '', onChange, error }) {
  const [value, setValue] = useState(initialValue);
  const control = {
    name, placeholder, value,
    className: 'form-control' + (error ? ' is-invalid' : ''),
    onChange(event) {
      setValue(event.target.value);
      onChange?.(event.target.value);
    },
  };

  return (
    <label className="form-label d-block">
      <span>{label}</span>
      {type === 'textarea' ? <textarea {...control} rows={5} /> : <input {...control} type={type} />}
      {error && <span className="invalid-feedback">{error}</span>}
    </label>
  );
}
