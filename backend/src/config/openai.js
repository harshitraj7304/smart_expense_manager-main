import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY || process.env.OPEN_AI_KEY;
const openAiClient = apiKey ? new OpenAI({ apiKey }) : null;

export const openAiModel = process.env.OPENAI_MODEL || "gpt-4o-mini";

export default openAiClient;
