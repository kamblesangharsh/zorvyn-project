import express from 'express';
import { body } from 'express-validator';
import { validate } from '../middleware/validator.js';
import {
  createRecord,
  getRecords,
  getRecord,
  updateRecord,
  deleteRecord,
} from '../controllers/recordController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', authorize('viewer', 'analyst', 'admin'), getRecords);
router.post(
  '/',
  authorize('admin'),
  [
    body('amount').isFloat({ min: 0.01 }).withMessage('Amount must be greater than 0'),
    body('type').isIn(['income', 'expense']).withMessage('Type must be income or expense'),
    body('category').notEmpty().withMessage('Category is required'),
    validate,
  ],
  createRecord
);
router.get('/:id', authorize('viewer', 'analyst', 'admin'), getRecord);
router.patch(
  '/:id',
  authorize('admin'),
  [
    body('amount').optional().isFloat({ min: 0.01 }).withMessage('Amount must be greater than 0'),
    body('type').optional().isIn(['income', 'expense']).withMessage('Type must be income or expense'),
    validate,
  ],
  updateRecord
);
router.delete('/:id', authorize('admin'), deleteRecord);

export default router;
