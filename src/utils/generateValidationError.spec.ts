import { generateValidationError } from './generateValidationError';

describe('generateValidationError', () => {
  it('should generate validation error with correct structure', () => {
    const errorMessage = 'Field is required';
    const result = generateValidationError(errorMessage);

    expect(result).toEqual({
      status: 400,
      message: 'error',
      errorMessage: 'Field is required',
    });
  });

  it('should handle empty error message', () => {
    const result = generateValidationError('');

    expect(result).toEqual({
      status: 400,
      message: 'error',
      errorMessage: '',
    });
  });

  it('should handle null error message', () => {
    const result = generateValidationError(null as any);

    expect(result).toEqual({
      status: 400,
      message: 'error',
      errorMessage: null,
    });
  });

  it('should handle undefined error message', () => {
    const result = generateValidationError(undefined as any);

    expect(result).toEqual({
      status: 400,
      message: 'error',
      errorMessage: undefined,
    });
  });

  it('should handle long error message', () => {
    const longMessage =
      'This is a very long error message that should be handled properly by the validation error generator function';
    const result = generateValidationError(longMessage);

    expect(result).toEqual({
      status: 400,
      message: 'error',
      errorMessage: longMessage,
    });
  });

  it('should maintain consistent structure regardless of input', () => {
    const testCases = [
      'Simple error',
      'Error with special characters: !@#$%^&*()',
      'Error with numbers: 123456',
      'Error\nwith\nnewlines',
      'Error\twith\ttabs',
    ];

    testCases.forEach((errorMessage) => {
      const result = generateValidationError(errorMessage);

      expect(result).toHaveProperty('status', 400);
      expect(result).toHaveProperty('message', 'error');
      expect(result).toHaveProperty('errorMessage', errorMessage);
      expect(Object.keys(result)).toHaveLength(3);
    });
  });
});
