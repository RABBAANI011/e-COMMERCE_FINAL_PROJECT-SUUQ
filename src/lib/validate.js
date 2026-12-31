function validateContact({ name, phone }) {
  const errors = {};
  if (name.trim().length < 3) errors.name = 'Enter your full name.';
  const digits = phone.replace(/\D/g, '');
  if (!/^\+?[\d\s()-]+$/.test(phone.trim()) || digits.length < 7 || digits.length > 15)
    errors.phone = 'Enter a valid phone number, 7 to 15 digits.';
  return errors;
}

export function validateCheckout({ name, phone, address, payment }) {
  const errors = validateContact({ name, phone });
  if (address.trim().length < 8) errors.address = 'Enter your full address: street, area and city.';
  if (!payment) errors.payment = 'Choose how you want to pay.';
  return errors;
}

export function validateComplaint({ name, phone, topic, message }) {
  const errors = validateContact({ name, phone });
  if (!topic) errors.topic = 'Choose a topic.';
  if (message.trim().length < 10) errors.message = 'Describe the problem in at least 10 characters.';
  return errors;
}
