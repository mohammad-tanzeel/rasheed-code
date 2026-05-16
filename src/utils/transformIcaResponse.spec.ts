import { icaResponseMock } from 'mocks/icaResponse';
import transformIcaResponse from './transformIcaResponse';

describe('transformIcaResponse', () => {
  it('should transform dates to include timezones', () => {
    expect(transformIcaResponse(icaResponseMock)).toEqual(icaResponseMock);
  });

  it('should not fail when dates are undefined', () => {
    const emptyKeys = { ...icaResponseMock, data: { ...icaResponseMock.data, identiryCard: null } };

    expect(transformIcaResponse(emptyKeys)).toEqual(emptyKeys);
  });

  it('should not alter non-date fields', () => {
    const resp = icaResponseMock;
    expect(transformIcaResponse(icaResponseMock)).toEqual(resp);
  });

  it('should alter immigrationFile', () => {
    let req = {
      ...icaResponseMock,
      data: {
        ...icaResponseMock.data,
        dateOfBirth: '',
        immigrationFile: {
          ...icaResponseMock?.data?.immigrationFile,
          issuDate: '11-11-2020',
          expiryDate: '11-11-2021',
        },
      },
    };
    let res = {
      ...icaResponseMock,
      data: {
        ...icaResponseMock.data,
        dateOfBirth: '',
        immigrationFile: {
          ...icaResponseMock?.data?.immigrationFile,
          issuDate: '11-11-2020.000+04:00',
          expiryDate: '11-11-2021.000+04:00',
        },
      },
    };
    expect(transformIcaResponse(req)).toEqual(res);
  });
});
