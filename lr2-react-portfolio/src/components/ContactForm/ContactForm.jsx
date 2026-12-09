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

  const handleChange = (fieldName) => (value) => {
    setForm((prevForm) => ({ ...prevForm, [fieldName]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Пожалуйста, укажите имя';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Укажите корректный email';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Сообщение должно содержать минимум 10 символов';
    }
    return nextErrors;
  };

  const handleSubmit = () => {
    // Значения полей выводятся в консоль по клику (требование ЛР №2)
    console.log('Значение поля «Name»:', form.name);
    console.log('Значение поля «Email»:', form.email);
    console.log('Значение поля «Message»:', form.message);

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      console.log('Демонстрация: значения полей выведены в консоль ' +
        '(реальная отправка на сервер в лабораторной работе не реализуется)');
      // Сброс формы: повторное монтирование полей очищает их внутреннее состояние
      setForm(INITIAL_FORM);
      setErrors({});
      setFormKey((prevKey) => prevKey + 1);
    } else {
      console.log('Форма заполнена с ошибками:', nextErrors);
    }
  };

  return (
    <div className={styles.card} key={formKey}>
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
      <Button type="button" onClick={handleSubmit}>
        Send Message
      </Button>
    </div>
  );
}

export default ContactForm;
