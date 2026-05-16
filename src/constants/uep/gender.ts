export const GENDER = {
  MALE: 100000,
  FEMALE: 100001,
} as const;

export type GenderType = keyof typeof GENDER;
