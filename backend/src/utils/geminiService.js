const DEFAULT_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const SYSTEM_INSTRUCTION = 'You are a helpful travel planning assistant that returns only valid JSON.';

let clientPromise;

function createServiceError(message, statusCode, publicMessage, code) {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.publicMessage = publicMessage || message;
  if (code) {
    error.code = code;
  }
  return error;
}

async function getClient() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw createServiceError(
      'GEMINI_API_KEY is not configured.',
      500,
      'Gemini API key is not configured on the server.',
      'GEMINI_API_KEY_MISSING'
    );
  }

  if (!clientPromise) {
    clientPromise = import('@google/genai')
      .then(({ GoogleGenAI }) => new GoogleGenAI({ apiKey }))
      .catch((error) => {
        clientPromise = null;
        throw createServiceError(
          `Unable to initialize Gemini SDK: ${error.message}`,
          502,
          'Gemini service is temporarily unavailable.',
          'GEMINI_SDK_UNAVAILABLE'
        );
      });
  }

  return clientPromise;
}

function buildPrompt({ destination, startDate, endDate, budget, travelStyle, interests }) {
  return `
You are an expert AI travel guide. Create a detailed day-by-day travel itinerary in JSON format.

Trip details:
- Destination: ${destination}
- Start date: ${startDate}
- End date: ${endDate}
- Budget: ${budget} (total budget in USD)
- Travel style: ${travelStyle}
- Interests: ${Array.isArray(interests) ? interests.join(', ') : interests}

Return ONLY valid JSON with this structure:
{
  "summary": "short overview of the trip",
  "totalEstimatedCost": number,
  "days": [
    {
      "day": 1,
      "date": "YYYY-MM-DD",
      "theme": "string",
      "activities": [
        { "time": "morning|afternoon|evening", "title": "string", "description": "string", "estimatedCost": number, "location": "string" }
      ]
    }
  ],
  "tips": ["string"]
}
`;
}

function stripCodeFences(text) {
  const trimmed = text.trim();
  if (trimmed.startsWith('```')) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
  }

  return trimmed;
}

function parseJsonResponse(text) {
  try {
    const parsed = JSON.parse(stripCodeFences(text));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed) || !Array.isArray(parsed.days)) {
      throw new Error('The response must contain a days array.');
    }
    parsed.days = parsed.days.map((day, index) => ({
      ...day,
      day: Number(day.day) || index + 1,
      activities: Array.isArray(day.activities) ? day.activities : [],
    }));
    parsed.tips = Array.isArray(parsed.tips) ? parsed.tips : [];
    return parsed;
  } catch (error) {
    throw createServiceError(
      `Gemini returned an invalid JSON payload: ${error.message}`,
      502,
      'Gemini returned an invalid itinerary response. Please try again.',
      'GEMINI_INVALID_JSON'
    );
  }
}

function normalizeGeminiError(error) {
  if (error && error.statusCode && error.publicMessage) {
    return error;
  }

  const message = error?.message || 'Gemini request failed.';
  const status = error?.status || error?.statusCode || error?.response?.status;
  const normalizedMessage = String(message).toLowerCase();

  if (status === 401 || /api key|unauthori[sz]ed|authentication|permission denied/.test(normalizedMessage)) {
    return createServiceError(
      'Gemini API key is invalid or unauthorized.',
      401,
      'Gemini API key is invalid or unauthorized. Check GEMINI_API_KEY.',
      'GEMINI_AUTH_ERROR'
    );
  }

  if (status === 429 || /rate limit|quota|too many requests|resource_exhausted/.test(normalizedMessage)) {
    return createServiceError(
      'Gemini rate limit exceeded.',
      429,
      'Gemini rate limit exceeded. Please try again later.',
      'GEMINI_RATE_LIMIT'
    );
  }

  if (status === 503 || /unavailable|temporarily|overloaded|internal server error/.test(normalizedMessage)) {
    return createServiceError(
      `Gemini service is temporarily unavailable: ${message}`,
      502,
      'Gemini service is temporarily unavailable. Please try again later.',
      'GEMINI_UNAVAILABLE'
    );
  }

  return createServiceError(
    `Gemini request failed: ${message}`,
    502,
    'AI generation failed. Please try again later.',
    'GEMINI_REQUEST_FAILED'
  );
}

async function generateItinerary({ destination, startDate, endDate, budget, travelStyle, interests }) {
  const client = await getClient();
  const prompt = buildPrompt({ destination, startDate, endDate, budget, travelStyle, interests });

  try {
    const response = await client.models.generateContent({
      model: DEFAULT_MODEL,
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        temperature: 0.7,
      },
    });

    const text = response?.text;
    if (!text) {
      throw createServiceError(
        'Gemini returned an empty response.',
        502,
        'Gemini returned an empty response. Please try again.',
        'GEMINI_EMPTY_RESPONSE'
      );
    }

    return parseJsonResponse(text);
  } catch (error) {
    throw normalizeGeminiError(error);
  }
}

module.exports = { generateItinerary, parseJsonResponse, buildPrompt };