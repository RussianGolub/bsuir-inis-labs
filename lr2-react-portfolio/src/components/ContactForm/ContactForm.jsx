import { validateEmail } from '../../data/validateEmail';
import { useContactStore } from '../../store/useContactStore';
import { useState } from 'react';
import InputField from '../InputField/InputField';
import Button from '../Button/Button';
import styles from './ContactForm.module.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [formKey, setFormKey] = useState(0);

  const status = useContactStore(state => state.status);
  const submit = useContactStore(state => state.submit);
  const reset = useContactStore(state => state.reset);

  const handleChange = (fieldName) => (value) => {
    reset();
    setForm((prevForm) => ({ ...prevForm, [fieldName]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Пожалуйста, укажите имя';
    }
    if (!validateEmail(form.email)) {
      nextErrors.email = 'Укажите корректный email';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Сообщение должно содержать минимум 10 символов';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0 && await submit(form)) {
      setForm(INITIAL_FORM);
      setFormKey(prev => prev + 1);
    }
  };

  return (
    <form className={styles.card} key={formKey} onSubmit={handleSubmit} noValidate>
      <div className={styles.row}>
        <InputField
          label="Name"
          name="name"
          type="text"
          placeholder="Your name"
          onChange={handleChange('name')}
          error={errors.name}
        />
        <InputField
          label="Email"
          name="email"
          type="email"
          placeholder="your@email.com"
          onChange={handleChange('email')}
          error={errors.email}
        />
      </div>
      <InputField
        label="Message"
        name="message"
        type="textarea"
        placeholder="Tell me about your project..."
        onChange={handleChange('message')}
        error={errors.message}
      />
      <Button type="submit" disabled={status === "loading"}>
        Send Message
      </Button>
    </form>
  );
}

export default ContactForm;



