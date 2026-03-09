// Required Field
export const required = (value) =>
  value ? null : "This field is required";

// Email Check
export const isEmail = (value) =>
  /\S+@\S+\.\S+/.test(value) ? null : "Invalid email";

// Password Length
export const minLength = (value, len = 6) =>
  value.length >= len ? null : `Minimum ${len} characters required`;
