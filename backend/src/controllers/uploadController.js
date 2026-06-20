import { processUploadedFile } from '../services/fileService.js';
import { extractTextFromFile } from '../services/documentProcessor.js';
import Document from '../models/Document.js';

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded. Please select a file.'
      });
    }

    const fileInfo = await processUploadedFile(req.file);
    const userId = req.body.userId;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'Missing required field: userId'
      });
    }

    // Extract text content
    const parsed = await extractTextFromFile(req.file.path);

    // Save metadata and parsed text in MongoDB
    const doc = new Document({
      userId,
      filename: fileInfo.originalName,
      fileType: req.file.mimetype || 'application/octet-stream',
      textContent: parsed.text
    });

    await doc.save();

    res.status(200).json({
      success: true,
      documentId: doc._id,
      filename: doc.filename,
      message: 'File uploaded and processed successfully'
    });
  } catch (error) {
    console.error('Upload controller error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error during file upload'
    });
  }
};
