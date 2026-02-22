import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { assessment as assessmentApi } from '../api/client';

export default function Assessment() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    assessmentApi.getQuestions().then(setQuestions).catch(() => setQuestions([])).finally(() => setLoading(false));
  }, []);

  const current = questions[step];
  const progress = questions.length ? ((step + 1) / questions.length) * 100 : 0;

  const setAnswer = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async () => {
    const payload = questions.map((q) => ({
      questionId: q.id,
      type: q.type,
      value: answers[q.id] ?? (q.type === 'scale' ? 3 : q.type === 'multiple' ? 0 : ''),
    }));
    const hasRequired = payload.every((a) => a.type === 'open' || (a.value !== undefined && a.value !== ''));
    if (!hasRequired && step < questions.length - 1) {
      setStep((s) => Math.min(s + 1, questions.length - 1));
      return;
    }
    setSubmitting(true);
    try {
      const { result } = await assessmentApi.submit(payload);
      navigate('/results', { state: { result } });
    } catch (err) {
      alert(err.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="text-center py-12">Loading questions...</div>;

  return (
    <div className="max-w-2xl mx-auto pb-24">
      <div className="h-2 rounded-full bg-white/20 dark:bg-white/10 overflow-hidden mb-8">
        <motion.div className="h-full bg-gradient-calm rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.3 }} />
      </div>

      <AnimatePresence mode="wait">
        {current && (() => {
          const qText = t(`questions.${current.id}.text`, { defaultValue: current.text }) || current.text;
          const qPlaceholder = current.type === 'open' ? (t(`questions.${current.id}.placeholder`, { defaultValue: current.placeholder }) || current.placeholder) : undefined;
          const qLabels = current.type === 'scale' ? (t(`questions.${current.id}.labels`, { returnObjects: true }) || current.labels) : undefined;
          const qOptions = current.type === 'multiple' ? (t(`questions.${current.id}.options`, { returnObjects: true }) || current.options) : undefined;
          return (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass rounded-2xl p-5 sm:p-6 md:p-8"
          >
            <h2 className="text-xl font-medium mb-6 text-gray-800 dark:text-cyan-100">{qText}</h2>

            {current.type === 'open' && (
              <textarea
                value={answers[current.id] ?? ''}
                onChange={(e) => setAnswer(current.id, e.target.value)}
                placeholder={qPlaceholder}
                className="w-full px-4 py-3 rounded-xl bg-white/20 dark:bg-white/10 border border-white/30 min-h-[120px] resize-y"
                rows={4}
              />
            )}

            {current.type === 'scale' && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-gray-600 dark:text-cyan-200/80">
                  <span>{qLabels?.[1] ?? qLabels?.['1'] ?? '1'}</span>
                  <span>{qLabels?.[5] ?? qLabels?.['5'] ?? '5'}</span>
                </div>
                <input
                  type="range"
                  min={current.min ?? 1}
                  max={current.max ?? 5}
                  value={answers[current.id] ?? 3}
                  onChange={(e) => setAnswer(current.id, Number(e.target.value))}
                  className="w-full h-3 rounded-full appearance-none bg-white/30 dark:bg-white/20 accent-calm-blue"
                />
                <p className="text-center font-medium">{answers[current.id] ?? 3}</p>
              </div>
            )}

            {current.type === 'multiple' && (
              <ul className="space-y-2">
                {(Array.isArray(qOptions) ? qOptions : current.options || []).map((opt, idx) => (
                  <li key={idx}>
                    <label className="flex items-center gap-3 p-3 rounded-xl bg-white/10 dark:bg-white/5 hover:bg-white/20 cursor-pointer">
                      <input
                        type="radio"
                        name={current.id}
                        checked={(answers[current.id] ?? null) === idx}
                        onChange={() => setAnswer(current.id, idx)}
                      />
                      <span>{opt}</span>
                    </label>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex justify-between mt-8">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="px-4 py-2 rounded-xl glass hover:bg-white/20"
              >
                {t('back')}
              </button>
              {step < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => s + 1)}
                  className="px-6 py-2 rounded-xl bg-gradient-calm text-white"
                >
                  {t('next')}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="px-6 py-2 rounded-xl bg-gradient-calm text-white disabled:opacity-50"
                >
                  {submitting ? '...' : t('submit')}
                </button>
              )}
            </div>
          </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
