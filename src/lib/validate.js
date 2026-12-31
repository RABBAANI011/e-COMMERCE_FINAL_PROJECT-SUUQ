export function validateCheckout({ name, phone, address, payment }) {
  const errors = {};
  if (name.trim().length < 3) errors.name = 'Enter your full name.';
  const digits = phone.replace(/\D/g, '');
  if (!/^\+?[\d\s()-]+$/.test(phone.trim()) || digits.length < 7 || digits.length > 15)
    errors.phone = 'Enter a valid phone number, 7 to 15 digits.';
  if (address.trim().length < 8) errors.address = 'Enter your full address: street, area and city.';
  if (!payment) errors.payment = 'Choose how you want to pay.';
  return errors;
}
