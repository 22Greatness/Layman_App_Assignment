import ENV from '../config/AppConfig';

const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${ENV.AI_MODEL}:generateContent`;

async function callGemini(prompt, systemInstruction = '') {
  try {
    const body = {
      contents: [{ parts: [{ text: prompt }] }],
    };

    if (systemInstruction) {
      body.systemInstruction = { parts: [{ text: systemInstruction }] };
    }

    const response = await fetch(`${GEMINI_URL}?key=${ENV.AI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    const json = await response.json();

    if (json.error) {
      throw new Error(json.error.message || 'Gemini API error');
    }

    const text = json.candidates?.[0]?.content?.parts?.[0]?.text || '';
    return text.trim();
  } catch (error) {
    console.error('AIService callGemini error:', error);
    throw error;
  }
}

export async function rewriteHeadline(rawHeadline) {
  const prompt = `Rewrite this news headline in simple, casual language.
Max 8 words (48-52 characters). Conversational, not formal.
Return ONLY the rewritten headline, nothing else.

Original: ${rawHeadline}`;

  try {
    const result = await callGemini(prompt);
    return result.replace(/"/g, '').trim();
  } catch {
    return rawHeadline;
  }
}

export async function generateArticleSummaries(headline, content) {
  const prompt = `You are summarizing a news article for people who don't follow the news closely.

Article headline: "${headline}"
Article content: "${content}"

Write exactly 3 summary cards. Each card must be:
- Exactly 2 sentences
- Between 28-35 words total
- Written in simple, casual, everyday language (layman's terms)
- NOT a formal summary — more like explaining to a friend

Return ONLY a JSON array of 3 strings like: ["card1 text", "card2 text", "card3 text"]
No markdown, no code blocks, just the JSON array.`;

  try {
    const result = await callGemini(prompt);
    const cleaned = result.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed) && parsed.length === 3) {
      return parsed;
    }
    throw new Error('Invalid format');
  } catch {
    return [
      'This article covers some interesting developments in the tech and business world. It breaks down what happened in terms anyone can understand.',
      'The key players involved are making moves that could change how things work going forward. Their decisions will affect everyday people and businesses alike.',
      'Looking ahead, this story could have bigger implications for the industry. Keep an eye on how things develop over the next few weeks.',
    ];
  }
}

export async function generateSuggestionChips(headline) {
  const prompt = `Given this news article: "${headline}"

Generate exactly 3 short, curious questions a reader might want to ask. Keep each under 8 words.
Respond with JSON only: {"questions": ["q1","q2","q3"]}`;

  try {
    const result = await callGemini(prompt);
    const cleaned = result.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsed = JSON.parse(cleaned);
    if (parsed.questions && parsed.questions.length === 3) {
      return parsed.questions;
    }
    throw new Error('Invalid format');
  } catch {
    return [
      'Why does this matter?',
      'Who benefits from this?',
      'What happens next?',
    ];
  }
}

export async function chatWithLayman(userMessage, articleHeadline, articleContent, chatHistory = []) {
  const systemPrompt = `You are Layman, a friendly AI assistant that explains business, tech, and startup news in simple everyday language.

You are helping the user understand this article:
Title: ${articleHeadline}
Content: ${articleContent}

Rules:
1. Always answer in 1-2 sentences maximum
2. Use simple, casual language — no jargon
3. If you don't know, say so simply
4. Stay focused on the article context`;

  let conversationContext = '';
  if (chatHistory.length > 0) {
    conversationContext = '\n\nPrevious conversation:\n' +
      chatHistory.map(m => `${m.role === 'user' ? 'User' : 'Layman'}: ${m.text}`).join('\n');
  }

  const prompt = `${conversationContext}\n\nUser: ${userMessage}\n\nRespond as Layman:`;

  try {
    return await callGemini(prompt, systemPrompt);
  } catch {
    return "Sorry, I'm having trouble right now. Try asking me again in a moment!";
  }
}
