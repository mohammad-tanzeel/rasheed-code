import express from 'express';
import validate from '../../../../middlewares/validator';
import WishlistController from '../../../../controllers/uep/wishlist';
import WishlistSchema from '../../../../middlewares/schemas/wishlist';

const router = express.Router();

/**
 * @swagger
 * /v1/saveWishlist:
 *   post:
 *     summary: Save an item to the wishlist
 *     tags:
 *       - Wishlist
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               vacancySSKey:
 *                 type: string
 *                 description: The ID of the item to save
 *             required:
 *               - vacancySSKey
 *     responses:
 *       201:
 *         description: Wishlist item saved successfully
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post('/v1/saveWishlist', validate(WishlistSchema.saveWishlist), WishlistController.saveWishlist);

/**
 * @swagger
 *  /v1/deleteWishlist/:id:
 *   delete:
 *     summary: Delete a wishlist item by vacancySSKey
 *     tags:
 *       - Wishlist
 *     parameters:
 *       - $ref: '#/components/parameters/GatewayAPIKey'
 *       - $ref: '#/components/parameters/ThirdPartyToken'
 *       - $ref: '#/components/parameters/Authorization'
 *       - in: path
 *         name: vacancySSKey
 *         required: true
 *         schema:
 *           type: string
 *         description: The vacancy SS key to delete from the wishlist
 *     responses:
 *       200:
 *         description: Successfully deleted the wishlist item
 *       404:
 *         description: Wishlist item not found
 *       500:
 *         description: Server error
 */
router.delete('/v1/deleteWishlist/:id', validate(WishlistSchema.deleteWishlist), WishlistController.deleteWishlist);

export default router;
