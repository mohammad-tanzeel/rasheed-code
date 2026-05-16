import { getRequestLanguage } from './queryParser';
import { createRequest } from 'node-mocks-http';

describe('getRequestLanguage', () => {
  enum Language {
    Arabic = 'ar',
    English = 'en',
  }
  // let request: MockRequest<RequestMock>;
  let request = createRequest({
    query: {
      fields: 'language,lang',
    },
  });

  it('returns English as the default language when no language is specified', () => {
    const result = getRequestLanguage(request);
    expect(result).toEqual(Language.English);
  });

  it('returns Arabic when language is specified as Arabic in query', () => {
    request.query.language = Language.Arabic;
    const result = getRequestLanguage(request);
    expect(result).toEqual(Language.Arabic);
  });

  it('returns Arabic when lang is specified as Arabic in query', () => {
    request.query = {};
    request.query.lang = Language.Arabic;
    const result = getRequestLanguage(request);
    expect(result).toEqual(Language.Arabic);
  });

  it('returns Arabic when accept-language is specified as Arabic in headers', () => {
    request.query = {};
    request.headers['accept-language'] = Language.Arabic;
    const result = getRequestLanguage(request);
    expect(result).toEqual(Language.Arabic);
  });
});
