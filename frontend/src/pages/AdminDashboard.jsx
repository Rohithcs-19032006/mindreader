import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { analytics } from '../api/client';

export default function AdminDashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [overview, setOverview] = useState(null);
  const [trends, setTrends] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    if (user.role !== 'admin') {
      navigate('/dashboard', { replace: true });
      return;
    }
    Promise.all([analytics.overview(), analytics.trends(), analytics.users()])
      .then(([o, tr, u]) => {
        setOverview(o);
        setTrends(tr);
        setUsers(u);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  if (loading) return <div className="text-center py-12">Loading analytics...</div>;
  if (error) return <div className="text-center py-12 text-red-500">{error}</div>;

  const dist = overview?.emotionalStateDistribution ?? {};
  const distEntries = Object.entries(dist);

  return (
    <div className="max-w-5xl mx-auto pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <motion.h1
          className="text-3xl font-bold gradient-text"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {t('adminDashboard')} – {t('analytics')}
        </motion.h1>
        <a href="/" className="text-sm text-calm-blue dark:text-cyan-400 hover:underline">← Home</a>
      </div>
      <p className="text-sm text-gray-600 dark:text-cyan-200/80 mb-6">Aggregate analytics are anonymous. User list below is for admin oversight only.</p>

      <motion.div
        className="glass rounded-2xl p-5 sm:p-6 md:p-8 mb-6 sm:mb-8 overflow-x-auto"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
      >
        <h2 className="text-lg font-semibold text-calm-blue dark:text-cyan-400 mb-4">Registered users & activity</h2>
        {users.length === 0 ? (
          <p className="text-gray-500 dark:text-cyan-200/60">No users yet.</p>
        ) : (
          <div className="min-w-[280px]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-calm-blue/20 dark:border-cyan-500/20">
                  <th className="py-2 pr-2 font-medium">Name</th>
                  <th className="py-2 pr-2 font-medium hidden sm:table-cell">Email</th>
                  <th className="py-2 pr-2 font-medium">Role</th>
                  <th className="py-2 pr-2 font-medium">Assessments</th>
                  <th className="py-2 pr-2 font-medium">Last activity</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b border-calm-blue/10 dark:border-cyan-500/10">
                    <td className="py-2 pr-2 text-gray-800 dark:text-cyan-100/90">{u.name}</td>
                    <td className="py-2 pr-2 text-gray-600 dark:text-cyan-200/80 hidden sm:table-cell">{u.email}</td>
                    <td className="py-2 pr-2">
                      <span className={u.role === 'admin' ? 'text-calm-purple font-medium' : 'text-gray-600 dark:text-cyan-200/80'}>{u.role}</span>
                    </td>
                    <td className="py-2 pr-2 font-medium">{u.assessmentCount ?? 0}</td>
                    <td className="py-2 pr-2 text-gray-600 dark:text-cyan-200/80">
                      {u.lastActivityAt ? new Date(u.lastActivityAt).toLocaleDateString(undefined, { dateStyle: 'short' }) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <motion.div
          className="glass rounded-2xl p-5 sm:p-6 md:p-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-lg font-semibold text-calm-blue dark:text-cyan-400 mb-2">{t('totalAssessments')}</h2>
          <p className="text-3xl font-bold">{overview?.totalAssessments ?? 0}</p>
        </motion.div>
        <motion.div
          className="glass rounded-2xl p-5 sm:p-6 md:p-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-lg font-semibold text-calm-green dark:text-cyan-400 mb-2">{t('avgStress')}</h2>
          <p className="text-3xl font-bold">{overview?.averageStressLevel ?? 0}%</p>
        </motion.div>
      </div>

      <motion.div
        className="glass rounded-2xl p-5 sm:p-6 md:p-8 mb-6 sm:mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-lg font-semibold text-calm-purple dark:text-cyan-400 mb-4">{t('emotionalTrends')}</h2>
        {distEntries.length === 0 ? (
          <p className="text-gray-500 dark:text-cyan-200/60">No distribution data yet.</p>
        ) : (
          <ul className="space-y-2">
            {distEntries.map(([state, count]) => (
              <li key={state} className="flex justify-between items-center">
                <span className="text-gray-700 dark:text-cyan-100/90">{state}</span>
                <span className="font-medium">{count}</span>
              </li>
            ))}
          </ul>
        )}
      </motion.div>

      <motion.div
        className="glass rounded-2xl p-5 sm:p-6 md:p-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-lg font-semibold text-calm-blue dark:text-cyan-400 mb-4">Trends (last 7 days)</h2>
        {trends.length === 0 ? (
          <p className="text-gray-500 dark:text-cyan-200/60">No trend data yet.</p>
        ) : (
          <div className="space-y-3">
            {trends.map((d) => (
              <div key={d.date} className="flex justify-between items-center text-sm">
                <span>{d.date}</span>
                <span>Assessments: {d.assessments}, Avg stress: {d.avgStress}%</span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
