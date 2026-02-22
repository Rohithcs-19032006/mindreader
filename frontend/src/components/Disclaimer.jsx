import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function Disclaimer() {
  const { t } = useTranslation();
  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-calm-blue/20 dark:border-cyan-500/20 py-2.5 px-3 sm:px-4 text-center text-xs sm:text-sm text-gray-600 dark:text-cyan-200/80"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      {t('disclaimer')}
    </motion.div>
  );
}
