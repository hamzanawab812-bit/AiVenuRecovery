import "server-only";
import Groq from "groq-sdk";

let client: Groq | null = null;

function getGroqClient(): Groq {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not configured on the server.");
  }
  if (!client) {
    client = new Groq({ apiKey });
  }
  return client;
}

export function getGroqModel(): string {
  const raw = process.env.GROQ_MODEL || "openai/gpt-oss-120b";
  // sanitize common misconfig (prefix/quotes/whitespace) without logging
  return raw.trim().replace(/^groq_model=/i, "").replace(/^['"]|['"]$/g, "").trim() || "openai/gpt-oss-120b";
}

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export async function groqChat(messages: ChatMessage[]): Promise<string> {
  const groq = getGroqClient();
  const model = getGroqModel();

  const completion = await groq.chat.completions.create({
    model,
    messages,
    temperature: 0.2,
    max_completion_tokens: 4096,
  });

  const content = completion.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Groq returned an empty response.");
  }
  return content;
}
