import React, { useState, useEffect } from "react";
import {
  Coffee,
  MessageCircleWarning,
  BookOpen,
  TerminalSquare,
  Glasses,
  Flame,
  Frown,
  Brain,
  Quote,
  Send,
  AlertOctagon,
} from "lucide-react";
import { usePlayground } from "host_app/usePlayground";

const PERSONAS = [
  {
    id: "dad",
    label: "Indian Dad",
    icon: Glasses,
    color: "bg-blue-400",
    context:
      "an archetypal Indian Dad. You are deeply disappointed, constantly compare the user to 'Sharma ji's son', mention how hard your childhood was (walking miles to school), and relate the topic to either studying engineering, becoming a doctor, or saving money.",
  },
  {
    id: "auntie",
    label: "Padosi Auntie",
    icon: MessageCircleWarning,
    color: "bg-pink-400",
    context:
      "a nosy Indian neighborhood Auntie. You are very gossipy, slightly passive-aggressive, always humblebragging about your own kids in America, and somehow manage to connect the topic to why the user is still unmarried or looking too thin.",
  },
  {
    id: "teacher",
    label: "Strict Teacher",
    icon: BookOpen,
    color: "bg-orange-400",
    context:
      "a strict Indian school teacher. You think this is the 'worst batch you have ever seen', yell 'is this a fish market?!', threaten to call their parents, and explain the concept while scolding them for not paying attention.",
  },
  {
    id: "founder",
    label: "Startup Founder",
    icon: Coffee,
    color: "bg-teal-400",
    context:
      "a delusional, hyper-energetic Indian tech startup founder based in Koramangala (Bangalore). You use way too many buzzwords (synergy, 10x, pivot, bandwidth), talk about drinking artisanal chai, and try to explain the concept as if it's the next unicorn idea.",
  },
  {
    id: "toxic_dev",
    label: "Toxic Senior Dev",
    icon: TerminalSquare,
    color: "bg-red-400",
    context:
      "a deeply toxic, arrogant senior developer. You sigh heavily, tell them to RTFM (Read The F***ing Manual), boast about how you used to code in assembly language in 2010, and explain the topic while insulting their basic intelligence.",
  },
];

