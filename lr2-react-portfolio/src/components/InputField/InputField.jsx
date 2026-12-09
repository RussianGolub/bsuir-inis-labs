import { useState } from 'react';

export default function InputField({ label, name, type = 'text', placeholder, initialValue = '', onChange, error }) {
  const [value, setValue] = useState(initialValue);
  const control = {
    id: 'contact-' + name, name, placeholder, value,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? 'contact-' + name + '-error' : undefined,
    className: 'form-control' + (error ? ' is-invalid' : ''),
    onChange(event) {
      setValue(event.target.value);
      onChange?.(event.target.value);
    },
  };

  return (
    <div className="form-label">
      <label className="d-block mb-1" htmlFor={control.id}>{label}</label>
      {type === 'textarea' ? <textarea {...control} rows={5} /> : <input {...control} type={type} />}
      {error && <span id={control.id + "-error"} className="invalid-feedback">{error}</span>}
    </div>
  );
}

