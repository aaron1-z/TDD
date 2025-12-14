import { Router } from 'express';
import { body, query } from 'express-validator';
import { authenticate, requireAdmin } from '../middleware/auth';
import {
  createSweet,
  getAllSweets,
  searchSweets,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet,
} from '../controllers/sweetController';

const router = Router();

const sweetValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('quantity').optional().isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
];

const updateSweetValidation = [
  body('name').optional().trim().notEmpty().withMessage('Name cannot be empty'),
  body('category').optional().trim().notEmpty().withMessage('Category cannot be empty'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('quantity').optional().isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
];

// All routes require authentication
router.use(authenticate);

// Get all sweets
router.get('/', getAllSweets);

// Search sweets
router.get('/search', searchSweets);

// Create sweet (Admin only)
router.post('/', requireAdmin, sweetValidation, createSweet);

// Update sweet (Admin only)
router.put('/:id', requireAdmin, updateSweetValidation, updateSweet);

// Delete sweet (Admin only)
router.delete('/:id', requireAdmin, deleteSweet);

// Purchase sweet
router.post('/:id/purchase', purchaseSweet);

// Restock sweet (Admin only)
router.post('/:id/restock', requireAdmin, restockSweet);

export default router;

