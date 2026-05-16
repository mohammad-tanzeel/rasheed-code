import express from 'express';
import { validationError, internalServerError } from 'middlewares/error';

import routes from 'routes';
import tammLogger from 'utils/logger';
const app = express();
app.disable('x-powered-by');

// Applying logging service
app.use(tammLogger.getMiddleware());

// Parsing JSON request body
app.use(
  express.json({
    limit: '5mb',
  }),
);

// Registering routes
app.use(routes);

// Handling express-validation errors
app.use(validationError);

// Handling express-validation errors
app.use(internalServerError);

process.on('uncaughtException', (err) => {
  console.error(err, 'Uncaught Exception thrown');
  tammLogger.getService().error('process.on uncaughtException', err);
});

export default app;
