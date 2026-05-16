export const generateValidationError = (errorMessage: string) => {
  return {
    status: 400,
    message: 'error',
    errorMessage: errorMessage,
  };
};
