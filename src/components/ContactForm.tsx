import { useState, type FormEvent } from 'react';
import { contactConfig } from '../config/contact';
import { useLocale } from '../i18n/LocaleContext';

type FormStatus = 'idle' | 'configured' | 'unconfigured';

export default function ContactForm() {
  const { t, language } = useLocale();
  const [status, setStatus] = useState<FormStatus>('idle');

  const setValidationMessage = (
    event: FormEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const field = event.currentTarget;
    field.setCustomValidity(
      field.validity.valueMissing
        ? t.contact.required
        : field instanceof HTMLInputElement && field.type === 'email' && field.validity.typeMismatch
          ? t.contact.invalidEmail
          : '',
    );
  };

  const clearValidationMessage = (
    event: FormEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => event.currentTarget.setCustomValidity('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    if (!contactConfig.email) {
      setStatus('unconfigured');
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get('name'));
    const senderEmail = String(formData.get('email'));
    const service = String(formData.get('service'));
    const message = String(formData.get('message'));
    const subject = encodeURIComponent(
      language === 'en' ? `Enquiry from ${name}` : `Consulta de ${name}`,
    );
    const body = encodeURIComponent(
      language === 'en'
        ? `Name: ${name}\nEmail: ${senderEmail}\nService: ${service}\n\n${message}`
        : `Nombre: ${name}\nCorreo: ${senderEmail}\nServicio: ${service}\n\n${message}`,
    );
    window.location.href = `mailto:${contactConfig.email}?subject=${subject}&body=${body}`;
    setStatus('configured');
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          <span>{t.contact.name} <i aria-hidden="true">*</i></span>
          <input
            autoComplete="name"
            name="name"
            onInvalid={setValidationMessage}
            onInput={clearValidationMessage}
            placeholder={t.contact.namePlaceholder}
            required
          />
        </label>
        <label>
          <span>{t.contact.email} <i aria-hidden="true">*</i></span>
          <input
            autoComplete="email"
            name="email"
            onInvalid={setValidationMessage}
            onInput={clearValidationMessage}
            placeholder={t.contact.emailPlaceholder}
            required
            type="email"
          />
        </label>
      </div>
      <label>
        <span>{t.contact.service}</span>
        <select defaultValue="" name="service">
          <option value="">{t.contact.servicePlaceholder}</option>
          {Object.entries(t.services.items).map(([key, service]) => (
            <option key={key} value={service.title}>{service.title}</option>
          ))}
        </select>
      </label>
      <label>
        <span>{t.contact.message} <i aria-hidden="true">*</i></span>
        <textarea
          name="message"
          onInvalid={setValidationMessage}
          onInput={clearValidationMessage}
          placeholder={t.contact.messagePlaceholder}
          required
          rows={5}
        />
      </label>
      <p className="form-privacy">{t.contact.privacy}</p>
      <button className="button button-primary form-submit" type="submit">
        {t.contact.submit}
      </button>
      {status !== 'idle' && (
        <p className={`form-status${status === 'unconfigured' ? ' form-status-error' : ''}`} role="status">
          {status === 'configured' ? t.contact.success : t.contact.emailNotConfigured}
        </p>
      )}
    </form>
  );
}
