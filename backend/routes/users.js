import express from 'express';
import authenticate from '../middleware/authenticate.js';
import {
  getUserProfile,
  updateUserProfile,
} from '../controllers/userController.js';

const router = express.Router();

// GET /api/users/profile
router.get('/profile', authenticate, getUserProfile);

// PUT /api/users/profile
router.put('/profile', authenticate, updateUserProfile);

export default router;
