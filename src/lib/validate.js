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

export function validateAccount({ name, email, password }, mode) {
  const errors = {};
  if (mode === 'signup' && name.trim().length < 3) errors.name = 'Enter your full name.';
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (mode === 'signup' && password.length < 8) errors.password = 'Use at least 8 characters.';
  if (mode === 'login' && !password) errors.password = 'Enter your password.';
  return errors;
}

export function validateProduct({ name, category, price, stock, description, image }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Enter a product name.';
  if (!category) errors.category = 'Choose a category.';
  if (!/^\d+(\.\d{1,2})?$/.test(price) || Number(price) <= 0) errors.price = 'Enter a price above 0, such as 24.50.';
  if (!/^\d+$/.test(stock)) errors.stock = 'Enter a whole number, 0 or more.';
  if (description.trim().length < 10) errors.description = 'Describe the product in at least 10 characters.';
  if (!image) errors.image = 'Choose a photo.';
  return errors;
}
