import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const TIPS = [
  'Take short breaks to breathe and stretch.',
  'Stay connected with people you trust.',
  'Keep a simple sleep schedule when possible.',
  'Small acts of kindness to yourself matter.',
  'It\'s okay to ask for support.',
];

const AFFIRMATIONS = [
  'I am allowed to take things one step at a time.',
  'My feelings are valid.',
  'I am doing the best I can right now.',
  'I deserve peace and rest.',
  'I can choose to be gentle with myself.',
];

export default function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [tipIndex, setTipIndex] = useState(0);
  const [affirmIndex, setAffirmIndex] = useState(0);
  const [breathPhase, setBreathPhase] = useState('idle'); // idle, in, hold, out

  React.useEffect(() => {
    const t1 = setInterval(() => setTipIndex((i) => (i + 1) % TIPS.length), 6000);
    const t2 = setInterval(() => setAffirmIndex((i) => (i + 1) % AFFIRMATIONS.length), 8000);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);

  const startBreath = () => {
    if (breathPhase !== 'idle') return;
    setBreathPhase('in');
    setTimeout(() => setBreathPhase('hold'), 4000);
    setTimeout(() => setBreathPhase('out'), 11000);
    setTimeout(() => setBreathPhase('idle'), 19000);
  };

  return (
    <div className="max-w-4xl mx-auto pb-24 px-1 sm:px-0">
      <motion.section
        className="text-center py-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-2">{t('appName')}</h1>
        <p className="text-lg text-gray-600 dark:text-cyan-200/80">{t('tagline')}</p>
      </motion.section>

      <motion.section
        className="glass rounded-2xl p-5 sm:p-6 md:p-8 mb-6 sm:mb-8"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.4 }}
      >
        <h2 className="text-lg font-semibold mb-3 text-calm-blue dark:text-cyan-400">{t('homeTips')}</h2>
        <p className="text-gray-700 dark:text-cyan-100/90 animate-pulse-soft">{TIPS[tipIndex]}</p>
      </motion.section>

      <motion.section
        className="glass rounded-2xl p-5 sm:p-6 md:p-8 mb-6 sm:mb-8 flex flex-col items-center"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
      >
        <h2 className="text-lg font-semibold mb-4 text-calm-green dark:text-cyan-400">{t('breathingExercise')}</h2>
        <button
          type="button"
          onClick={startBreath}
          disabled={breathPhase !== 'idle'}
          className="w-32 h-32 rounded-full bg-gradient-calm text-white font-medium flex items-center justify-center text-center shadow-lg transition-transform duration-[4s] ease-in-out disabled:opacity-70"
          style={{
            transform: breathPhase === 'in' ? 'scale(1.2)' : breathPhase === 'out' ? 'scale(0.95)' : 'scale(1)',
            transition: 'transform 4s ease-in-out',
          }}
        >
          {breathPhase === 'idle' && 'Start'}
          {breathPhase === 'in' && 'Breathe in'}
          {breathPhase === 'hold' && 'Hold'}
          {breathPhase === 'out' && 'Breathe out'}
        </button>
        <p className="mt-3 text-sm text-gray-600 dark:text-cyan-200/70">4-7-8: Inhale 4s, hold 7s, exhale 8s</p>
      </motion.section>

      <motion.section
        className="glass rounded-2xl p-5 sm:p-6 md:p-8 mb-6 sm:mb-8"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <h2 className="text-lg font-semibold mb-3 text-calm-purple dark:text-cyan-400">{t('affirmations')}</h2>
        <p className="text-gray-700 dark:text-cyan-100/90 italic animate-pulse-soft">{AFFIRMATIONS[affirmIndex]}</p>
      </motion.section>

      <motion.section
        className="text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <motion.button
          onClick={() => navigate(user ? '/dashboard' : '/login')}
          className="px-8 py-4 rounded-2xl bg-gradient-calm text-white text-lg font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-transform"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          {t('startAssessment')}
        </motion.button>
      </motion.section>
    </div>
  );
}
