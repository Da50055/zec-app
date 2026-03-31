export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\d{9}$/;
  return phoneRegex.test(phone);
};

export const validateNRC = (nrc: string): boolean => {
  const nrcRegex = /^\d{9}$/;
  return nrcRegex.test(nrc);
};

export const validatePIN = (pin: string): boolean => {
  const pinRegex = /^\d{4}$/;
  return pinRegex.test(pin);
};

export const validateEmail = (email: string): boolean => {
  if (!email) return true;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const formatPhone = (phone: string): string => {
  const digits = phone.replace(/\D/g, '');
  return digits.slice(0, 9);
};

export const formatNRC = (nrc: string): string => {
  const digits = nrc.replace(/\D/g, '');
  return digits.slice(0, 9);
};

export const formatPIN = (pin: string): string => {
  const digits = pin.replace(/\D/g, '');
  return digits.slice(0, 4);
};
