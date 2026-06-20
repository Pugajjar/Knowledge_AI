import mongoose from 'mongoose';

const aiResponseSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    trim: true,
  },
  documentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Document',
    required: true,
  },
  type: {
    type: String,
    required: true,
    enum: ['summary', 'flashcards', 'quiz', 'chat'],
  },
  response: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const AIResponse = mongoose.model('AIResponse', aiResponseSchema);

export default AIResponse;
