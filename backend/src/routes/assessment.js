import express from 'express';
import Assessment from '../models/Assessment.js';
import { ASSESSMENT_QUESTIONS } from '../data/questions.js';
import { runAnalysis } from '../services/analysisService.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/questions', (_, res) => {
  res.json(ASSESSMENT_QUESTIONS);
});

router.post('/submit', authenticate, async (req, res) => {
  try {
    const { answers } = req.body;
    if (!Array.isArray(answers) || !answers.length) return res.status(400).json({ error: 'Answers required' });
    const result = runAnalysis(answers);
    const assessment = await Assessment.create({
      userId: req.user._id,
      answers,
      result,
    });
    res.status(201).json({ assessmentId: assessment._id, result });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/history', authenticate, async (req, res) => {
  try {
    const list = await Assessment.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20)
      .select('createdAt result')
      .lean();
    res.json(list);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
