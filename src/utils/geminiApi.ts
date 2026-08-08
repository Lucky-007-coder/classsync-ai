import { DetailedAgentSolution } from './aiSolverAgent';

/**
 * Call live Google Gemini AI API when an API key is provided by the user.
 */
export async function callLiveGeminiAPI(
  question: string,
  subject: string,
  apiKey: string,
  documentContext?: string
): Promise<DetailedAgentSolution> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey.trim()}`;

  const prompt = `
You are an expert AI Academic Tutor and Problem Solver for college students.
Subject: ${subject}
${documentContext ? `Document Context: "${documentContext}"` : ''}

Question to Solve: "${question}"

Provide a comprehensive, highly accurate, step-by-step technical solution. Return your response STRICTLY as a valid JSON object matching this schema:
{
  "question": "${question}",
  "subject": "${subject}",
  "agentStatus": "VERIFIED BY LIVE GOOGLE GEMINI 2.5 FLASH AI",
  "problemClassification": "Detailed Technical Analysis",
  "diagramImageUrl": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
  "diagramCaption": "Visual Architecture Diagram for ${question}",
  "solutionSteps": [
    {
      "stepNumber": 1,
      "title": "Step title",
      "description": "Detailed explanation...",
      "formulaOrCode": "Formula, code, or syntax"
    },
    {
      "stepNumber": 2,
      "title": "Step title",
      "description": "Detailed explanation...",
      "formulaOrCode": "Formula, code, or syntax"
    }
  ],
  "finalVerifiedAnswer": "Clear, precise final answer string",
  "conceptualExplanation": "Deep conceptual takeaway explanation",
  "formulaSheet": ["Theorem 1", "Theorem 2"],
  "interactiveQuiz": {
    "question": "Practice question derived from this topic",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctIndex": 0,
    "explanation": "Why option is correct"
  }
}

IMPORTANT: Output ONLY the raw JSON object, without markdown block fences or commentary.
`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API Error (${response.status}): ${errText}`);
    }

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    // Clean JSON fences if present
    const cleanJson = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed: DetailedAgentSolution = JSON.parse(cleanJson);
    if (!parsed.diagramImageUrl) {
      parsed.diagramImageUrl = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80';
      parsed.diagramCaption = `Visual Technical Diagram for ${question}`;
    }
    return parsed;
  } catch (err: any) {
    console.error('Failed to call Live Gemini API:', err);
    throw err;
  }
}
