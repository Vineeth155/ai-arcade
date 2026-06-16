// types/ai.ts

export const FREE_MODELS = [
  "gemma-3n-e2b-it",
  "nvidia/llama-3.1-nemotron-nano-9b-v2",
  "nvidia/nemotron-3-nano-omni",
  "nvidia/nemotron-3-5-content-safety",
  "qwen/qwen3-4b",
  "qwen/qwen3.6-plus-preview",
] as const;

export type AIModel = string;

export interface PuterModel {
  puterId: string;
  id: string;
  name: string;
  modelId: string;
  provider: string;

  context: number;

  max_tokens: number;

  aliases: string[];

  costs?: {
    prompt_tokens: number;
    completion_tokens: number;
  };
}

export const FREE_MODEL_IDS = [
  "google/gemma-3n-e2b-it",
  "google/gemma-3n-e4b-it",
  "nvidia/nemotron-3-nano-omni",
  "nvidia/llama-3.1-nemotron-nano-9b-v2",
  "qwen/qwen3-4b",
  "qwen/qwen3.6-plus-preview",
];
