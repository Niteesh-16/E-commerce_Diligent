import express from 'express';
import { getProducts, createProduct, getProduct, updateProduct, deleteProduct } from '../controllers/productController.js'; // Importing product controller functions
const router = express.Router();


router.get('/', getProducts);
router.get('/:id', getProduct); // Assuming you want to fetch a product by ID, you might want to implement a separate controller function for that.
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);
export default router;

