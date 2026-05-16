import { CustomError } from 'utils/types';

class CreateCustomError extends Error {
  public errorMessage: string;
  public message: string;
  public timestamp;
  public status: number;
  public error?: CustomError;

  constructor(error: CustomError) {
    super(error.message);

    this.errorMessage = error.errorMessage;
    this.timestamp = '1698053211755';
    this.status = error.status;
    this.error = error;
    this.message = error.message;
  }
}

export default CreateCustomError;
