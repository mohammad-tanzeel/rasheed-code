declare module 'express-validation' {
  import { RequestHandler } from 'express';

  interface IErrorJSON {
    status: string;
    statusText: string;
    errors: any[];
  }

  export class ValidationError extends Error {
    public message: string;
    public errors: any;
    public details: any;
    public flatten: any;
    public status: string;
    public statusText: string;
    constructor(errors: any[], options: Record<string, any>);

    public toString(): string;
    public toJSON(): IErrorJSON;
  }

  interface IValidationOptions {
    allowUnknownBody?: boolean;
    allowUnknownHeaders?: boolean;
    allowUnknownQuery?: boolean;
    allowUnknownParams?: boolean;
    allowUnknownCookies?: boolean;
    status?: number;
    statusText?: string;
    contextRequest?: boolean;
  }

  namespace Validation {
    export function options(opts: IValidationOptions): any;
  }

  function Validation(schema: any): RequestHandler;

  export default Validation;
}
