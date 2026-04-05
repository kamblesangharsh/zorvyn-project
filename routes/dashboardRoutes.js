import express from 'express';
import {
  getSummary,
  getCategoryTotals,
  getTrends,
  getRecent,
} from '../controllers/dashboardController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/summary', getSummary);
router.get('/category', getCategoryTotals);
router.get('/trends', getTrends);
router.get('/recent', getRecent);

export default router;
