import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

function getAvatarEmotion(result) {
  const stress = result?.stressLevelPercent ?? 50;
  if (stress >= 70) return 'concerned';
  if (stress >= 40) return 'thoughtful';
  return 'calm';
}

export default function AvatarExplanation({ result }) {
  const { t } = useTranslation();
  const [speaking, setSpeaking] = useState(false);
  const synthRef = useRef(null);

  const emotionalStateText = result?.emotionalStateKey ? t(result.emotionalStateKey) : (result?.emotionalState ?? '');
  const stressLevel = result?.stressLevelPercent ?? 0;
  const suggestionKeys = result?.suggestionKeys ?? [];
  const copingKeys = result?.copingKeys ?? [];
  const suggestionTexts = suggestionKeys.length ? suggestionKeys.slice(0, 2).map((k) => t(k)) : (result?.suggestions ?? []).slice(0, 2);
  const copingText = copingKeys.length ? t(copingKeys[0]) : (result?.copingTechniques?.[0] ?? '');
  const emotion = getAvatarEmotion(result);

  const script = [
    `${t('resultScriptIntro', { defaultValue: 'Based on your responses, your current emotional state appears to be' })}: ${emotionalStateText}.`,
    `${t('stressLevel')} ${stressLevel}%.`,
    suggestionTexts.length ? `${t('suggestions')}: ${suggestionTexts.join(' ')}` : '',
    copingText ? `${t('resultScriptTry', { defaultValue: 'You might try' })}: ${copingText}` : '',
  ].filter(Boolean).join(' ');

  const speak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(script);
    u.rate = 0.9;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
    synthRef.current = u;
  };

  useEffect(() => {
    return () => { if (synthRef.current) window.speechSynthesis.cancel(); };
  }, []);

  return (
    <motion.div
      className="glass rounded-2xl p-5 sm:p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 sm:gap-8"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex-shrink-0">
        <motion.div
          className="w-40 h-40 rounded-full bg-gradient-calm flex items-center justify-center text-6xl shadow-xl"
          animate={{
            scale: speaking ? [1, 1.05, 1] : 1,
            transition: speaking ? { repeat: Infinity, duration: 1.2 } : {},
          }}
        >
          {emotion === 'calm' && '😊'}
          {emotion === 'thoughtful' && '🤔'}
          {emotion === 'concerned' && '😔'}
        </motion.div>
        <button
          type="button"
          onClick={speak}
          className="mt-4 w-full py-2 rounded-xl bg-calm-blue/80 text-white hover:bg-calm-blue"
        >
          {speaking ? 'Stop' : t('listenAvatar')}
        </button>
      </div>
      <div className="flex-1">
        <p className="text-gray-700 dark:text-cyan-100/90 leading-relaxed whitespace-pre-wrap">{script}</p>
      </div>
    </motion.div>
  );
}
