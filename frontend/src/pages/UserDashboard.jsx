import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { assessment as assessmentApi } from '../api/client';

export default function UserDashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    assessmentApi.history().then(setHistory).catch(() => setHistory([])).finally(() => setLoading(false));
  }, []);

  const formatDate = (d) => {
    try {
      const date = new Date(d);
      return date.toLocaleDateString(undefined, { dateStyle: 'medium' });
    } catch {
      return '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-24">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold gradient-text mb-2">
          {t('welcomeBack')}, {user?.name || 'User'}
        </h1>
        <p className="text-gray-600 dark:text-cyan-200/80">{t('myDashboard')}</p>
      </motion.div>

      <motion.div
        className="glass rounded-2xl p-5 sm:p-6 md:p-8 mb-6 sm:mb-8 flex flex-wrap gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <button
          type="button"
          onClick={() => navigate('/assessment')}
          className="px-6 py-3 rounded-xl bg-gradient-calm text-white font-medium hover:opacity-90"
        >
          {t('startAssessment')}
        </button>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-3 rounded-xl glass hover:bg-white/20 font-medium"
        >
          Home
        </button>
      </motion.div>

      <motion.div
        className="glass rounded-2xl p-5 sm:p-6 md:p-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-xl font-semibold text-calm-blue dark:text-cyan-400 mb-4">{t('recentAssessments')}</h2>
        {loading ? (
          <p className="text-gray-500 dark:text-cyan-200/60">Loading...</p>
        ) : history.length === 0 ? (
          <p className="text-gray-500 dark:text-cyan-200/60">{t('noAssessmentsYet')}</p>
        ) : (
          <ul className="space-y-3">
            {history.map((item) => (
              <li
                key={item._id}
                className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-white/10 dark:bg-white/5 hover:bg-white/20"
              >
                <span className="text-gray-700 dark:text-cyan-100/90">{formatDate(item.createdAt)}</span>
                <span className="text-sm font-medium text-calm-green dark:text-cyan-300">
                  {item.result?.emotionalStateKey ? t(item.result.emotionalStateKey) : (item.result?.emotionalState ?? '—')}
                </span>
                <span className="text-sm text-gray-600 dark:text-cyan-200/70">
                  {typeof item.result?.stressLevelPercent === 'number' ? `${item.result.stressLevelPercent}% stress` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => navigate('/results', { state: { result: item.result } })}
                  className="text-sm text-calm-blue dark:text-cyan-400 hover:underline"
                >
                  {t('viewReport')}
                </button>
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </div>
  );
}
