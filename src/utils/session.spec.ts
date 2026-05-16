import { sessionMock } from 'mocks/session';
import {
  getLoggedInUserId,
  getLoggedInUserEmail,
  getLoggedInUserName,
  getLoggedInUserFullName,
  getLoggedInUserLastName,
} from './session';

describe('/takafo/session/getLoggedInUserId', () => {
  it('returns the user ID from the session', () => {
    const session = sessionMock;
    expect(getLoggedInUserId(session)).toBe(sessionMock.IDN);
  });

  it('returns undefined if session is empty', () => {
    const session = sessionMock;
    delete session.IDN;
    expect(getLoggedInUserId(session)).toBeUndefined();
  });

  it('returns undefined if session does not have IDN property', () => {
    const session = sessionMock;
    delete session.IDN;
    expect(getLoggedInUserId(session)).toBeUndefined();
  });
});

describe('/takafo/session/getLoggedInUserEmail', () => {
  it('returns the user ID from the session', () => {
    const session = { ...sessionMock, 'User Email': 'example@example.com' };
    expect(getLoggedInUserEmail(session)).toBe('example@example.com');
  });

  it('returns undefined if session is empty', () => {
    const session = sessionMock;
    delete session.IDN;
    expect(getLoggedInUserId(session)).toBeUndefined();
  });

  it('returns undefined if session does not have IDN property', () => {
    const session = sessionMock;
    delete session.IDN;
    expect(getLoggedInUserId(session)).toBeUndefined();
  });
});

describe('takafo/session/getLoggedInUserName', () => {
  it('returns the user name from the session with default EN language', () => {
    const session = { ...sessionMock, 'First Name EN': 'John', 'First Name ES': 'Juan' };
    expect(getLoggedInUserName(session)).toBe('John');
  });

  it('returns the user name in the specified language', () => {
    const session = { ...sessionMock, 'First Name EN': 'John', 'First Name ES': 'Juan' };
    expect(getLoggedInUserName(session, 'ES')).toBe('Juan');
  });

  it('returns the user name with explicit EN language', () => {
    const session = { ...sessionMock, 'First Name EN': 'John', 'First Name AR': 'جون' };
    expect(getLoggedInUserName(session, 'EN')).toBe('John');
  });

  it('returns the user name with AR language', () => {
    const session = { ...sessionMock, 'First Name EN': 'John', 'First Name AR': 'جون' };
    expect(getLoggedInUserName(session, 'AR')).toBe('جون');
  });

  it('returns undefined if session is empty', () => {
    const session = { ...sessionMock };
    delete session['First Name EN'];
    expect(getLoggedInUserName(session)).toBeUndefined();
  });

  it('returns undefined if session does not have the specified language property', () => {
    const session = { ...sessionMock, 'First Name EN': 'John' };
    expect(getLoggedInUserName(session, 'ES')).toBeUndefined();
  });
});

describe('takafo/session/getLoggedInUserFullName', () => {
  it('returns First Name on Spanish', () => {
    const session = { ...sessionMock, 'First Name EN': 'John', 'First Name ES': 'Juan' };
    expect(getLoggedInUserFullName(session, 'ES')).toBe('Juan');
  });

  it('returns First Name on English', () => {
    const session = { ...sessionMock, 'First Name EN': 'John', 'First Name ES': 'Juan' };
    expect(getLoggedInUserFullName(session, 'EN')).toBe('John');
  });

  it('returns undefined if session is empty', () => {
    const session = sessionMock;
    delete session['First Name EN'];
    expect(getLoggedInUserName(session)).toBeUndefined();
  });

  it('returns undefined if session does not have the specified language property', () => {
    const session = { ...sessionMock, 'First Name EN': 'John' };
    expect(getLoggedInUserName(session, 'ES')).toBeUndefined();
  });

  it('returns the First Name on English if no language is provided', () => {
    const session = { ...sessionMock, 'First Name EN': 'John', 'First Name ES': 'Juan' };
    expect(getLoggedInUserFullName(session)).toBe('John');
  });
});

describe('takafo/session/getLoggedInUserLastName', () => {
  it('returns Last Name with default EN language', () => {
    const session = { ...sessionMock, 'Last Name EN': 'Doe', 'Last Name ES': 'Pérez' };
    expect(getLoggedInUserLastName(session)).toBe('Doe');
  });

  it('returns Last Name on Spanish', () => {
    const session = { ...sessionMock, 'Last Name EN': 'Doe', 'Last Name ES': 'Pérez' };
    expect(getLoggedInUserLastName(session, 'ES')).toBe('Pérez');
  });

  it('returns Last Name on English', () => {
    const session = { ...sessionMock, 'Last Name EN': 'Doe', 'Last Name ES': 'Pérez' };
    expect(getLoggedInUserLastName(session, 'EN')).toBe('Doe');
  });

  it('returns Last Name with AR language', () => {
    const session = { ...sessionMock, 'Last Name EN': 'Doe', 'Last Name AR': 'محمد' };
    expect(getLoggedInUserLastName(session, 'AR')).toBe('محمد');
  });

  it('returns undefined if session is empty', () => {
    const session = { ...sessionMock };
    delete session['Last Name EN'];
    expect(getLoggedInUserLastName(session)).toBeUndefined();
  });

  it('returns undefined if session does not have the specified language property', () => {
    const session = { ...sessionMock, 'Last Name EN': 'Doe' };
    delete session['Last Name AR'];
    expect(getLoggedInUserLastName(session, 'AR')).toBeUndefined();
  });

  it('returns the Last Name on English if no language is provided', () => {
    const session = { ...sessionMock, 'Last Name EN': 'Doe', 'Last Name ES': 'Pérez' };
    expect(getLoggedInUserLastName(session)).toBe('Doe');
  });
});
