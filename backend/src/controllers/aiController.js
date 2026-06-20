import Document from '../models/Document.js';
import AIResponse from '../models/AIResponse.js';
import { generateAIResponse } from '../services/aiService.js';

export const generateSummary = async (req, res) => {
  try {
    const { documentId, userId } = req.body;

    if (!documentId || !userId) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: documentId, userId',
      });
    }

    const doc = await Document.findById(documentId);
    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Document not found',
      });
    }

    const prompt = `Summarize the following learning material document. Make it highly clear, academic, structured, and easy to study. Use clear headings and bullet points:\n\n${doc.textContent}`;

    const responseText = await generateAIResponse(prompt);

    const aiResponse = new AIResponse({
      userId,
      documentId,
      type: 'summary',
      response: responseText,
    });

    await aiResponse.save();

    res.status(200).json({
      success: true,
      response: responseText,
    });
  } catch (error) {
    console.error('Summary Controller Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error during summary generation',
    });
  }
};

export const generateFlashcards = async (req, res) => {
  try {
    const { documentId, userId } = req.body;

    if (!documentId || !userId) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: documentId, userId',
      });
    }

    const doc = await Document.findById(documentId);
    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Document not found',
      });
    }

    const prompt = `Create a set of revision flashcards from the following learning material. Each flashcard should have a clear "Question" and a concise "Answer". Format each flashcard clearly as:\nQuestion: [Insert question here]\nAnswer: [Insert answer here]\n---\n\nMaterial:\n${doc.textContent}`;

    const responseText = await generateAIResponse(prompt);

    const aiResponse = new AIResponse({
      userId,
      documentId,
      type: 'flashcards',
      response: responseText,
    });

    await aiResponse.save();

    res.status(200).json({
      success: true,
      response: responseText,
    });
  } catch (error) {
    console.error('Flashcard Controller Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error during flashcard generation',
    });
  }
};

export const generateQuiz = async (req, res) => {
  try {
    const { documentId, userId } = req.body;

    if (!documentId || !userId) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: documentId, userId',
      });
    }

    const doc = await Document.findById(documentId);
    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Document not found',
      });
    }

    const prompt = `Generate an MCQ quiz (multiple choice questions) from the following learning material. Each question must have 4 options (A, B, C, D) and clearly specify the correct answer at the end of the question. Format the output professionally:\n\nMaterial:\n${doc.textContent}`;

    const responseText = await generateAIResponse(prompt);

    const aiResponse = new AIResponse({
      userId,
      documentId,
      type: 'quiz',
      response: responseText,
    });

    await aiResponse.save();

    res.status(200).json({
      success: true,
      response: responseText,
    });
  } catch (error) {
    console.error('Quiz Controller Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error during quiz generation',
    });
  }
};

export const askDocument = async (req, res) => {
  try {
    const { documentId, question, userId } = req.body;

    if (!documentId || !question || !userId) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: documentId, question, userId',
      });
    }

    const doc = await Document.findById(documentId);
    if (!doc) {
      return res.status(404).json({
        success: false,
        message: 'Document not found',
      });
    }

    const prompt = `You are a helpful study assistant. Answer the user's question contextually based primarily on the provided document. If the document does not contain the answer, you may use external knowledge but mention that it was not directly found in the document.\n\nDocument Context:\n${doc.textContent}\n\nUser Question: ${question}`;

    const responseText = await generateAIResponse(prompt);

    const aiResponse = new AIResponse({
      userId,
      documentId,
      type: 'chat',
      response: `Question: ${question}\nAnswer: ${responseText}`,
    });

    await aiResponse.save();

    res.status(200).json({
      success: true,
      response: responseText,
    });
  } catch (error) {
    console.error('Chat Controller Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error during document chat generation',
    });
  }
};
