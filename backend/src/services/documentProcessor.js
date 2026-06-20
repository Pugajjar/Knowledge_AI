import fs from 'fs';
import path from 'path';
import { PDFParse } from 'pdf-parse';

export const extractTextFromPDF = async (fileBuffer) => {
  try {
    const parser = new PDFParse({ data: fileBuffer });
    const result = await parser.getText();
    return {
      text: result.text || '',
      filename: '',
    };
  } catch (error) {
    throw new Error(`PDF text extraction failed: ${error.message}`);
  }
};

export const extractTextFromFile = async (filePath) => {
  if (!filePath) {
    throw new Error('File path is required for text extraction');
  }

  const filename = path.basename(filePath);
  const ext = path.extname(filePath).toLowerCase();

  try {
    let text = '';

    if (ext === '.pdf') {
      const dataBuffer = fs.readFileSync(filePath);
      const parsedData = await extractTextFromPDF(dataBuffer);
      text = parsedData.text || '';
    } else if (ext === '.txt') {
      text = fs.readFileSync(filePath, 'utf8');
    } else {
      text = `[Content of document: ${filename}]\nThis document was uploaded successfully. (Advanced parsing for ${ext} files is coming soon).`;
    }

    text = text.trim();

    if (!text) {
      throw new Error('No readable text content extracted from file.');
    }

    return {
      text,
      filename,
    };
  } catch (error) {
    console.error('Document Processor Error:', error);
    throw new Error(`Failed to extract text from document: ${error.message}`);
  }
};
