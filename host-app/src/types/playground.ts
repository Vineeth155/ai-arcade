import type { AIModel, PuterModel } from "./ai";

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

  models: PuterModel[];

  setModel: (model: AIModel) => void;

  sendPlaygroundMessage: (
    playground: PlaygroundType,

    message: string,

    prompt?: string,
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
