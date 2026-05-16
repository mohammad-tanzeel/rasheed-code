import express from 'express';
import validate from '../../../../middlewares/validator';
import DocumentController from '../../../../controllers/uep/document';
import DocumentSchema from '../../../../middlewares/schemas/document';
import { uepTokenHeadersMiddleware, validateHeadersMiddleware } from 'middlewares/auth';

const router = express.Router();

/**
 * @swagger
 * /v1/download/{fileSSkey}:
 *   get:
 *     summary: Download a document by fileSSkey
 *     tags:
 *       - Document
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *       - in: path
 *         name: fileSSkey
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique file key identifier
 *     responses:
 *       200:
 *         description: File downloaded successfully
 *         content:
 *           application/octet-stream:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Invalid fileSSkey supplied
 *       404:
 *         description: File not found
 */
router.get(
  '/v1/download/:fileSSkey',
  validateHeadersMiddleware,
  uepTokenHeadersMiddleware,
  validate(DocumentSchema.download),
  DocumentController.download,
);

/**
 * @swagger
 * /v1/upload:
 *   post:
 *     summary: Upload a document
 *     tags:
 *       - Document
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             $ref: '#/components/schemas/UploadRequest'
 *     responses:
 *       200:
 *         description: File uploaded successfully
 *       400:
 *         description: Invalid request data
 */
router.post(
  '/v1/upload',
  validateHeadersMiddleware,
  uepTokenHeadersMiddleware,
  validate(DocumentSchema.upload),
  DocumentController.upload,
);
/**
 * @swagger
 * /v1/entityLogoDownload/{fileSSkey}:
 *   get:
 *     summary: Download an entity logo by fileSSkey
 *     tags:
 *       - Document
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - in: path
 *         name: fileSSkey
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique file key identifier for the entity logo
 *     responses:
 *       200:
 *         description: Entity logo downloaded successfully
 *         content:
 *           application/octet-stream:
 *             schema:
 *               type: string
 *               format: binary
 *       400:
 *         description: Invalid fileSSkey supplied
 *       404:
 *         description: Entity logo not found
 */

router.get(
  '/v1/entityLogoDownload/:fileSSkey',
  validate(DocumentSchema.entityLogoDownload),
  DocumentController.entityLogoDownload,
);

export default router;
