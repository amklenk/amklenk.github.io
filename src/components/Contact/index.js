import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { validateEmail } from '../../utils/helpers';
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
  const [emailSent, setEmailSent] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // keep the input value in state as the user types
  function handleChange(event) {
    setFormState({ ...formState, [event.target.name]: event.target.value });
  }

  // validate a single field when the user leaves it
  function handleBlur(event) {
    setErrorMessage(getFieldError(event.target.name, event.target.value));
  }

  // validate every field, then send through EmailJS
  function handleSubmit(event) {
    event.preventDefault();

    const firstError = Object.keys(formState)
      .map(fieldName => getFieldError(fieldName, formState[fieldName]))
      .find(error => error);
    if (firstError) {
      setErrorMessage(firstError);
      return;
    }

    const serviceId = process.env.REACT_APP_SERVICE_ID;
    const templateId = process.env.REACT_APP_TEMPLATE_ID;
    // userId is your EmailJS public key; passing it here means no separate init() call is needed
    const userId = process.env.REACT_APP_USER_ID;

    // these keys must match the variable names in the EmailJS template
    const templateParams = {
      nameEJS: formState.Name,
      emailEJS: formState.Email,
      messageEJS: formState.Message
    };

    setIsSending(true);
    setErrorMessage('');
    emailjs.send(serviceId, templateId, templateParams, userId)
      .then(() => {
        setFormState({ Name: '', Email: '', Message: '' });
        setEmailSent(true);
      })
      .catch(error => {
        console.log(error);
        setErrorMessage('Sorry, your message could not be sent. Please try again.');
      })
      .finally(() => setIsSending(false));
  }

  return (
    <section>
    <h2 id='contact-title' className='mx-5 mt-5 mb-3'>Want to know more?</h2>
    <Form className='mx-5' onSubmit={handleSubmit} style={{width: '60%'}}>
      <Form.Group className="mb-3" controlId="formBasicName">
        <Form.Label>Name:</Form.Label>
        <Form.Control type="text" placeholder="Name" name='Name' value={formState.Name} onChange={handleChange} onBlur={handleBlur} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address:</Form.Label>
        <Form.Control type="email" name='Email' placeholder="Enter email" value={formState.Email} onChange={handleChange} onBlur={handleBlur} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
        <Form.Label>Message:</Form.Label>
        <Form.Control as="textarea" name="Message" rows={5} value={formState.Message} onChange={handleChange} onBlur={handleBlur} />
      </Form.Group>

      {errorMessage && (
        <div>
          <p className='error-text'>{errorMessage}</p>
        </div>
      )}

      <Button variant="dark" type="submit" disabled={isSending} className='mb-3 border-light'>
        {isSending ? 'Sending...' : 'Submit'}
      </Button>
    </Form>
    {emailSent && <span className='ms-5'>Thank you for your message, we will be in touch in no time!</span>}
    </section>
  );
}

export default Contact;
