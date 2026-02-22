import Sentiment from 'sentiment';

const sentiment = new Sentiment();

const EMOTION_KEYWORDS = {
  anxious: ['anxious', 'worry', 'worried', 'nervous', 'panic', 'fear', 'scared', 'stress', 'stressed'],
  sad: ['sad', 'down', 'depressed', 'hopeless', 'lonely', 'empty', 'cry', 'tearful'],
  angry: ['angry', 'frustrated', 'irritated', 'annoyed', 'mad'],
  calm: ['calm', 'peaceful', 'relaxed', 'good', 'fine', 'okay', 'happy', 'content'],
  overwhelmed: ['overwhelmed', 'too much', 'can\'t cope', 'exhausted', 'tired', 'drained'],
};

function analyzeText(text) {
  if (!text || typeof text !== 'string') return { score: 0, comparative: 0 };
  const r = sentiment.analyze(text);
  return { score: r.score, comparative: r.comparative };
}

function detectEmotionsFromText(text) {
  if (!text) return {};
  const lower = text.toLowerCase();
  const scores = {};
  for (const [emotion, words] of Object.entries(EMOTION_KEYWORDS)) {
    scores[emotion] = words.filter((w) => lower.includes(w)).length;
  }
  return scores;
}

function scaleToStress(scaleValue) {
  if (typeof scaleValue !== 'number') return 50;
  return Math.round(((scaleValue - 1) / 4) * 100);
}

function multipleChoiceToStress(optionIndex, totalOptions) {
  if (typeof optionIndex !== 'number') return 50;
  return Math.round((optionIndex / Math.max(totalOptions - 1, 1)) * 100);
}

export function runAnalysis(answers) {
  const allText = answers
    .filter((a) => a.type === 'open' && a.value)
    .map((a) => String(a.value))
    .join(' ');
  const sentimentResult = analyzeText(allText);
  const emotionScores = detectEmotionsFromText(allText);

  const scaleAnswers = answers.filter((a) => a.type === 'scale');
  const scaleStressSum = scaleAnswers.reduce((acc, a) => acc + scaleToStress(Number(a.value) || 3), 0);
  const scaleAvg = scaleAnswers.length ? scaleStressSum / scaleAnswers.length : 50;

  const multiAnswers = answers.filter((a) => a.type === 'multiple');
  let multiStress = 50;
  if (multiAnswers.length) {
    multiStress = multiAnswers.reduce((acc, a) => {
      const idx = Array.isArray(a.value) ? a.value[0] : a.value;
      const total = 5;
      return acc + multipleChoiceToStress(typeof idx === 'number' ? idx : 2, total);
    }, 0) / multiAnswers.length;
  }

  const textStress = sentimentResult.comparative < 0 ? 50 - sentimentResult.score * 5 : 50 + sentimentResult.score * 5;
  const stressLevelPercent = Math.round(Math.min(100, Math.max(0, (scaleAvg * 0.5 + multiStress * 0.3 + (100 - Math.max(0, Math.min(100, 50 + textStress))) * 0.2))));

  const dominantEmotion = Object.keys(emotionScores).length
    ? Object.entries(emotionScores).sort((a, b) => b[1] - a[1])[0][0]
    : (sentimentResult.score >= 0 ? 'calm' : 'sad');
  const confidenceLevel = Math.min(95, 60 + Math.abs(sentimentResult.score) * 5 + scaleAnswers.length * 2);

  const suggestionKeys = [];
  const copingKeys = [];
  const resourceKeys = ['resultResourceFriend', 'resultResourceSleep', 'resultResourceWalk'];

  if (stressLevelPercent >= 70) {
    suggestionKeys.push('resultSuggestionStressHigh');
    copingKeys.push('resultCopingBreathing', 'resultCopingGrounding');
    resourceKeys.push('resultResourceCrisis');
  } else if (stressLevelPercent >= 40) {
    suggestionKeys.push('resultSuggestionModerate');
    copingKeys.push('resultCopingBrief', 'resultCopingWin');
  } else {
    suggestionKeys.push('resultSuggestionStable');
    copingKeys.push('resultCopingRelax');
  }

  if (emotionScores.anxious > 0) {
    suggestionKeys.push('resultSuggestionAnxiety');
    copingKeys.push('resultCopingWalk');
  }
  if (emotionScores.sad > 0) {
    suggestionKeys.push('resultSuggestionSad');
  }

  const emotionalStateKey = stressLevelPercent >= 70 ? 'resultEmotionalHigh' : stressLevelPercent >= 40 ? 'resultEmotionalModerate' : 'resultEmotionalStable';

  const emotionalState = stressLevelPercent >= 70 ? 'High stress / distressed' : stressLevelPercent >= 40 ? 'Moderate stress' : 'Generally stable';
  return {
    emotionalStateKey,
    emotionalState,
    stressLevelPercent,
    confidenceLevel: Math.round(confidenceLevel),
    suggestionKeys: [...new Set(suggestionKeys)],
    copingKeys: [...new Set(copingKeys)],
    resourceKeys: [...new Set(resourceKeys)],
    emotionScores: { ...emotionScores, dominant: dominantEmotion },
    rawSentiment: sentimentResult,
  };
}
