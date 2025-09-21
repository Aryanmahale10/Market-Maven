import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export async function getFinanceExplanation(question: string, difficulty: 'beginner' | 'intermediate' | 'advanced' = 'beginner'): Promise<{
  response: string;
  explanation: string;
  relatedTerms: string[];
}> {
  try {
    const difficultyPrompts = {
      beginner: "Explain this like I'm 15 years old, using simple language and everyday examples.",
      intermediate: "Provide a balanced explanation with some technical terms but keep it accessible.",
      advanced: "Give a comprehensive, technical explanation suitable for someone with financial knowledge."
    };

    const prompt = `You are a finance education expert. ${difficultyPrompts[difficulty]}

Question: ${question}

Please provide a response in JSON format with the following structure:
{
  "response": "Main explanation of the concept",
  "explanation": "Additional context or examples if needed",
  "relatedTerms": ["term1", "term2", "term3"]
}

Make sure the response is engaging, accurate, and educational. Include 2-3 related finance terms that the user might want to learn about next.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a friendly, knowledgeable finance education assistant. Provide clear, accurate explanations tailored to the user's level."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      max_tokens: 1000,
      temperature: 0.7
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    
    return {
      response: result.response || "I'd be happy to help explain that financial concept!",
      explanation: result.explanation || "",
      relatedTerms: result.relatedTerms || []
    };
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw new Error(`Failed to get AI response: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function generateQuizQuestion(category: string = 'general'): Promise<{
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: string;
}> {
  try {
    const prompt = `Generate a finance quiz question for the category: ${category}

Please provide a response in JSON format with the following structure:
{
  "question": "The quiz question",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctAnswer": 1,
  "explanation": "Explanation of why the correct answer is right",
  "difficulty": "beginner|intermediate|advanced"
}

Make sure the question is educational and the explanation helps users learn. The correctAnswer should be the index (0-3) of the correct option.`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system", 
          content: "You are a finance education expert creating engaging quiz questions."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      max_tokens: 800,
      temperature: 0.8
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    
    return {
      question: result.question || "What is a basic investment principle?",
      options: result.options || ["Option A", "Option B", "Option C", "Option D"],
      correctAnswer: result.correctAnswer || 0,
      explanation: result.explanation || "This is a fundamental concept in finance.",
      difficulty: result.difficulty || "beginner"
    };
  } catch (error) {
    console.error('OpenAI quiz generation error:', error);
    throw new Error(`Failed to generate quiz question: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
