import Joi from '@hapi/joi';
import { createSuccessResponse } from '@tamm/response';
import { NextFunction, Request, Response } from 'express';
import { generateValidationError } from 'utils/generateValidationError';

const validate = (schema: Joi.ObjectSchema<any>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error: validationError } = schema.validate({
      ...req.body,
      ...req.params,
      ...req.query,
    });

    if (validationError) {
      return createSuccessResponse(res, 200, generateValidationError(validationError.message));
    }
    return next();
  };
};

export default validate;
