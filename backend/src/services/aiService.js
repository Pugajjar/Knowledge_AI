import Groq from 'groq-sdk';

let groq;

const getGroqClient = () => {
  if (!groq) {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      throw new Error('GROQ_API_KEY is not defined in backend environment variables.');
    }
    groq = new Groq({ apiKey });
  }
  return groq;
};

export const generateAIResponse = async (prompt) => {
  try {
    const client = getGroqClient();
    const chatCompletion = await client.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'llama-3.1-8b-instant',
    });

    if (!chatCompletion || !chatCompletion.choices || chatCompletion.choices.length === 0) {
      throw new Error('Empty response returned from Groq API');
    }

    return chatCompletion.choices[0].message.content || '';
  } catch (error) {
    console.error('Groq Service Error:', error);
    throw new Error(`AI generation failed: ${error.message}`);
  }
};
