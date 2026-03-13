import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { code, language } = await request.json();

    if (!code || typeof code !== 'string') {
      return NextResponse.json(
        { error: 'Code is required and must be a string' },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured. Please add GEMINI_API_KEY to your .env.local file' },
        { status: 500 }
      );
    }

    const prompt = `You are an expert code refactoring assistant. Your task is to refactor the provided ${language || 'code'} to improve its quality, maintainability, and efficiency.

Please analyze the code and refactor it following these principles:
- Clean Code: Improve readability and clarity
- SOLID Principles: Apply where appropriate
- DRY (Don't Repeat Yourself): Eliminate code duplication
- Performance: Optimize inefficient operations
- Best Practices: Follow modern ${language || 'programming'} conventions
- Error Handling: Add or improve error handling
- Code Organization: Improve structure and modularity
- Naming: Use descriptive, meaningful names
- Comments: Add helpful comments where needed

Provide your response in the following JSON format:
{
  "refactoredCode": "the complete refactored code here",
  "explanation": "A detailed explanation of the changes made and why they improve the code. Use bullet points for clarity."
}

Here is the code to refactor:

\`\`\`${language || 'code'}
${code}
\`\`\`

IMPORTANT: Respond ONLY with valid JSON. No markdown formatting, no code blocks, just pure JSON.`;

    // Get the generative model
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash-lite',
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 8000,
      }
    });

    // Generate content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const responseContent = response.text();

    if (!responseContent) {
      throw new Error('No response from Gemini API');
    }

    // Parse the JSON response
    let parsedResponse;
    try {
      // Remove markdown code blocks if present
      const cleanedResponse = responseContent
        .replace(/```json\n?/g, '')
        .replace(/```\n?/g, '')
        .trim();
      
      parsedResponse = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error('Failed to parse Gemini response:', responseContent);
      
      // Fallback: Try to extract JSON from the response
      const jsonMatch = responseContent.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          parsedResponse = JSON.parse(jsonMatch[0]);
        } catch (e) {
          throw new Error('Invalid response format from AI');
        }
      } else {
        throw new Error('Invalid response format from AI');
      }
    }

    if (!parsedResponse.refactoredCode || !parsedResponse.explanation) {
      throw new Error('Incomplete response from AI');
    }

    return NextResponse.json({
      refactoredCode: parsedResponse.refactoredCode,
      explanation: parsedResponse.explanation,
    });

  } catch (error) {
    console.error('Refactoring error:', error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}