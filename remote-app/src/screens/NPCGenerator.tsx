import { useState, useEffect } from "react";
import {
  UserPlus,
  Wand2,
  Swords,
  Dna,
  Shuffle,
  Quote,
  Skull,
  Trash2,
} from "lucide-react";
import { usePlayground } from "host_app/usePlayground";

const RANDOM_PROFESSIONS = [
  "Space Pirate",
  "Chai Seller",
  "Frontend Dev",
  "Bounty Hunter",
  "Necromancer",
  "HR Manager",
  "Yoga Instructor",
];
const RANDOM_PERSONALITIES = [
  "Depressed",
  "Aggressively Positive",
  "Paranoid",
  "Philosophical",
  "Passive Aggressive",
  "Overly Dramatic",
];
const RANDOM_TRAITS = [
  "Addicted to CSS",
  "Thinks they are a toaster",
  "Afraid of water",
  "Speaks in riddles",
  "Always screaming internally",
  "Owes money to a goblin",
];

type NPCStats = {
  strength: number;
  intelligence: number;
  chaos: number;
};

type NPCData = {
  name: string;
  title: string;
  lore: string;
  catchphrase: string;
  stats: NPCStats;
  visualPrompt: string;
} | null;

type SavedNPC = {
  id: string;
  data: Exclude<NPCData, null>;
  image?: string;
  timestamp: number;
};

