export const FREE_MODELS = [
  "google/gemma-3n-e2b-it",
  "nvidia/llama-3.1-nemotron-nano-9b-v2",
  "nvidia/nemotron-3-nano-omni",
  "nvidia/nemotron-3-5-content-safety",
  "qwen/qwen3-4b",
  "qwen/qwen3.6-plus-preview",
] as const;

export type AIModel = (typeof FREE_MODELS)[number];

export interface PlaygroundUser {
  id: string;
  username?: string;
  email?: string;
  avatar?: string;
}

export interface ChatMessage {
  role: "system" | "user" | "assistant";

  content: string;
}

export interface PlaygroundContextType {
  user: PlaygroundUser | null;

  isAuthenticated: boolean;

  loading: boolean;

  messagesSent: number;

  signIn: () => Promise<void>;

  signOut: () => Promise<void>;

  model: AIModel;

  setModel: (model: AIModel) => void;

  sendPlaygroundMessage: (
    playground: PlaygroundType,

    message: string,

    history?: ChatMessage[]
  ) => Promise<string>;
}

export type PlaygroundType =
  | "battle-arena"
  | "excuse-generator"
  | "npc-generator"
  | "indian-ai-explains"
  | "dream-interpreter"
  | "fortune-cookie";
