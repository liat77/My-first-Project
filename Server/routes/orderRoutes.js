import { Router } from 'express';
import { requireAuth } from '../middleware/userMiddleware.js';
import { createOrder, myOrders } from '../controllers/orderController.js';

const router = Router();
router.post('/', requireAuth, createOrder);
router.get('/mine', requireAuth, myOrders);
export default router;
