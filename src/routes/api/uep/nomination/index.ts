import express from 'express';
import validate from '../../../../middlewares/validator';
import NominationController from '../../../../controllers/uep/nomination';
import NominationSchema from '../../../../middlewares/schemas/nomination';

const router = express.Router();

/**
 * @swagger
 * /v1/saveNomination:
 *   post:
 *     summary: Submit a nomination for a vacancy
 *     tags:
 *       - Nomination
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateNomination'
 *     responses:
 *       201:
 *         description: Nomination submitted successfully
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/v1/saveNomination', validate(NominationSchema.createNomination), NominationController.createNomination);

/**
 * @swagger
 * /v1/fetchNominationCount:
 *   get:
 *     summary: Get nomination count
 *     tags:
 *       - Nomination
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Count retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                   example: 5
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.get('/v1/fetchNominationCount', NominationController.getNominationCount);

export default router;
