import { GENDER, GenderType } from 'constants/uep';

export const formatDate = (dateStr: string) => {
  // Split and rearrange
  if (dateStr.includes('/')) {
    const [day, month, year] = dateStr.split('/');
    return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
  }
  const parts = dateStr.split('T');
  return parts[0];
};

export const convertDateSafe = (dateStr: string) => {
  const parts = dateStr.split('T');
  if (parts.length !== 3) return null;

  const [day, month, year] = parts;
  if (!/^\d{2}$/.test(day) || !/^\d{2}$/.test(month) || !/^\d{4}$/.test(year)) {
    return null;
  }

  return `${year}-${month}-${day}`;
};

export const getUepGenderId = (genderKey: string | null | undefined) => {
  return !genderKey ? GENDER.MALE : GENDER[genderKey.toUpperCase() as GenderType];
};
export function normalizeUAEMobile(number: string) {
  // Remove all spaces, dashes, parentheses
  number = number.replace(/[\s\-()]/g, '');

  // Validate using regex
  const uaeMobileRegex = /^(?:(?:\+971|00971|971|0)?(?:50|51|52|53|54|55|56|58)\d{7})$/;
  if (!uaeMobileRegex.test(number)) {
    return number; // Invalid UAE number so send that as it is so we can relax api validation
  }

  // Normalize to +971 format
  if (number.startsWith('00971')) {
    return number.replace(/^00971/, '+971');
  } else if (number.startsWith('0')) {
    return number.replace(/^0/, '+971');
  } else if (number.startsWith('971')) {
    return number.replace(/^971/, '+971');
  } else {
    return number; // Already in +971 format
  }
}
export const checkIfTokenIsExpired = (expiryDateTime: string) => {
  let isExpired = true;
  const targetTime = new Date(expiryDateTime); // includes timezone offset
  const now = new Date();
  if (now < targetTime) {
    isExpired = false;
  }
  return isExpired;
};

export const santizeFullName = (fullName: string) => {
  return fullName.replace(/,+/g, ' ').trim();
};