const NpcGeneratorPage = () => {
  const { sendPlaygroundMessage } = usePlayground();

  const [loadingText, setLoadingText] = useState(false);
  const [loadingImage, setLoadingImage] = useState(false);
  const [npc, setNpc] = useState<NPCData>(null);
  const [error, setError] = useState("");
  const [savedNPCs, setSavedNPCs] = useState<SavedNPC[]>([]);

  useEffect(() => {
    // Load previously saved NPCs on component mount
    const stored = localStorage.getItem("ai-arcade-npcs");
    if (stored) {
      try {
        setSavedNPCs(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse saved NPCs", e);
      }
    }
  }, []);

  const handleDeleteNPC = (id: string) => {
    setSavedNPCs((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      localStorage.setItem("ai-arcade-npcs", JSON.stringify(updated));
      return updated;
    });
  };

  const [form, setForm] = useState({
    profession: "Cyberpunk Chai Seller",
    personality: "Philosophical",
    trait:
      "Knows the secrets of the universe but only explains them through tea metaphors",
  });

  const handleInputChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const randomizeField = (field: string, options: string[]) => {
    const randomValue = options[Math.floor(Math.random() * options.length)];
    handleInputChange(field, randomValue);
  };

  const handleGenerate = async () => {
    if (!form.profession || !form.personality || !form.trait) {
      setError("Please fill out all fields so the AI doesn't get confused.");
      return;
    }

    setLoadingText(true);
    setLoadingImage(false);
    setError("");
    setNpc(null);

    try {
      const prompt = `You are a creative character designer for a weird RPG video game.
        Create an NPC based on these inputs:
        - Profession/Class: ${form.profession}
        - Personality: ${form.personality}
        - Weird Trait: ${form.trait}
        
        Generate their name, a cool title, a short backstory (lore), a funny catchphrase, and stats out of 100.
        Also, generate a highly detailed image prompt ('visualPrompt') that can be fed into an AI image generator to draw this character.
        
        You MUST respond with ONLY a valid JSON object in this exact format:
        {
          "name": "Character Name",
          "title": "The [Adjective] [Noun]",
          "lore": "2-3 sentences of hilarious backstory.",
          "catchphrase": "A memorable quote.",
          "stats": { "strength": number, "intelligence": number, "chaos": number },
          "visualPrompt": "Detailed visual description of the character, art style, lighting, etc."
        }`;

      const textResult = await sendPlaygroundMessage(
        "npc-generator",
        "Create NPC",
        prompt
      );
      const cleanedResponse = textResult.replace(/```json\n?|```/g, "").trim();
      const parsedData = JSON.parse(cleanedResponse) as NPCData;
      setNpc(parsedData);
      setLoadingText(false);

      setLoadingImage(true);

      // Kept commented out as per your provided code
      // const imagePayload = ...
      // const imageResponse = await fetch(...)

      if (parsedData) {
        const newSavedNpc: SavedNPC = {
          id: Date.now().toString(),
          data: parsedData,
          timestamp: Date.now(),
        };
        setSavedNPCs((prev) => {
          const updated = [newSavedNpc, ...prev];
          localStorage.setItem("ai-arcade-npcs", JSON.stringify(updated));
          return updated;
        });
      }
    } catch (err) {
      console.error(err);
      setError("The cloning vat malfunctioned. Try again.");
    } finally {
      setLoadingText(false);
      setLoadingImage(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-cyan-300 font-mono text-black overflow-hidden flex flex-col items-center py-12 px-4 md:px-8 selection:bg-pink-500 selection:text-white pb-24">
      {/* Background Styling */}
      <style>
        {`
          .bg-dots {
            background-image: radial-gradient(rgba(0, 0, 0, 0.15) 3px, transparent 3px);
            background-size: 32px 32px;
          }
          
          .neo-shadow-card { box-shadow: 12px 12px 0px 0px rgba(0, 0, 0, 1); }
          .neo-shadow-red { box-shadow: 6px 6px 0px 0px #ef4444; }
          .neo-shadow-btn { box-shadow: 6px 6px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-btn:active { box-shadow: 2px 2px 0px 0px rgba(0,0,0,1); transform: translate(4px, 4px); }
          
          @keyframes glitch {
            0% { transform: translate(0) }
            20% { transform: translate(-2px, 2px) }
            40% { transform: translate(-2px, -2px) }
            60% { transform: translate(2px, 2px) }
            80% { transform: translate(2px, -2px) }
            100% { transform: translate(0) }
          }
          .animate-glitch:hover { animation: glitch 0.2s cubic-bezier(.25, .46, .45, .94) both infinite; }

          @keyframes holographic {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .foil-effect {
            background: linear-gradient(125deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.4) 30%, rgba(255,255,255,0.0) 40%, rgba(255,255,255,0.0) 100%);
            background-size: 200% 200%;
            animation: holographic 3s ease infinite;
          }
        `}
      </style>

      {/* Vibrant Polka Dot Overlay */}
      <div className="absolute inset-0 bg-dots pointer-events-none z-0"></div>

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div
          className="bg-red-500 text-white border-4 border-black px-6 py-2 mb-6 rotate-[-2deg] font-black uppercase tracking-widest text-sm flex items-center gap-2"
          style={{ boxShadow: "4px 4px 0px 0px #000" }}
        >
          <UserPlus size={18} /> Character Creation Lab
        </div>

        <h1
          className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-center leading-none mb-10 text-white"
          style={{
            textShadow:
              "4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
          }}
        >
          Generate <br />
          <span
            className="text-black bg-yellow-300 px-4 py-1 border-4 border-black mt-2 inline-block rotate-2 neo-shadow-btn"
            style={{ textShadow: "none" }}
          >
            Your NPC
          </span>
        </h1>

        <div className="flex flex-col lg:flex-row gap-12 w-full mt-4 items-start">
          {/* LEFT COLUMN: Input Form */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <div className="bg-yellow-300 text-black border-4 border-black p-6 relative neo-shadow-card">
              <h2 className="font-black text-xl uppercase border-b-4 border-black pb-4 mb-6 flex items-center gap-2">
                <Dna size={24} className="text-pink-600" /> Genetic Parameters
              </h2>

              {/* Profession Input */}
              <div className="flex flex-col gap-2 mb-6">
                <div className="flex justify-between items-end">
                  <label className="font-bold uppercase text-sm bg-black text-white px-2 py-1 border-2 border-black">
                    1. Class / Profession
                  </label>
                  <button
                    onClick={() =>
                      randomizeField("profession", RANDOM_PROFESSIONS)
                    }
                    className="text-xs font-bold text-gray-600 hover:text-black flex items-center gap-1"
                  >
                    <Shuffle size={12} /> Random
                  </button>
                </div>
                <input
                  type="text"
                  value={form.profession}
                  onChange={(e) =>
                    handleInputChange("profession", e.target.value)
                  }
                  className="w-full px-4 py-3 border-4 border-black font-bold text-lg focus:outline-none focus:ring-4 focus:ring-pink-400 bg-white"
                  placeholder="e.g. Chai Seller, Space Pirate..."
                />
              </div>

              {/* Personality Input */}
              <div className="flex flex-col gap-2 mb-6">
                <div className="flex justify-between items-end">
                  <label className="font-bold uppercase text-sm bg-black text-white px-2 py-1 border-2 border-black">
                    2. Core Personality
                  </label>
                  <button
                    onClick={() =>
                      randomizeField("personality", RANDOM_PERSONALITIES)
                    }
                    className="text-xs font-bold text-gray-600 hover:text-black flex items-center gap-1"
                  >
                    <Shuffle size={12} /> Random
                  </button>
                </div>
                <input
                  type="text"
                  value={form.personality}
                  onChange={(e) =>
                    handleInputChange("personality", e.target.value)
                  }
                  className="w-full px-4 py-3 border-4 border-black font-bold text-lg focus:outline-none focus:ring-4 focus:ring-pink-400 bg-white"
                  placeholder="e.g. Depressed, Hyperactive..."
                />
              </div>

              {/* Trait Input */}
              <div className="flex flex-col gap-2 mb-6">
                <div className="flex justify-between items-end">
                  <label className="font-bold uppercase text-sm bg-black text-white px-2 py-1 border-2 border-black">
                    3. Weird Trait
                  </label>
                  <button
                    onClick={() => randomizeField("trait", RANDOM_TRAITS)}
                    className="text-xs font-bold text-gray-600 hover:text-black flex items-center gap-1"
                  >
                    <Shuffle size={12} /> Random
                  </button>
                </div>
                <textarea
                  value={form.trait}
                  onChange={(e) => handleInputChange("trait", e.target.value)}
                  rows={2}
                  className="w-full px-4 py-3 border-4 border-black font-bold text-base focus:outline-none focus:ring-4 focus:ring-pink-400 bg-white resize-none"
                  placeholder="e.g. Thinks they are a toaster..."
                />
              </div>

              {/* Generate Button */}
              <button
                onClick={handleGenerate}
                disabled={loadingText || loadingImage}
                className={`w-full group relative flex items-center justify-center gap-3 border-4 border-black bg-pink-500 px-6 py-4 text-xl font-black uppercase transition-all duration-200 neo-shadow-btn text-white
                  ${
                    loadingText || loadingImage
                      ? "opacity-80 cursor-not-allowed grayscale"
                      : "hover:bg-pink-400"
                  }
                `}
              >
                <Wand2
                  size={24}
                  className={
                    loadingText || loadingImage
                      ? "animate-spin"
                      : "animate-glitch"
                  }
                />
                <span style={{ WebkitTextStroke: "1px black" }}>
                  {loadingText
                    ? "Writing Lore..."
                    : loadingImage
                    ? "Drawing Avatar..."
                    : "Spawn Character"}
                </span>
              </button>

              {error && (
                <div className="mt-4 bg-black text-red-500 border-4 border-red-500 p-3 font-bold uppercase text-sm tracking-widest text-center animate-pulse">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Output Card */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
            {npc && (
              <div className="w-full max-w-md animate-in zoom-in-95 duration-500 fade-in relative group text-white">
                {/* TRADING CARD BACKGROUND */}
                <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 border-8 border-black rounded-xl neo-shadow-card transform group-hover:rotate-1 transition-transform duration-300"></div>

                {/* TRADING CARD CONTENT */}
                <div className="relative w-full h-full border-8 border-black rounded-xl bg-neutral-900 overflow-hidden flex flex-col">
                  {/* Holographic foil overlay */}
                  <div className="absolute inset-0 foil-effect pointer-events-none opacity-50 z-20"></div>

                  {/* Header Area */}
                  <div className="bg-pink-500 text-black border-b-4 border-black p-4 z-10">
                    <h2 className="font-black text-3xl uppercase leading-none tracking-tight">
                      {npc.name}
                    </h2>
                    <h3 className="font-bold text-sm uppercase opacity-90 mt-1 flex items-center gap-2">
                      <Skull size={14} /> {npc.title}
                    </h3>
                  </div>

                  {/* Stats Area */}
                  <div className="grid grid-cols-3 border-b-4 border-black bg-neutral-800 z-10">
                    <div className="flex flex-col items-center justify-center p-2 border-r-4 border-black">
                      <span className="text-[10px] font-bold text-gray-400 uppercase">
                        STR
                      </span>
                      <span className="font-black text-xl text-red-400">
                        {npc.stats.strength}
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-2 border-r-4 border-black">
                      <span className="text-[10px] font-bold text-gray-400 uppercase">
                        INT
                      </span>
                      <span className="font-black text-xl text-cyan-400">
                        {npc.stats.intelligence}
                      </span>
                    </div>
                    <div className="flex flex-col items-center justify-center p-2">
                      <span className="text-[10px] font-bold text-gray-400 uppercase">
                        CHAOS
                      </span>
                      <span className="font-black text-xl text-green-400">
                        {npc.stats.chaos}
                      </span>
                    </div>
                  </div>

                  {/* Lore & Catchphrase Area */}
                  <div className="p-4 flex-grow flex flex-col gap-4 bg-neutral-900 z-10">
                    <div>
                      <span className="bg-white text-black px-1 text-[10px] font-black uppercase mb-1 inline-block">
                        Backstory
                      </span>
                      <p className="text-sm font-medium text-gray-300 leading-snug">
                        {npc.lore}
                      </p>
                    </div>

                    <div className="mt-auto bg-black border-2 border-pink-500 p-3 relative">
                      <Quote
                        size={16}
                        className="absolute -top-2 -left-2 text-pink-500 bg-neutral-900"
                      />
                      <p className="font-bold text-pink-300 italic text-sm text-center">
                        "{npc.catchphrase}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Empty state while waiting */}
            {!npc && !loadingText && (
              <div className="w-full max-w-md h-[400px] bg-white border-8 border-black neo-shadow-card flex flex-col items-center justify-center p-8 text-center rotate-[1deg]">
                <Swords size={64} className="mb-4 text-black" />
                <p className="font-black uppercase text-2xl text-black">
                  Awaiting Genetics
                </p>
                <p className="font-bold text-gray-600 mt-2 text-sm border-2 border-black bg-yellow-100 p-2">
                  Insert parameters on the left to clone a new NPC.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* --- SAVED NPCs GALLERY --- */}
        {savedNPCs.length > 0 && (
          <div className="w-full mt-24 flex flex-col items-center animate-in fade-in duration-500 text-white">
            <div className="bg-black text-white border-4 border-black px-8 py-3 mb-10 rotate-1 shadow-[6px_6px_0px_0px_rgba(236,72,153,1)] flex items-center gap-3">
              <Dna size={24} className="text-pink-500 animate-pulse" />
              <h2 className="font-black text-2xl md:text-3xl uppercase tracking-widest text-white">
                Cloning Vat History
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full pb-12">
              {savedNPCs.map((savedNpc) => (
                <div key={savedNpc.id} className="relative group">
                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeleteNPC(savedNpc.id)}
                    className="absolute -top-4 -right-4 z-50 bg-red-500 border-4 border-black p-3 rounded-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-red-600 hover:scale-110 hover:rotate-12 transition-all text-white group-hover:opacity-100 opacity-0 md:opacity-100"
                    title="Incinerate Clone"
                  >
                    <Trash2 size={20} />
                  </button>

                  {/* Mini Trading Card Layout */}
                  <div className="w-full relative transform transition-transform duration-300 hover:-translate-y-2">
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 border-8 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"></div>

                    <div className="relative w-full h-full border-8 border-black rounded-xl bg-neutral-900 overflow-hidden flex flex-col">
                      <div className="absolute inset-0 foil-effect pointer-events-none opacity-30 z-20"></div>

                      <div className="bg-pink-500 text-black border-b-4 border-black p-3 z-10 flex justify-between items-center">
                        <h2 className="font-black text-xl uppercase leading-none tracking-tight truncate pr-2">
                          {savedNpc.data.name}
                        </h2>
                      </div>

                      <div className="grid grid-cols-3 border-b-4 border-black bg-neutral-800 z-10">
                        <div className="flex flex-col items-center justify-center p-2 border-r-4 border-black">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">
                            STR
                          </span>
                          <span className="font-black text-lg text-red-400">
                            {savedNpc.data.stats.strength}
                          </span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-2 border-r-4 border-black">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">
                            INT
                          </span>
                          <span className="font-black text-lg text-cyan-400">
                            {savedNpc.data.stats.intelligence}
                          </span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-2">
                          <span className="text-[10px] font-bold text-gray-400 uppercase">
                            CHAOS
                          </span>
                          <span className="font-black text-lg text-green-400">
                            {savedNpc.data.stats.chaos}
                          </span>
                        </div>
                      </div>

                      <div className="p-3 bg-neutral-900 z-10 flex flex-col justify-center">
                        <p className="text-sm font-medium text-gray-300">
                          {savedNpc.data.lore}
                        </p>
                      </div>
                      <div className="mt-auto bg-black border-t-2 border-pink-500 p-3 relative z-10">
                        <Quote
                          size={16}
                          className="absolute -top-3 -left-2 text-pink-500 bg-neutral-900"
                        />
                        <p className="font-bold text-pink-300 italic text-sm text-center">
                          "{savedNpc.data.catchphrase}"
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NpcGeneratorPage;
