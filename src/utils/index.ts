export const toTitleCase = (str: string) => {
  return str.replace(/\w\S*/g, (txt) => {
    if (txt.split('.').length >= 3) {
      return txt.toUpperCase();
    }
    return txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase();
  });
};

export const isNotEmpty = (value: any) => {
  if (Array.isArray(value) && value.length > 0) return true;
  else if (typeof value === 'object' && value !== null) return true;
  return false;
};

export default {
  toTitleCase,
  isNotEmpty,
};
