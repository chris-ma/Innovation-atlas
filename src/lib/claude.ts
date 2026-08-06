import type { ChatMessage } from '../types/companion';

export type ChatResult =
  | { ok: true; reply: string }
  | { ok: false; notConfigured: true; message: string }
  | { ok: false; notConfigured: false; message: string };

type ChatContext = { studioName?: string; stageSlug?: string };

// Plain vite dev doesn't run /api/*.ts — this needs `vercel dev` locally, or a
// deployed Vercel environment. Either way this degrades to notConfigured/error
// rather than throwing, so the UI never crashes on a missing backend.
export async function sendChatMessage(messages: ChatMessage[], context?: ChatContext): Promise<ChatResult> {
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
        context,
      }),
    });

    const data = await res.json().catch(() => null);

    if (res.status === 503 && data?.error === 'not_configured') {
      return { ok: false, notConfigured: true, message: data.message ?? "Chat isn't connected yet." };
    }
    if (!res.ok) {
      return { ok: false, notConfigured: false, message: data?.message ?? 'Something went wrong. Please try again.' };
    }
    return { ok: true, reply: data?.reply ?? '' };
  } catch {
    return { ok: false, notConfigured: true, message: "Chat isn't reachable right now." };
  }
}
