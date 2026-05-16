import Joi from '@hapi/joi';
import { createSuccessResponse } from '@tamm/response';
import httpMocks from 'node-mocks-http';
import { RequestMock, ResponseMock } from 'utils/types';
import { generateValidationError } from 'utils/generateValidationError';
import validate from './index';

jest.mock('@tamm/response');
jest.mock('utils/generateValidationError');

describe('Validator Middleware', () => {
  let req: httpMocks.MockRequest<RequestMock>;
  let res: httpMocks.MockResponse<ResponseMock>;
  let next: jest.Mock;

  beforeEach(() => {
    req = httpMocks.createRequest();
    res = httpMocks.createResponse();
    next = jest.fn();
    jest.clearAllMocks();
  });

  it('should call next() when validation passes', () => {
    const schema = Joi.object({
      name: Joi.string().required(),
      email: Joi.string().email().required(),
    });

    req.body = { name: 'John Doe', email: 'john@example.com' };

    const middleware = validate(schema);
    middleware(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(createSuccessResponse).not.toHaveBeenCalled();
  });

  it('should return validation error when body validation fails', () => {
    const schema = Joi.object({
      name: Joi.string().required(),
      email: Joi.string().email().required(),
    });

    req.body = { name: 'John Doe' }; // Missing email

    const mockValidationError = { status: 400, message: 'error', errorMessage: '"email" is required' };
    (generateValidationError as jest.Mock).mockReturnValue(mockValidationError);

    const middleware = validate(schema);
    middleware(req, res, next);

    expect(generateValidationError).toHaveBeenCalledWith('"email" is required');
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, mockValidationError);
    expect(next).not.toHaveBeenCalled();
  });

  it('should validate params when provided', () => {
    const schema = Joi.object({
      id: Joi.string().required(),
    });

    req.params = { id: '123' };

    const middleware = validate(schema);
    middleware(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(createSuccessResponse).not.toHaveBeenCalled();
  });

  it('should return validation error when params validation fails', () => {
    const schema = Joi.object({
      id: Joi.number().required(),
    });

    req.params = { id: 'invalid-number' };

    const mockValidationError = { status: 400, message: 'error', errorMessage: '"id" must be a number' };
    (generateValidationError as jest.Mock).mockReturnValue(mockValidationError);

    const middleware = validate(schema);
    middleware(req, res, next);

    expect(generateValidationError).toHaveBeenCalledWith('"id" must be a number');
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, mockValidationError);
    expect(next).not.toHaveBeenCalled();
  });

  it('should validate query parameters when provided', () => {
    const schema = Joi.object({
      page: Joi.number().optional(),
      limit: Joi.number().optional(),
    });

    req.query = { page: '1', limit: '10' };

    const middleware = validate(schema);
    middleware(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(createSuccessResponse).not.toHaveBeenCalled();
  });

  it('should return validation error when query validation fails', () => {
    const schema = Joi.object({
      page: Joi.number().required(),
    });

    req.query = {}; // Missing required page

    const mockValidationError = { status: 400, message: 'error', errorMessage: '"page" is required' };
    (generateValidationError as jest.Mock).mockReturnValue(mockValidationError);

    const middleware = validate(schema);
    middleware(req, res, next);

    expect(generateValidationError).toHaveBeenCalledWith('"page" is required');
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, mockValidationError);
    expect(next).not.toHaveBeenCalled();
  });

  it('should validate combined body, params, and query', () => {
    const schema = Joi.object({
      name: Joi.string().required(), // from body
      id: Joi.string().required(), // from params
      page: Joi.number().optional(), // from query
    });

    req.body = { name: 'John Doe' };
    req.params = { id: '123' };
    req.query = { page: '1' };

    const middleware = validate(schema);
    middleware(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(createSuccessResponse).not.toHaveBeenCalled();
  });

  it('should handle empty request objects', () => {
    const schema = Joi.object({
      optionalField: Joi.string().optional(),
    });

    // All request objects are empty
    req.body = {};
    req.params = {};
    req.query = {};

    const middleware = validate(schema);
    middleware(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(createSuccessResponse).not.toHaveBeenCalled();
  });

  it('should handle complex validation schema', () => {
    const schema = Joi.object({
      user: Joi.object({
        name: Joi.string().required(),
        age: Joi.number().min(18).required(),
      }).required(),
      tags: Joi.array().items(Joi.string()).optional(),
    });

    req.body = {
      user: {
        name: 'John Doe',
        age: 25,
      },
      tags: ['developer', 'nodejs'],
    };

    const middleware = validate(schema);
    middleware(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(createSuccessResponse).not.toHaveBeenCalled();
  });

  it('should return validation error for complex schema validation failure', () => {
    const schema = Joi.object({
      user: Joi.object({
        name: Joi.string().required(),
        age: Joi.number().min(18).required(),
      }).required(),
    });

    req.body = {
      user: {
        name: 'John Doe',
        age: 16, // Below minimum age
      },
    };

    const mockValidationError = {
      status: 400,
      message: 'error',
      errorMessage: '"user.age" must be greater than or equal to 18',
    };
    (generateValidationError as jest.Mock).mockReturnValue(mockValidationError);

    const middleware = validate(schema);
    middleware(req, res, next);

    expect(generateValidationError).toHaveBeenCalledWith('"user.age" must be larger than or equal to 18');
    expect(createSuccessResponse).toHaveBeenCalledWith(res, 200, mockValidationError);
    expect(next).not.toHaveBeenCalled();
  });
});
