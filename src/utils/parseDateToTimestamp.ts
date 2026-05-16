export const parseDateToTimestamp = (dateInput?: string | Date | null): number | null => {
  if (!dateInput) {
    return null;
  }

  let date: Date;

  if (dateInput instanceof Date) {
    date = dateInput;
  } else {
    date = new Date(dateInput);
  }

  if (isNaN(date.getTime())) {
    return null;
  }

  return date.getTime();
};
