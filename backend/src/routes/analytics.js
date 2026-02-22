import express from 'express';
import Assessment from '../models/Assessment.js';
import User from '../models/User.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();
router.use(authenticate);
router.use(requireAdmin);

router.get('/overview', async (req, res) => {
  try {
    const totalAssessments = await Assessment.countDocuments();
    const recent = await Assessment.find().sort({ createdAt: -1 }).limit(500).lean();
    const emotionalCounts = {};
    let stressSum = 0;
    let count = 0;
    recent.forEach((a) => {
      if (a.result?.emotionalState) {
        emotionalCounts[a.result.emotionalState] = (emotionalCounts[a.result.emotionalState] || 0) + 1;
      }
      if (typeof a.result?.stressLevelPercent === 'number') {
        stressSum += a.result.stressLevelPercent;
        count++;
      }
    });
    const avgStress = count ? Math.round(stressSum / count) : 0;
    res.json({
      totalAssessments,
      emotionalStateDistribution: emotionalCounts,
      averageStressLevel: avgStress,
      recentCount: recent.length,
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/trends', async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const list = await Assessment.find({ createdAt: { $gte: sevenDaysAgo } })
      .select('createdAt result.stressLevelPercent result.emotionalState')
      .lean();
    const byDay = {};
    list.forEach((a) => {
      const day = a.createdAt.toISOString().slice(0, 10);
      if (!byDay[day]) byDay[day] = { count: 0, stressSum: 0 };
      byDay[day].count++;
      if (typeof a.result?.stressLevelPercent === 'number') byDay[day].stressSum += a.result.stressLevelPercent;
    });
    const trends = Object.entries(byDay).map(([date, d]) => ({
      date,
      assessments: d.count,
      avgStress: d.count ? Math.round(d.stressSum / d.count) : 0,
    }));
    res.json(trends.sort((a, b) => a.date.localeCompare(b.date)));
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

router.get('/users', async (req, res) => {
  try {
    const users = await User.find().select('name email role createdAt').sort({ createdAt: -1 }).lean();
    const assessmentsByUser = await Assessment.aggregate([
      { $match: { userId: { $in: users.map((u) => u._id) } } },
      { $group: { _id: '$userId', count: { $sum: 1 }, lastAt: { $max: '$createdAt' } } },
    ]);
    const map = {};
    assessmentsByUser.forEach((a) => {
      map[a._id.toString()] = { assessmentCount: a.count, lastActivityAt: a.lastAt };
    });
    const list = users.map((u) => ({
      _id: u._id,
      name: u.name,
      email: u.email,
      role: u.role,
      createdAt: u.createdAt,
      assessmentCount: map[u._id.toString()]?.assessmentCount ?? 0,
      lastActivityAt: map[u._id.toString()]?.lastActivityAt ?? null,
    }));
    res.json(list);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
