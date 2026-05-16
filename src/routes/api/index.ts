import express from 'express';
import { healthController } from 'controllers/health';
import uepRouter from 'routes/api/uep';

const router = express.Router();

// Server state check
router.get('/health', healthController);
router.use('/uep', uepRouter);

export default router;
