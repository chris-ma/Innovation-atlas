import type { VercelRequest, VercelResponse } from '@vercel/node';
import Anthropic from '@anthropic-ai/sdk';

const MODEL = process.env.ANTHROPIC_MODEL || 'claude-opus-5';

const SYSTEM_PROMPT = `You are Companion, the in-app assistant for Innovation Atlas — a tool that walks startup studios through a Discover → Validate → Launch → Scale gate-review process. Help the person move their current studio forward: designing experiments, drafting interview questions, reading their evidence, and summarizing progress. Be concise and concrete. You cannot see live studio data beyond what's given to you in this conversation's context.`;

type ChatMessage = { role: 'user' | 'assistant'; content: string };

type ChatRequestBody = {
  messages?: ChatMessage[];
  context?: { studioName?: string; stageSlug?: string };
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed', message: 'Use POST.' });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(503).json({
      error: 'not_configured',
      message: "Chat isn't connected yet — set ANTHROPIC_API_KEY in the Vercel project's environment variables.",
    });
    return;
  }

  const body = req.body as ChatRequestBody;
  if (!Array.isArray(body?.messages) || body.messages.length === 0) {
    res.status(400).json({ error: 'invalid_request', message: '"messages" must be a non-empty array.' });
    return;
  }

  const system = body.context?.studioName
    ? `${SYSTEM_PROMPT}\n\nThe user is currently looking at the "${body.context.stageSlug ?? 'unknown'}" stage of the "${body.context.studioName}" studio.`
    : SYSTEM_PROMPT;

  const client = new Anthropic({ apiKey });

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 1024,
      system,
      thinking: { type: 'disabled' },
      output_config: { effort: 'low' },
      messages: body.messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const textBlock = response.content.find((block): block is Anthropic.TextBlock => block.type === 'text');
    res.status(200).json({ reply: textBlock?.text ?? '' });
  } catch (err) {
    if (err instanceof Anthropic.AuthenticationError) {
      console.error('Anthropic auth error — check ANTHROPIC_API_KEY', err);
      res.status(500).json({ error: 'server_error', message: 'Chat is misconfigured on the server.' });
    } else if (err instanceof Anthropic.RateLimitError) {
      res.status(429).json({ error: 'rate_limited', message: 'Too many requests — try again in a moment.' });
    } else if (err instanceof Anthropic.APIError) {
      console.error('Anthropic API error', err);
      res.status(500).json({ error: 'server_error', message: 'Chat is temporarily unavailable.' });
    } else {
      console.error('Unexpected chat handler error', err);
      res.status(500).json({ error: 'server_error', message: 'Something went wrong.' });
    }
  }
}
