/** Keep only digits and cap at 10 characters. */
export function sanitizePhoneDigits(value) {
  return String(value || '').replace(/\D/g, '').slice(0, 10);
}

export const PHONE_PATTERN = /^\d{10}$/;
export const PHONE_ERROR = 'Enter a valid 10-digit phone number';
export const PHONE_PLACEHOLDER = '10-digit phone number';

/** react-hook-form rules for a required 10-digit phone. */
export const phoneRegisterRequired = {
  required: 'Phone number is required',
  pattern: {
    value: PHONE_PATTERN,
    message: PHONE_ERROR,
  },
};

/** react-hook-form rules for an optional phone that must be 10 digits if filled. */
export const phoneRegisterOptional = {
  validate: (value) =>
    !value || PHONE_PATTERN.test(value) || PHONE_ERROR,
};

/** Shared input attrs for phone fields. */
export const phoneInputProps = {
  type: 'tel',
  inputMode: 'numeric',
  autoComplete: 'tel',
  maxLength: 10,
  placeholder: PHONE_PLACEHOLDER,
};

/** Strip non-digits on input for uncontrolled (RHF) fields. */
export function handlePhoneInput(e) {
  e.target.value = sanitizePhoneDigits(e.target.value);
}
