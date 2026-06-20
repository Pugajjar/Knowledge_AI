import express from 'express';
import {
  generateSummary,
  generateFlashcards,
  generateQuiz,
  askDocument
} from '../controllers/aiController.js';

const router = express.Router();

router.post('/summary', generateSummary);
router.post('/flashcards', generateFlashcards);
router.post('/quiz', generateQuiz);
router.post('/chat', askDocument);

export default router;
