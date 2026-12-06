// Shared validation helpers used by the forms.
export function isEmail(text) {
  return /^\S+@\S+\.\S+$/.test(text);
}

export function isDigitsOnly(text) {
  return /^\d+$/.test(text);
}

export function isLettersAndNumbers(text) {
  return /^[a-zA-Z0-9]+$/.test(text);
}

export function isFourDigitYear(text) {
  return /^\d{4}$/.test(text);
}
