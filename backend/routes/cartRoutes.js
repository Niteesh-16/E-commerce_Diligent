import express from 'express';
import { authRequired } from '../middleware/auth.js';
import { getCart, addToCart, removeFromCart } from '../controllers/cartController.js';

const router = express.Router();

router.get('/', authRequired, getCart);
router.post('/', authRequired, addToCart);
router.delete('/:productId', authRequired, removeFromCart);

export default router;
