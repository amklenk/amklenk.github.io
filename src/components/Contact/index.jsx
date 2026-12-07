import React, { useState } from 'react';
import { validateEmail } from '../../utils/helpers';
import Section from '../Section';
import emailjs from '@emailjs/browser';

// returns an error message for a field, or '' if the value is valid
function getFieldError(fieldName, value) {
  if (fieldName === 'Email') {
    return validateEmail(value) ? '' : 'Your email is invalid.';
  }
  return value.trim().length ? '' : `${fieldName} is required.`;
}

// function for rendering the Contact component
function Contact() {
  // one source of truth for the form fields (keys match each input's name)
  const [formState, setFormState] = useState({ Name: '', Email: '', Message: '' });
  const [errorMessage, setErrorMessage] = useState('');
  // which field the error belongs to, so it can be marked invalid for screen readers
  const [errorField, setErrorField] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  function showError(fieldName, message) {
    setErrorField(message ? fieldName : '');
    setErrorMessage(message);
  }

  // keep the input value in state as the user types
  function handleChange(event) {
    setFormState({ ...formState, [event.target.name]: event.target.value });
  }

  // validate a single field when the user leaves it
  function handleBlur(event) {
    const { name, value } = event.target;
    const message = getFieldError(name, value);
    // don't clear another field's error just because this field is fine
    if (message || errorField === name) {
      showError(name, message);
    }
  }

  // validate every field, then send through EmailJS
  function handleSubmit(event) {
    event.preventDefault();

    const firstInvalidField = Object.keys(formState)
      .find(fieldName => getFieldError(fieldName, formState[fieldName]));
    if (firstInvalidField) {
      showError(firstInvalidField, getFieldError(firstInvalidField, formState[firstInvalidField]));
      // put the cursor where the problem is
      event.target.elements[firstInvalidField].focus();
      return;
    }

    const serviceId = import.meta.env.VITE_SERVICE_ID;
    const templateId = import.meta.env.VITE_TEMPLATE_ID;
    // userId is your EmailJS public key; passing it here means no separate init() call is needed
    const userId = import.meta.env.VITE_USER_ID;

    // these keys must match the variable names in the EmailJS template
    const templateParams = {
      nameEJS: formState.Name,
      emailEJS: formState.Email,
      messageEJS: formState.Message
    };

    setIsSending(true);
    showError('', '');
    emailjs.send(serviceId, templateId, templateParams, userId)
      .then(() => {
        setFormState({ Name: '', Email: '', Message: '' });
        setEmailSent(true);
      })
      .catch(error => {
        console.log(error);
        showError('', 'Sorry, your message could not be sent. Please try again.');
      })
      .finally(() => setIsSending(false));
  }

  const inputStyles =
    'w-full rounded border-2 border-brand-slate bg-white px-3 py-2 text-brand-navy aria-[invalid=true]:border-red-700';

  // props shared by every field: value, handlers, and the error wiring for screen readers
  function fieldProps(fieldName) {
    const hasError = errorField === fieldName;
    return {
      id: `contact-${fieldName.toLowerCase()}`,
      name: fieldName,
      value: formState[fieldName],
      onChange: handleChange,
      onBlur: handleBlur,
      'aria-invalid': hasError,
      'aria-describedby': hasError ? 'contact-error' : undefined,
    };
  }

  return (
    <Section title='Contact'>
      <p className='mb-6 text-lg'>Want to know more? Send me a message.</p>
      {/* noValidate: use this form's own messages instead of the browser's pop-ups */}
      <form onSubmit={handleSubmit} noValidate className='flex max-w-xl flex-col gap-5'>
        <div>
          <label htmlFor='contact-name' className='mb-1 block font-medium'>Name</label>
          <input type='text' autoComplete='name' className={inputStyles} {...fieldProps('Name')} />
        </div>

        <div>
          <label htmlFor='contact-email' className='mb-1 block font-medium'>Email address</label>
          <input type='email' autoComplete='email' className={inputStyles} {...fieldProps('Email')} />
        </div>

        <div>
          <label htmlFor='contact-message' className='mb-1 block font-medium'>Message</label>
          <textarea rows={5} className={inputStyles} {...fieldProps('Message')} />
        </div>

        {/* role='alert' makes screen readers read the error out as soon as it appears */}
        <p id='contact-error' role='alert' className='-my-2 font-medium text-red-700'>
          {errorMessage}
        </p>

        <button
          type='submit'
          disabled={isSending}
          className='cursor-pointer self-start rounded bg-brand-slate px-6 py-2 font-bold text-white transition-colors hover:bg-brand-slate-dark hover:text-brand-orange disabled:cursor-wait disabled:opacity-70'
        >
          {isSending ? 'Sending...' : 'Submit'}
        </button>
      </form>

      {/* role='status' announces the confirmation politely, without interrupting */}
      <p role='status' className='mt-4 text-lg font-medium'>
        {emailSent && 'Thank you for your message, we will be in touch in no time!'}
      </p>
    </Section>
  );
}

export default Contact;
