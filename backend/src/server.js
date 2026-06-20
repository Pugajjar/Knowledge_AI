import './preload.js';
import app from './app.js';
import connectDatabase from './config/database.js';

const PORT = process.env.PORT || 5000;

connectDatabase();

app.listen(PORT, () => {
  console.log(`KnowledgeAI backend listening on port ${PORT}`);
});
