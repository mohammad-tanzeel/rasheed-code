import express from 'express';
import AuthController from '../../../../controllers/uep/auth';
import { validateHeadersMiddleware } from 'middlewares/auth';

const router = express.Router();

/**
 * @swagger
 * /v1/fetchAccessToken:
 *   post:
 *     summary: Fetch access token
 *     tags:
 *       - Auth
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Access token fetched successfully
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/v1/fetchAccessToken', [validateHeadersMiddleware], AuthController.accessToken);

/**
 * @swagger
 * /v1/saveUser:
 *   post:
 *     summary: Save user details
 *     tags:
 *       - Auth
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       201:
 *         description: User saved successfully
 *       400:
 *         description: Invalid user input
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/v1/saveUser', [validateHeadersMiddleware], AuthController.user);

export default router;
