import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
const secret = process.env.JWT_SECRET || 'dev-secret';
const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

function signToken(user) {
  return jwt.sign({ userId: user._id, role: user.role }, secret, { expiresIn });
}

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, preferredLanguage, role } = req.body;
    const isAdmin = role === 'admin';
    if (await User.findOne({ email })) return res.status(400).json({ error: 'Email already registered' });
    const user = await User.create({
      name,
      email,
      password,
      preferredLanguage: preferredLanguage || 'en',
      role: isAdmin ? 'admin' : 'user',
    });
    const token = signToken(user);
    res.status(201).json({ user: { _id: user._id, name: user.name, email: user.email, role: user.role, preferredLanguage: user.preferredLanguage }, token });
  } catch (e) {
    res.status(400).json({ error: e.message || 'Signup failed' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) return res.status(401).json({ error: 'Invalid email or password' });
    const token = signToken(user);
    res.json({ user: { _id: user._id, name: user.name, email: user.email, role: user.role, preferredLanguage: user.preferredLanguage }, token });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/me', authenticate, (req, res) => {
  res.json({ user: req.user });
});

export default router;