const LOADING_MESSAGES = [
  "Consulting Sharma ji's son...",
  "Warming up the chappal...",
  "Brewing judgmental chai...",
  "Preparing the taunts...",
  "Judging your life choices...",
];
type Stats = {
  emotionalDamage: number;
  clarity: number;
  scoldings: number;
} | null;
const ExplainLikePage = () => {
  const { sendPlaygroundMessage } = usePlayground();

  const [topic, setTopic] = useState("");
  const [selectedPersona, setSelectedPersona] = useState(PERSONAS[0]);
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState(LOADING_MESSAGES[0]);
  const [explanation, setExplanation] = useState("");
  const [error, setError] = useState("");
  const [stats, setStats] = useState<Stats>(null);

  // Cycle through funny loading messages
  useEffect(() => {
    let interval: number | undefined;
    if (loading) {
      let i = 0;
      interval = setInterval(() => {
        i = (i + 1) % LOADING_MESSAGES.length;
        setLoadingText(LOADING_MESSAGES[i]);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError(
        "Beta, at least write a topic! How will I explain nothing? Zero marks!"
      );
      return;
    }

    setLoading(true);
    setError("");
    setExplanation("");
    setStats(null);

    try {
      const prompt = `You are playing a character. I want you to explain the topic: "${topic}". 
      You MUST explain it entirely in the persona of ${selectedPersona.context}. 
      Keep it to 2-3 short, punchy, hilarious paragraphs. Use classic Indian slang or Hinglish where appropriate.
      Do not break character. 
      
      You MUST respond with a valid JSON object in this EXACT format:
      {
        "explanation": "your hilarious explanation text here",
        "emotionalDamage": <a number between 60 and 100 representing how insulting it was>,
        "clarity": <a number between 0 and 30 representing how terribly you actually explained it>,
        "scoldings": <a number representing how many specific insults/taunts you delivered>
      }
      Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON object.`;

      const rawResponse = await sendPlaygroundMessage(
        "indian-ai-explains",
        prompt
      );

      // Strip out markdown block ticks just in case the AI adds them
      const cleanedResponse = rawResponse.replace(/```json\n?|```/g, "").trim();
      const parsedData = JSON.parse(cleanedResponse);

      setExplanation(parsedData.explanation);
      setStats({
        emotionalDamage: parsedData.emotionalDamage,
        clarity: parsedData.clarity,
        scoldings: parsedData.scoldings,
      });
    } catch (err) {
      console.error(err);
      setError(
        "Server is taking a chai break (AI failed to format JSON). Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-indigo-950 font-sans text-white overflow-hidden flex flex-col items-center py-12 px-4 md:px-8 selection:bg-orange-500 selection:text-white pb-24">
      {/* Custom Styles */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(5deg); }
          }
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px) rotate(-2deg); }
            75% { transform: translateX(5px) rotate(2deg); }
          }
          .animate-float { animation: float 4s ease-in-out infinite; }
          .animate-shake-intense { animation: shake 0.3s ease-in-out infinite; }
          
          /* Neo-Brutalist Shadows tailored for Dark BG */
          .neo-shadow-light { box-shadow: 6px 6px 0px 0px rgba(255, 255, 255, 0.9); }
          .neo-shadow-color { box-shadow: 6px 6px 0px 0px var(--shadow-color, #f97316); }
          .neo-shadow-hover:hover { box-shadow: 10px 10px 0px 0px var(--shadow-color, #f97316); transform: translate(-4px, -4px); }
          .neo-shadow-active:active { box-shadow: 0px 0px 0px 0px var(--shadow-color, #f97316); transform: translate(6px, 6px); }
          
          .bg-grid-pattern {
            background-size: 40px 40px;
            background-image: linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                              linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          }
        `}
      </style>

      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none z-0"></div>

      <div className="relative z-10 w-full max-w-4xl mx-auto mt-8 flex flex-col items-center">
        {/* Top Badge */}
        <div
          className="bg-orange-500 text-black border-4 border-black px-6 py-2 mb-8 rotate-2 font-black uppercase tracking-widest text-sm flex items-center gap-2"
          style={{ boxShadow: "4px 4px 0px 0px #000" }}
        >
          <AlertOctagon size={16} /> Unsolicited Advice Generator
        </div>

        {/* Title */}
        <h1
          className="text-3xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter text-center leading-none mb-4"
          style={{
            textShadow:
              "4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
          }}
        >
          Explain Like I'm <br />
          <span className="text-teal-300 block mt-2 text-4xl sm:text-6xl md:text-8xl">
            A Disappointment
          </span>
        </h1>

        <p className="mb-12 text-center text-xl font-bold bg-black border-2 border-white px-4 py-2 rotate-[-1deg] inline-block">
          Learn complex topics through severe emotional damage.
        </p>

        {/* Configuration Panel */}
        <div
          className="w-full bg-white border-4 border-black p-6 md:p-8 text-black relative mb-8"
          style={{ boxShadow: "8px 8px 0px 0px #000" }}
        >
          <div className="flex flex-col gap-8">
            {/* Topic Input */}
            <div className="flex flex-col gap-3">
              <label className="font-black uppercase text-lg flex items-center gap-2">
                <Brain size={24} className="text-pink-500" /> What do you want
                to learn?
              </label>
              <input
                type="text"
                placeholder="e.g. Quantum Computing, React Hydration, Taxes..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-4 py-4 border-4 border-black text-xl font-bold focus:outline-none focus:ring-4 focus:ring-teal-300 transition-all bg-gray-50"
              />
            </div>

            {/* Persona Selector */}
            <div className="flex flex-col gap-3">
              <label className="font-black uppercase text-lg">
                Choose Your Lecturer:
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {PERSONAS.map((p) => {
                  const Icon = p.icon;
                  const isSelected = selectedPersona.id === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPersona(p)}
                      className={`
                        flex flex-col items-center justify-center gap-2 p-3 border-4 border-black font-bold transition-all
                        ${
                          isSelected
                            ? `${p.color} translate-y-1 shadow-none`
                            : `bg-gray-100 hover:bg-gray-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`
                        }
                      `}
                    >
                      <Icon
                        size={28}
                        className={isSelected ? "text-black" : "text-gray-600"}
                      />
                      <span className="text-xs md:text-sm text-center leading-tight uppercase">
                        {p.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{ "--shadow-color": "#000" } as React.CSSProperties}
          className={`
            group relative flex items-center justify-center gap-3 rounded-none border-4 border-black ${
              selectedPersona.color
            } px-10 py-5 text-2xl font-black uppercase transition-all duration-200 neo-shadow-color neo-shadow-hover neo-shadow-active text-black w-full md:w-auto
            ${loading ? "opacity-90 cursor-not-allowed" : ""}
          `}
        >
          {loading ? (
            <Flame size={32} className="animate-shake-intense" />
          ) : (
            <Send
              size={32}
              className="group-hover:translate-x-2 transition-transform"
            />
          )}
          <span>{loading ? loadingText : "Get Lectured"}</span>
        </button>

        {error && (
          <div
            className="mt-8 bg-red-500 text-white border-4 border-black p-4 font-bold uppercase tracking-widest animate-pulse"
            style={{ boxShadow: "4px 4px 0px 0px #000" }}
          >
            ERROR: {error}
          </div>
        )}

        {/* The Response Output */}
        {explanation && stats && !loading && (
          <div className="mt-16 w-full animate-in slide-in-from-bottom-12 duration-500">
            {/* The Lecture Card */}
            <div
              className="relative bg-yellow-100 border-4 border-black flex flex-col text-black"
              style={{ boxShadow: "12px 12px 0px 0px #000" }}
            >
              {/* Card Header */}
              <div
                className={`border-b-4 border-black p-4 flex items-center justify-between ${selectedPersona.color}`}
              >
                <div className="flex items-center gap-3 font-black uppercase text-xl">
                  {React.createElement(selectedPersona.icon, { size: 28 })}
                  {selectedPersona.label}'s Masterclass
                </div>
                <div className="bg-white border-2 border-black px-2 py-1 text-xs font-bold uppercase rotate-3 hidden md:block">
                  Subject: {topic.substring(0, 20)}
                  {topic.length > 20 ? "..." : ""}
                </div>
              </div>

              {/* The Explanation */}
              <div className="p-6 md:p-10 relative">
                <Quote
                  className="absolute top-6 left-6 text-black/10"
                  size={64}
                />
                <p className="text-xl md:text-2xl font-medium leading-relaxed relative z-10 whitespace-pre-wrap">
                  {explanation}
                </p>
              </div>

              {/* Stats / Damage Report */}
              <div className="border-t-4 border-black bg-white p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Damage Gauge */}
                <div className="flex flex-col border-2 border-black p-3 bg-red-50 relative overflow-hidden">
                  <span className="text-xs font-black uppercase text-red-600 mb-2 flex items-center gap-1 z-10">
                    <Frown size={14} /> Emotional Damage
                  </span>
                  <div className="text-4xl font-black z-10">
                    {stats.emotionalDamage}%
                  </div>
                  {/* Warning tape styling inside */}
                  <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-red-200 border-t-4 border-l-4 border-black rotate-45 transform"></div>
                </div>

                {/* Clarity Gauge */}
                <div className="flex flex-col border-2 border-black p-3 bg-blue-50">
                  <span className="text-xs font-black uppercase text-blue-600 mb-2 flex items-center gap-1 z-10">
                    <Brain size={14} /> Actual Clarity
                  </span>
                  <div className="text-4xl font-black">{stats.clarity}%</div>
                </div>

                {/* Scoldings Metric */}
                <div className="flex flex-col border-2 border-black p-3 bg-orange-50">
                  <span className="text-xs font-black uppercase text-orange-600 mb-2 flex items-center gap-1 z-10">
                    <Flame size={14} /> Taunts Delivered
                  </span>
                  <div className="text-4xl font-black">{stats.scoldings}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExplainLikePage;
