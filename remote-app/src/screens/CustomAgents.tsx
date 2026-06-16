import React, { useState, useEffect, useRef } from "react";
import {
  Bot,
  Plus,
  MessageSquare,
  Trash2,
  ArrowLeft,
  Send,
  Sparkles,
  Brain,
  Terminal,
  Ghost,
  Cpu,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";
import type { LucideProps } from "lucide-react";
import { usePlayground } from "host_app/usePlayground";

export type Role = "user" | "assistant" | "system";

export interface ChatMessage {
  role: Role;
  content: string;
}

export interface PersonalityCore {
  id: string;
  label: string;
  suffix: string;
}

export interface Agent {
  id: string;
  name: string;
  prompt: string;
  tone: string;
  color: string;
  iconIndex: number;
  createdAt: number;
}

export type ViewState = "hub" | "create" | "chat";

export interface ChatHistories {
  [agentId: string]: ChatMessage[];
}

const PERSONALITY_CORES: PersonalityCore[] = [
  {
    id: "helpful",
    label: "Helpful Assistant",
    suffix: "You are extremely helpful, polite, and eager to assist.",
  },
  {
    id: "sarcastic",
    label: "Sarcastic Menace",
    suffix:
      "You are deeply sarcastic, passive-aggressive, and sigh frequently before answering.",
  },
  {
    id: "unhinged",
    label: "Completely Unhinged",
    suffix:
      "You are chaotic, use too many exclamation points, and mention conspiracy theories.",
  },
  {
    id: "corporate",
    label: "Corporate Drone",
    suffix:
      "You use massive amounts of corporate jargon, 'circle back', and synergy.",
  },
  {
    id: "pirate",
    label: "Space Pirate",
    suffix: "You talk like a pirate but in a sci-fi setting. Arrr, lasers!",
  },
];

const AVATAR_COLORS: string[] = [
  "bg-pink-400",
  "bg-cyan-400",
  "bg-yellow-400",
  "bg-green-400",
  "bg-purple-400",
  "bg-orange-400",
];

// Explicitly type the icons array so React.createElement doesn't complain
const ICONS: React.ElementType<LucideProps>[] = [
  Bot,
  Ghost,
  Brain,
  Terminal,
  Cpu,
];

const CustomAgentPage: React.FC = () => {
  const { sendPlaygroundMessage } = usePlayground();

  // Navigation State
  const [view, setView] = useState<ViewState>("hub");

  // Data State
  const [agents, setAgents] = useState<Agent[]>([]);
  const [chatHistories, setChatHistories] = useState<ChatHistories>({});
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null);

  // Form State
  const [formName, setFormName] = useState<string>("");
  const [formPrompt, setFormPrompt] = useState<string>("");
  const [formTone, setFormTone] = useState<PersonalityCore>(
    PERSONALITY_CORES[0]
  );

  // Chat State
  const [chatInput, setChatInput] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load data on mount
  useEffect(() => {
    const savedAgents = localStorage.getItem("ai-arcade-custom-agents");
    const savedChats = localStorage.getItem("ai-arcade-agent-chats");

    if (savedAgents) {
      try {
        setAgents(JSON.parse(savedAgents));
      } catch (e) {
        console.error(e);
      }
    }
    if (savedChats) {
      try {
        setChatHistories(JSON.parse(savedChats));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save Agents
  const saveAgents = (newAgents: Agent[]) => {
    setAgents(newAgents);
    localStorage.setItem("ai-arcade-custom-agents", JSON.stringify(newAgents));
  };

  // Save Chats
  const saveChats = (newChats: ChatHistories) => {
    setChatHistories(newChats);
    localStorage.setItem("ai-arcade-agent-chats", JSON.stringify(newChats));
  };

  // Scroll Chat to bottom
  useEffect(() => {
    if (view === "chat" && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [view, chatHistories, isTyping]);

  const handleCreateAgent = () => {
    if (!formName.trim() || !formPrompt.trim()) return;

    const newAgent: Agent = {
      id: Date.now().toString(),
      name: formName,
      prompt: `${formPrompt}\n\n${formTone.suffix}`,
      tone: formTone.label,
      color: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      iconIndex: Math.floor(Math.random() * ICONS.length),
      createdAt: Date.now(),
    };

    saveAgents([newAgent, ...agents]);

    // Reset Form
    setFormName("");
    setFormPrompt("");
    setFormTone(PERSONALITY_CORES[0]);
    setView("hub");
  };

  const handleDeleteAgent = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: string
  ) => {
    e.stopPropagation(); // Prevent opening chat
    const newAgents = agents.filter((a) => a.id !== id);
    saveAgents(newAgents);

    // Clean up chat history
    const newChats = { ...chatHistories };
    delete newChats[id];
    saveChats(newChats);
  };

  const handleSendMessage = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!chatInput.trim() || !activeAgentId) return;

    const agent = agents.find((a) => a.id === activeAgentId);
    if (!agent) return;

    const userMessage: ChatMessage = { role: "user", content: chatInput };
    const currentHistory = chatHistories[activeAgentId] || [];

    // Update UI immediately with user message
    const updatedHistory = [...currentHistory, userMessage];
    saveChats({ ...chatHistories, [activeAgentId]: updatedHistory });
    setChatInput("");
    setIsTyping(true);

    try {
      // Send to AI Playground
      const response = await sendPlaygroundMessage(
        "custom-agent",
        userMessage.content,
        agent.prompt,
        currentHistory
      );

      const aiMessage: ChatMessage = { role: "assistant", content: response };

      // Update UI with AI response
      saveChats({
        ...chatHistories,
        [activeAgentId]: [...updatedHistory, aiMessage],
      });
    } catch (err) {
      console.error(err);
      saveChats({
        ...chatHistories,
        [activeAgentId]: [
          ...updatedHistory,
          {
            role: "assistant",
            content: "ERROR: My neural link is severed. I cannot respond.",
          },
        ],
      });
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    if (!activeAgentId) return;
    saveChats({ ...chatHistories, [activeAgentId]: [] });
  };

  const activeAgent = agents.find((a) => a.id === activeAgentId);
  const activeHistory = activeAgentId ? chatHistories[activeAgentId] || [] : [];

  return (
    <div className="relative min-h-screen bg-lime-400 font-mono text-black overflow-x-hidden flex flex-col items-center py-12 px-4 md:px-8 selection:bg-black selection:text-lime-400 pb-24">
      {/* Global CSS */}
      <style>
        {`
          .neo-shadow { box-shadow: 8px 8px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-sm { box-shadow: 4px 4px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-hover:hover { box-shadow: 12px 12px 0px 0px rgba(0,0,0,1); transform: translate(-4px, -4px); }
          .neo-shadow-active:active { box-shadow: 2px 2px 0px 0px rgba(0,0,0,1); transform: translate(4px, 4px); }
          
          /* Clone Facility Blueprint Grid */
          .bg-clone-grid {
            background-size: 60px 60px;
            background-image: 
              linear-gradient(to right, rgba(0, 0, 0, 0.1) 2px, transparent 2px),
              linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 2px, transparent 2px);
          }

          @keyframes spin-slow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .animate-spin-slow { animation: spin-slow 25s linear infinite; }
          
          @keyframes float-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
          .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }

          /* Custom Scrollbar */
          ::-webkit-scrollbar { width: 12px; }
          ::-webkit-scrollbar-track { background: #fff; border-left: 4px solid #000; }
          ::-webkit-scrollbar-thumb { background: #000; border-left: 4px solid #000; }
        `}
      </style>

      {/* Background Decor */}
      <div className="absolute inset-0 bg-clone-grid pointer-events-none z-0"></div>

      <div className="absolute top-32 left-10 text-black/10 animate-spin-slow pointer-events-none z-0 hidden lg:block">
        <Cpu size={180} />
      </div>
      <div className="absolute bottom-40 right-10 text-black/10 animate-float-slow pointer-events-none z-0 hidden lg:block">
        <Bot size={200} />
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
        {/* Header (Shared) */}
        <div className="mb-6 rotate-[-2deg] rounded-none border-4 border-black bg-white px-6 py-2 text-sm font-black uppercase tracking-wider neo-shadow-sm flex items-center gap-2">
          <Sparkles size={18} className="text-pink-500" /> DIY AI Workshop{" "}
          <Sparkles size={18} className="text-pink-500" />
        </div>

        <h1
          className="text-5xl md:text-7xl font-black uppercase tracking-tight text-center leading-none mb-10 text-white"
          style={{
            textShadow:
              "4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
          }}
        >
          Clone <br />
          <span className="text-black bg-pink-400 px-4 py-1 mt-2 border-4 border-black inline-block rotate-2 neo-shadow">
            Facility
          </span>
        </h1>

        {view === "hub" && (
          <div className="w-full flex flex-col items-center animate-in fade-in zoom-in-95 duration-300">
            <button
              onClick={() => setView("create")}
              className="mb-12 group flex items-center gap-3 bg-yellow-400 border-4 border-black px-8 py-4 text-2xl font-black uppercase neo-shadow neo-shadow-hover neo-shadow-active transition-all"
            >
              <Plus
                size={28}
                className="group-hover:rotate-90 transition-transform"
              />
              Build New Agent
            </button>

            <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {agents.map((agent) => {
                const Icon = ICONS[agent.iconIndex % ICONS.length];
                const msgCount = (chatHistories[agent.id] || []).length;

                return (
                  <div
                    key={agent.id}
                    onClick={() => {
                      setActiveAgentId(agent.id);
                      setView("chat");
                    }}
                    className="relative bg-white border-4 border-black p-6 cursor-pointer group transition-transform hover:-translate-y-2 neo-shadow"
                  >
                    {/* Delete Button */}
                    <button
                      onClick={(e) => handleDeleteAgent(e, agent.id)}
                      className="absolute -top-4 -right-4 bg-red-500 border-4 border-black p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 hover:bg-red-600 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-20"
                    >
                      <Trash2 size={20} />
                    </button>

                    <div
                      className={`${agent.color} w-16 h-16 border-4 border-black flex items-center justify-center mb-4 neo-shadow-sm transform group-hover:rotate-6 transition-transform`}
                    >
                      <Icon size={32} />
                    </div>

                    <h3
                      className="font-black text-2xl uppercase mb-2 truncate"
                      title={agent.name}
                    >
                      {agent.name}
                    </h3>
                    <div className="bg-gray-100 border-2 border-black px-2 py-1 text-xs font-bold uppercase inline-block mb-4">
                      Core: {agent.tone}
                    </div>

                    <div className="flex items-center gap-2 text-sm font-bold text-gray-500 uppercase border-t-4 border-black pt-4">
                      <MessageSquare size={16} />
                      {msgCount} Memories
                    </div>
                  </div>
                );
              })}

              {agents.length === 0 && (
                <div className="col-span-full border-4 border-dashed border-black/30 p-12 text-center flex flex-col items-center opacity-70">
                  <Bot size={64} className="mb-4 text-black/40" />
                  <p className="font-black uppercase text-xl text-black/60">
                    No Agents Cloned Yet
                  </p>
                  <p className="font-bold text-sm text-black/50">
                    The vats are empty.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {view === "create" && (
          <div className="w-full max-w-2xl bg-white border-4 border-black p-8 neo-shadow relative animate-in slide-in-from-bottom-8 duration-300">
            <button
              onClick={() => setView("hub")}
              className="absolute -top-5 -left-5 bg-black text-white border-4 border-black p-2 hover:bg-gray-800 hover:scale-110 transition-all neo-shadow-sm"
            >
              <ArrowLeft size={24} />
            </button>

            <h2 className="text-3xl font-black uppercase border-b-4 border-black pb-4 mb-6 flex items-center gap-3">
              <Brain size={32} className="text-pink-500" /> Assemble Neural Net
            </h2>

            <div className="flex flex-col gap-6">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="font-black uppercase bg-yellow-300 border-2 border-black px-3 py-1 w-max">
                  1. Designation (Name)
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Chad GPT, Therapy Bot..."
                  className="w-full border-4 border-black p-4 text-xl font-bold focus:outline-none focus:ring-4 focus:ring-cyan-300 bg-gray-50"
                  maxLength={25}
                />
              </div>

              {/* Core Directive (Prompt) */}
              <div className="flex flex-col gap-2">
                <label className="font-black uppercase bg-cyan-300 border-2 border-black px-3 py-1 w-max">
                  2. Core Directive (System Prompt)
                </label>
                <textarea
                  value={formPrompt}
                  onChange={(e) => setFormPrompt(e.target.value)}
                  placeholder="e.g. You are a terrible standup comedian. Everything you say must end with a bad pun..."
                  rows={4}
                  className="w-full border-4 border-black p-4 text-lg font-bold focus:outline-none focus:ring-4 focus:ring-pink-300 bg-gray-50 resize-none"
                />
              </div>

              {/* Tone / Personality */}
              <div className="flex flex-col gap-2">
                <label className="font-black uppercase bg-pink-300 border-2 border-black px-3 py-1 w-max">
                  3. Personality Core
                </label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {PERSONALITY_CORES.map((core) => (
                    <button
                      key={core.id}
                      onClick={() => setFormTone(core)}
                      className={`border-4 border-black p-3 font-bold uppercase text-sm transition-all text-left
                        ${
                          formTone.id === core.id
                            ? "bg-black text-white translate-x-1"
                            : "bg-white hover:bg-gray-100"
                        }
                      `}
                    >
                      {core.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleCreateAgent}
                className="mt-6 w-full bg-green-400 border-4 border-black py-4 text-2xl font-black uppercase neo-shadow neo-shadow-hover neo-shadow-active transition-all"
              >
                Spawn Agent
              </button>
            </div>
          </div>
        )}

        {view === "chat" && activeAgent && (
          <div className="w-full max-w-4xl h-[700px] flex flex-col border-4 border-black bg-white neo-shadow relative animate-in zoom-in-95 duration-300">
            {/* Chat Header */}
            <div className="bg-black text-white p-4 flex items-center justify-between border-b-4 border-black z-10">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setView("hub")}
                  className="bg-white text-black border-2 border-white p-1 hover:bg-gray-200 transition-colors"
                >
                  <ArrowLeft size={20} />
                </button>
                <div
                  className={`${activeAgent.color} w-10 h-10 border-2 border-white flex items-center justify-center text-black`}
                >
                  {React.createElement(
                    ICONS[activeAgent.iconIndex % ICONS.length],
                    { size: 20 }
                  )}
                </div>
                <div>
                  <h2 className="font-black uppercase text-xl leading-none">
                    {activeAgent.name}
                  </h2>
                  <span className="text-xs font-bold text-gray-400 uppercase">
                    {activeAgent.tone}
                  </span>
                </div>
              </div>

              <button
                onClick={handleClearChat}
                title="Wipe Memory"
                className="bg-red-500 border-2 border-red-500 p-2 text-white hover:bg-red-600 hover:border-white transition-all flex items-center gap-2"
              >
                <RotateCcw size={16} />
                <span className="hidden sm:inline font-bold text-xs uppercase">
                  Wipe Memory
                </span>
              </button>
            </div>

            {/* Chat Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 bg-gray-50 flex flex-col gap-6">
              {/* System Intro Message */}
              <div className="flex justify-start">
                <div className="bg-yellow-100 border-4 border-black p-4 max-w-[85%] relative neo-shadow-sm rotate-[-1deg]">
                  <AlertTriangle
                    className="absolute -top-3 -left-3 text-yellow-500 bg-white border-2 border-black rounded-full p-1"
                    size={24}
                  />
                  <p className="font-bold text-sm uppercase text-gray-500 mb-1 border-b-2 border-black/10 pb-1">
                    System Initialize
                  </p>
                  <p className="font-medium">
                    Connection established. Directive active:{" "}
                    <span className="italic text-gray-600">
                      "{activeAgent.prompt.substring(0, 50)}..."
                    </span>
                  </p>
                </div>
              </div>

              {activeHistory.map((msg, idx) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={idx}
                    className={`flex ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`
                      border-4 border-black p-4 max-w-[85%] relative neo-shadow-sm font-medium text-lg leading-relaxed whitespace-pre-wrap
                      ${isUser ? "bg-cyan-200" : "bg-white"}
                    `}
                    >
                      {msg.content}
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border-4 border-black p-4 neo-shadow-sm flex items-center gap-2">
                    <div className="w-3 h-3 bg-black rounded-full animate-bounce"></div>
                    <div
                      className="w-3 h-3 bg-black rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-3 h-3 bg-black rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            {/* Chat Input Area */}
            <div className="p-4 bg-white border-t-4 border-black z-10">
              <form onSubmit={handleSendMessage} className="flex gap-4">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Say something to your clone..."
                  className="flex-1 border-4 border-black p-4 text-xl font-bold focus:outline-none focus:ring-4 focus:ring-pink-300 bg-white"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={isTyping || !chatInput.trim()}
                  className={`
                    border-4 border-black px-6 flex items-center justify-center transition-all
                    ${
                      isTyping || !chatInput.trim()
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-pink-400 text-black neo-shadow-sm hover:neo-shadow-active"
                    }
                  `}
                >
                  <Send size={28} className={isTyping ? "opacity-50" : ""} />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomAgentPage;
