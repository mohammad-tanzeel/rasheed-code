import express from 'express';

import AuthRouter from './auth';
import InterviewRouter from './interview';
import JobRouter from './job';
import LookupRouter from './lookup';
import NominationRouter from './nomination';
import OfferRouter from './offer';
import ProfileRouter from './profile';
import WishlistRouter from './wishlist';
import DocumentRouter from './document';
import {
  uepTokenHeadersMiddleware,
  validateGatewayHeadersMiddleware,
  validateHeadersMiddleware,
} from 'middlewares/auth';

const router = express.Router();
router.use(validateGatewayHeadersMiddleware);
router.use('/auth', validateHeadersMiddleware, AuthRouter);
router.use('/interview', validateHeadersMiddleware, uepTokenHeadersMiddleware, InterviewRouter);
router.use('/job', JobRouter);
router.use('/lookup', LookupRouter);
router.use('/nomination', validateHeadersMiddleware, uepTokenHeadersMiddleware, NominationRouter);
router.use('/offer', validateHeadersMiddleware, uepTokenHeadersMiddleware, OfferRouter);
router.use('/profile', validateHeadersMiddleware, uepTokenHeadersMiddleware, ProfileRouter);
router.use('/wishlist', validateHeadersMiddleware, uepTokenHeadersMiddleware, WishlistRouter);
router.use('/document', DocumentRouter);
export default router;
