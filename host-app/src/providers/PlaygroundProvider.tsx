import { createContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

import puter from "@heyputer/puter.js";
import type {
  ChatMessage,
  PlaygroundContextType,
  PlaygroundType,
  PlaygroundUser,
} from "../types/playground";
import type { AIModel, PuterModel } from "../types/ai";
import { SYSTEM_PROMPTS } from "../config/systemPrompts";

export const PlaygroundContext = createContext<PlaygroundContextType | null>(
  null
);

interface Props {
  children: ReactNode;
}

export const PlaygroundProvider = ({ children }: Props) => {
  const [loading, setLoading] = useState(true);
  const [models, setModels] = useState<PuterModel[]>([]);

  const [model, setModel] = useState<AIModel>("");

  const [user, setUser] = useState<PlaygroundUser | null>(null);

  const [messagesSent, setMessagesSent] = useState<number>(() => {
    return Number(localStorage.getItem("ai_arcade_messages_sent") || 0);
  });

  const checkAuth = async () => {
    try {
      const signedIn = await puter.auth.isSignedIn();

      if (!signedIn) {
        setUser(null);
        return;
      }

      const currentUser = await puter.auth.getUser();

      setUser({
        id: currentUser?.uuid,
        username: currentUser?.username,
      });
      //   const models = await puter.ai.listModels();
      //   console.log(models);
      //   console.log(
      //     models.filter(
      //       (m) =>
      //         (m.name as string).includes("Gemma") ||
      //         (m.name as string).includes("Qwen") ||
      //         (m.name as string).includes("Nemotron")
      //     )
      //   );
    } catch (error) {
      console.error(error);
      setUser(null);
    }
  };

  useEffect(() => {
    const loadModels = async () => {
      try {
        const rawModels = await puter.ai.listModels();
        const availableModels: PuterModel[] = rawModels.map((model) => ({
          puterId: String(model.puterId),
          modelId: String(model.puterId ?? model.id),
          id: String(model.id),
          name: String(model.name),
          provider: String(model.provider),
          context: Number(model.context),
          max_tokens: Number(model.max_tokens),
          aliases: Array.isArray(model.aliases)
            ? model.aliases.map(String)
            : [],
        }));
        const FEATURED_MODELS = ["google", "Qwen", "Nemotron", "DeepSeek"];
        const featuredModels = availableModels.filter((m) =>
          FEATURED_MODELS.some((keyword) =>
            m.name.toLowerCase().includes(keyword.toLowerCase())
          )
        );
        const freeModels = featuredModels.filter((m) =>
          m.modelId.toLowerCase().includes("free")
        );
        // console.log("Available models:", freeModels);

        setModels(freeModels);

        if (!model && availableModels.length > 0) {
          setModel(freeModels[1].modelId);
        }
      } catch (error) {
        console.error("Failed to load models", error);
      }
    };
    loadModels();
    const initialize = async () => {
      await checkAuth();
      setLoading(false);
    };

    initialize();
  }, []);

  const signIn = async () => {
    try {
      await puter.auth.signIn();

      await checkAuth();
    } catch (error) {
      console.error(error);
    }
  };

  const signOut = async () => {
    try {
      await puter.auth.signOut();

      setUser(null);
    } catch (error) {
      console.error(error);
    }
  };

  const sendPlaygroundMessage = async (
    playground: PlaygroundType,
    message: string,
    prompt: string = "",
    history: ChatMessage[] = []
  ): Promise<string> => {
    const systemPrompt = SYSTEM_PROMPTS[playground];

    const messages = [
      {
        role: "system" as const,
        content: prompt || systemPrompt,
      },
      ...history,
      {
        role: "user" as const,
        content: message,
      },
    ];

    const response = await puter.ai.chat(messages, {
      model,
      temperature: 0.8,
    });

    const newCount = messagesSent + 1;

    setMessagesSent(newCount);

    localStorage.setItem("ai_arcade_messages_sent", String(newCount));

    const content = response?.message?.content;

    if (typeof content === "string") {
      return content;
    }

    if (Array.isArray(content)) {
      return content
        .map((item) => {
          if (typeof item === "string") {
            return item;
          }

          // handle future multimodal content
          return "";
        })
        .join("");
    }

    return "No response received.";
  };

  return (
    <PlaygroundContext.Provider
      value={{
        user,
        loading,
        messagesSent,
        model,
        models,
        setModel,
        signIn,
        signOut,
        sendPlaygroundMessage,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </PlaygroundContext.Provider>
  );
};
