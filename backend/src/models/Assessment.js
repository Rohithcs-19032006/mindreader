import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema({
  questionId: String,
  type: String,
  value: mongoose.Schema.Types.Mixed,
});

const resultSchema = new mongoose.Schema({
  emotionalState: String,
  emotionalStateKey: String,
  stressLevelPercent: Number,
  confidenceLevel: Number,
  suggestions: [String],
  suggestionKeys: [String],
  copingTechniques: [String],
  copingKeys: [String],
  resources: [String],
  resourceKeys: [String],
  emotionScores: mongoose.Schema.Types.Mixed,
  rawSentiment: mongoose.Schema.Types.Mixed,
});

const assessmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  answers: [answerSchema],
  result: resultSchema,
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

export default mongoose.model('Assessment', assessmentSchema);
