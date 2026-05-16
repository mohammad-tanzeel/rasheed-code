import { BaseType, LocalizedString } from './common';

export type LanguageType = BaseType & {
  languageId: number;
  language: LocalizedString;
  tempLanguageSSKey: string;
  levelId: number;
  level: LocalizedString;
  hasCertificate: boolean;
};
export type LanguageSectionType = { items: Record<string, LanguageType> };
