import { Request } from 'express';

export enum Language {
  Arabic = 'ar',
  English = 'en',
}

export const getRequestLanguage = (request: Request): Language => {
  const language = request.query.language || request.query.lang || request.headers['accept-language'];
  return language === Language.Arabic ? Language.Arabic : Language.English;
};
