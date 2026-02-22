import express from 'express';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/profile', authenticate, (req, res) => {
  res.json(req.user);
});

router.patch('/profile', authenticate, async (req, res) => {
  try {
    const { name, preferredLanguage, profileImage } = req.body;
    const updates = {};
    if (name !== undefined) updates.name = name;
    if (preferredLanguage !== undefined) updates.preferredLanguage = preferredLanguage;
    if (profileImage !== undefined) updates.profileImage = profileImage;
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-password');
    res.json(user);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
