import api from './api.js';

export const generateSummary = async (documentId, userId) => {
  const response = await api.post('/api/ai/summary', { documentId, userId });
  return response.data;
};

export const generateFlashcards = async (documentId, userId) => {
  const response = await api.post('/api/ai/flashcards', { documentId, userId });
  return response.data;
};

export const generateQuiz = async (documentId, userId) => {
  const response = await api.post('/api/ai/quiz', { documentId, userId });
  return response.data;
};

export const askDocument = async (documentId, question, userId) => {
  const response = await api.post('/api/ai/chat', { documentId, question, userId });
  return response.data;
};
