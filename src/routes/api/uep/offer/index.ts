import express from 'express';
import validate from '../../../../middlewares/validator';
import OfferController from '../../../../controllers/uep/offer';
import OfferSchema from '../../../../middlewares/schemas/offer';

const router = express.Router();

/**
 * @swagger
 * /v1/saveOfferStatus:
 *   put:
 *     summary: Update offer status
 *     tags:
 *       - Offer
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateOfferStatusRequest'
 *     responses:
 *       200:
 *         description: Offer status updated successfully
 *       400:
 *         description: Invalid request payload
 */
router.put('/v1/saveOfferStatus', validate(OfferSchema.updateOfferStatus), OfferController.updateOfferStatus);

/**
 * @swagger
 * /v1/fetchOfferCount:
 *   get:
 *     summary: Get total offer count
 *     tags:
 *       - Offer
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     responses:
 *       200:
 *         description: Offer count fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 count:
 *                   type: integer
 *                   example: 10
 */
router.get('/v1/fetchOfferCount', OfferController.getOffersCount);

/**
 * @swagger
 * /v1/fetchOffers:
 *   post:
 *     summary: Fetch offers with filters
 *     tags:
 *       - Offer
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GetOffersRequest'
 *     responses:
 *       200:
 *         description: List of offers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Offer'
 *       400:
 *         description: Invalid request payload
 */
router.post('/v1/fetchOffers', validate(OfferSchema.getOffers), OfferController.getOffers);

export default router;
