import express from 'express';
import { body } from 'express-validator';
import { validate } from '../middleware/validator.js';
import {
  register,
  login,
  getUsers,
  updateRole,
  toggleStatus,
} from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    validate,
  ],
  register
);

router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('password').exists().withMessage('Password is required'),
    validate,
  ],
  login
);

// Admin only routes
router.get('/', protect, authorize('admin'), getUsers);

router.patch(
  '/:id/role',
  protect,
  authorize('admin'),
  [
    body('role').isIn(['viewer', 'analyst', 'admin']).withMessage('Invalid role'),
    validate,
  ],
  updateRole
);

router.patch(
  '/:id/status',
  protect,
  authorize('admin'),
  [
    body('isActive').isBoolean().withMessage('isActive must be a boolean'),
    validate,
  ],
  toggleStatus
);

export default router;
