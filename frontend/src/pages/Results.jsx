import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { jsPDF } from 'jspdf';
import AvatarExplanation from '../components/AvatarExplanation';
import TextReport from '../components/TextReport';

export default function Results() {
  const { t } = useTranslation();
  const { state } = useLocation();
  const navigate = useNavigate();
  const result = state?.result;
  const [view, setView] = useState('avatar'); // 'avatar' | 'text'

  useEffect(() => {
    if (!result) navigate('/assessment', { replace: true });
  }, [result, navigate]);

  if (!result) return null;

  const handleDownloadPdf = () => {
    const emotionalStateText = result.emotionalStateKey ? t(result.emotionalStateKey) : (result.emotionalState ?? '');
    const suggestionsList = result.suggestionKeys?.length ? result.suggestionKeys.map((k) => t(k)) : (result.suggestions ?? []);
    const copingList = result.copingKeys?.length ? result.copingKeys.map((k) => t(k)) : (result.copingTechniques ?? []);
    const resourcesList = result.resourceKeys?.length ? result.resourceKeys.map((k) => t(k)) : (result.resources ?? []);
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('MindReader – ' + t('viewReport', { defaultValue: 'Assessment Result' }), 20, 20);
    doc.setFontSize(12);
    let y = 35;
    doc.text(`${t('emotionalState')}: ${emotionalStateText}`, 20, y); y += 8;
    doc.text(`${t('stressLevel')}: ${result.stressLevelPercent}%`, 20, y); y += 8;
    doc.text(`${t('confidence')}: ${result.confidenceLevel}%`, 20, y); y += 12;
    doc.text(t('suggestions') + ':', 20, y); y += 6;
    suggestionsList.forEach((s) => { doc.text('- ' + s, 25, y); y += 6; });
    y += 4;
    doc.text(t('copingTechniques') + ':', 20, y); y += 6;
    copingList.forEach((c) => { doc.text('- ' + c, 25, y); y += 6; });
    y += 4;
    doc.text(t('resources') + ':', 20, y); y += 6;
    resourcesList.forEach((r) => { doc.text('- ' + r, 25, y); y += 6; });
    doc.text('', 20, y + 10);
    doc.text(t('disclaimer'), 20, doc.internal.pageSize.height - 15, { maxWidth: 170 });
    doc.save('mindreader-result.pdf');
  };

  return (
    <div className="max-w-4xl mx-auto pb-28 px-1 sm:px-0">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap gap-2 mb-6"
      >
        <button
          type="button"
          onClick={() => setView('avatar')}
          className={`px-4 py-2 rounded-xl ${view === 'avatar' ? 'bg-gradient-calm text-white' : 'glass'}`}
        >
          {t('listenAvatar')}
        </button>
        <button
          type="button"
          onClick={() => setView('text')}
          className={`px-4 py-2 rounded-xl ${view === 'text' ? 'bg-gradient-calm text-white' : 'glass'}`}
        >
          {t('viewReport')}
        </button>
        <button
          type="button"
          onClick={handleDownloadPdf}
          className="px-4 py-2 rounded-xl glass hover:bg-white/20"
        >
          {t('downloadPdf')}
        </button>
      </motion.div>

      {view === 'avatar' && <AvatarExplanation result={result} />}
      {view === 'text' && <TextReport result={result} />}

      <p className="mt-6 text-sm text-amber-600 dark:text-amber-400">{t('crisisNote')}</p>
    </div>
  );
}
