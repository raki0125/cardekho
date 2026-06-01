import Groq from 'groq-sdk';

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  console.warn('Warning: GROQ_API_KEY is not defined. AI features may fall back to simulated responses.');
}

const groq = new Groq({
  apiKey: apiKey || 'mock-key',
  // On client side or certain environments we might want to bypass headers or let it fail gracefully
  dangerouslyAllowBrowser: true, 
});

export default groq;
