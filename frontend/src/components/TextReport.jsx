import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

function getTranslatedList(result, keyAttr, keysAttr) {
  if (result?.[keysAttr]?.length) return result[keysAttr].map((k) => t(k));
  return result?.[keyAttr] ?? [];
}

export default function TextReport({ result }) {
  const { t } = useTranslation();
  const stressLevel = result?.stressLevelPercent ?? 0;
  const confidenceLevel = result?.confidenceLevel ?? 0;
  const emotionalState = result?.emotionalStateKey ? t(result.emotionalStateKey) : (result?.emotionalState ?? '');
  const suggestions = getTranslatedList(result, 'suggestions', 'suggestionKeys');
  const copingTechniques = getTranslatedList(result, 'copingTechniques', 'copingKeys');
  const resources = getTranslatedList(result, 'resources', 'resourceKeys');
  const emotionScores = result?.emotionScores ?? {};

  return (
    <motion.div
      className="glass rounded-2xl p-5 sm:p-6 md:p-8 space-y-6 sm:space-y-8"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div>
        <h2 className="text-xl font-semibold text-calm-blue dark:text-cyan-400 mb-4">{t('emotionalState')}</h2>
        <p className="text-lg font-medium text-gray-800 dark:text-cyan-100">{emotionalState}</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-cyan-300 mb-2">{t('stressLevel')}</h3>
          <div className="h-4 rounded-full bg-white/20 dark:bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-amber-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${stressLevel}%` }}
              transition={{ duration: 0.8 }}
            />
          </div>
          <p className="text-2xl font-bold mt-1">{stressLevel}%</p>
        </div>
        <div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-cyan-300 mb-2">{t('confidence')}</h3>
          <div className="h-4 rounded-full bg-white/20 dark:bg-white/10 overflow-hidden">
            <motion.div
              className="h-full bg-calm-green rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${confidenceLevel}%` }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
          </div>
          <p className="text-2xl font-bold mt-1">{confidenceLevel}%</p>
        </div>
      </div>

      {Object.keys(emotionScores).filter((k) => k !== 'dominant' && emotionScores[k] > 0).length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-cyan-300 mb-2">Emotion indicators</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(emotionScores)
              .filter(([k, v]) => k !== 'dominant' && typeof v === 'number' && v > 0)
              .map(([key]) => (
                <span key={key} className="px-3 py-1 rounded-full bg-white/20 dark:bg-white/10 text-sm capitalize">
                  {key}
                </span>
              ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-lg font-semibold text-calm-green dark:text-cyan-400 mb-3">{t('suggestions')}</h3>
        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-cyan-100/90">
          {suggestions.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-calm-purple dark:text-cyan-400 mb-3">{t('copingTechniques')}</h3>
        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-cyan-100/90">
          {copingTechniques.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-calm-blue dark:text-cyan-400 mb-3">{t('resources')}</h3>
        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-cyan-100/90">
          {resources.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
