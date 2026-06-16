import { useState } from "react";
import {
  Siren,
  AlertTriangle,
  FileWarning,
  ShieldAlert,
  Briefcase,
  HeartCrack,
  GraduationCap,
  Ghost,
  MessageSquare,
  Activity,
  Pencil,
} from "lucide-react";
import { usePlayground } from "host_app/usePlayground";

type Situation = {
  id: string;
  label: string;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
};

type Stats = {
  confidence: number;
  survival: number;
  hr: string;
  receiptId: string;
} | null;

const SITUATIONS = [
  { id: "standup", label: "Missed Standup", icon: Briefcase },
  { id: "late", label: "Late to Work", icon: Siren },
  { id: "deadline", label: "Missed Deadline", icon: FileWarning },
  { id: "college", label: "Skipped Class", icon: GraduationCap },
  { id: "anniversary", label: "Forgot Anniversary", icon: HeartCrack },
  { id: "ghosted", label: "Ghosted a Text", icon: Ghost },
];

const TARGETS = [
  { id: "boss", label: "My Boss" },
  { id: "tech_lead", label: "Tech Lead" },
  { id: "professor", label: "Professor" },
  { id: "partner", label: "My Partner" },
  { id: "friend", label: "Best Friend" },
  { id: "mom", label: "My Mom" },
];

const VIBES = [
  { id: "plausible", label: "Plausible (Boring)" },
  { id: "suspect", label: "Slightly Suspect" },
  { id: "scifi", label: "Sci-Fi / Paranormal" },
  { id: "unhinged", label: "Completely Unhinged" },
];

const ExcuseGeneratorPage = () => {
  const { sendPlaygroundMessage } = usePlayground();

  const [loading, setLoading] = useState(false);
  const [excuse, setExcuse] = useState("");
  const [stats, setStats] = useState<Stats>(null);
  const [error, setError] = useState("");

  const [selections, setSelections] = useState({
    situation: SITUATIONS[0],
    target: TARGETS[0],
    vibe: VIBES[3],
  });

  const [customValues, setCustomValues] = useState({
    situation: "",
    target: "",
    vibe: "",
  });

  const updateSelection = (category: string, value: Situation) => {
    setSelections((prev) => ({ ...prev, [category]: value }));
  };

  const handleCustomInput = (
    category: string,
    value: string,
    defaultLabel: string
  ) => {
    setCustomValues((prev) => ({ ...prev, [category]: value }));
    updateSelection(category, {
      id: "custom",
      label: value.trim() !== "" ? value : defaultLabel,
      icon: Pencil,
    });
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setExcuse("");
    setStats(null);

    try {
      const prompt = `You are an absurd excuse generator. 
        Situation: ${selections.situation.label}. 
        Person I am making the excuse to: ${selections.target.label}. 
        Seriousness/Vibe: ${selections.vibe.label}. 
        
        Generate a 1-2 sentence excuse that fits this vibe. Make it funny, creative, and written in the first person ("I couldn't make it because...").
        
        You MUST respond with a valid JSON object in this EXACT format:
        {
          "excuse": "your hilarious excuse text here",
          "confidence": <a number between 0 and 100 representing how confidently it can be delivered>,
          "survival": <a number between 0 and 100 representing the odds of survival/keeping the job/relationship>,
          "hr": "A short verdict (max 4 words) with an emoji, e.g., 'Straight to Jail ⚖️' or 'Promoted 📈'"
        }
        Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON object.`;

      const rawResponse = await sendPlaygroundMessage(
        "excuse-generator",
        prompt
      );

      // Strip out markdown block ticks just in case the AI adds them
      const cleanedResponse = rawResponse.replace(/```json\n?|```/g, "").trim();
      const parsedData = JSON.parse(cleanedResponse);

      setExcuse(parsedData.excuse);
      setStats({
        confidence: parsedData.confidence,
        survival: parsedData.survival,
        hr: parsedData.hr,
        receiptId: Math.random().toString(36).substr(2, 9).toUpperCase(), // Keep the receipt ID random for UI
      });
    } catch (err) {
      console.error(err);
      setError(
        "The excuse machine jammed. (AI failed to format response. Try again!)"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-green-300 font-mono text-black overflow-hidden flex flex-col items-center py-12 px-4 md:px-8 selection:bg-purple-500 selection:text-white pb-24">
      <style>
        {`
            @keyframes panic {
              0%, 100% { transform: rotate(-2deg) scale(1); }
              50% { transform: rotate(2deg) scale(1.05); }
            }
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-100%); }
            }
            .animate-panic { animation: panic 0.2s ease-in-out infinite; }
            .animate-marquee { display: inline-block; animation: marquee 15s linear infinite; white-space: nowrap; }
            
            /* Neo-Brutalist Shadows */
            .neo-shadow { box-shadow: 6px 6px 0px 0px rgba(0,0,0,1); }
            .neo-shadow-sm { box-shadow: 3px 3px 0px 0px rgba(0,0,0,1); }
            .neo-shadow-hover:hover { box-shadow: 10px 10px 0px 0px rgba(0,0,0,1); transform: translate(-4px, -4px); }
            .neo-shadow-active:active { box-shadow: 0px 0px 0px 0px rgba(0,0,0,1); transform: translate(6px, 6px); }
          `}
      </style>

      {/* Hazard Warning Tape Background */}
      <div className="absolute top-0 left-0 w-full overflow-hidden bg-yellow-400 border-b-4 border-black py-1 z-20 flex">
        <div className="animate-marquee font-black text-sm uppercase tracking-widest flex items-center">
          <AlertTriangle size={16} className="mx-4 inline" /> DO NOT USE IN REAL
          LIFE
          <AlertTriangle size={16} className="mx-4 inline" /> 100% FICTIONAL
          EXCUSES
          <AlertTriangle size={16} className="mx-4 inline" /> MAY CAUSE
          TERMINATION
          <AlertTriangle size={16} className="mx-4 inline" /> DO NOT USE IN REAL
          LIFE
          <AlertTriangle size={16} className="mx-4 inline" /> 100% FICTIONAL
          EXCUSES
          <AlertTriangle size={16} className="mx-4 inline" /> MAY CAUSE
          TERMINATION
        </div>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto mt-12 flex flex-col items-center">
        {/* Title Section */}
        <div className="bg-white border-4 border-black px-6 py-3 mb-6 rotate-[-2deg] neo-shadow-sm">
          <h2 className="font-black text-xl md:text-2xl uppercase tracking-tighter flex items-center gap-2">
            <ShieldAlert className="text-red-500" />
            Excuse-O-Matic 9000
          </h2>
        </div>

        <h1
          className="text-5xl md:text-7xl font-black uppercase tracking-tight text-center leading-none mb-10 text-white"
          style={{
            textShadow:
              "4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
          }}
        >
          Get Out Of <br />
          <span className="text-purple-500 bg-white px-4 border-4 border-black mt-2 inline-block rotate-2 neo-shadow">
            Trouble Free
          </span>
        </h1>

        {/* Configuration Panel */}
        <div className="w-full bg-white border-4 border-black p-6 md:p-8 neo-shadow relative mb-8">
          <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-gray-300 border-2 border-black"></div>
          <div className="absolute top-2 right-2 w-3 h-3 rounded-full bg-gray-300 border-2 border-black"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Situation Selector */}
            <div className="flex flex-col gap-2">
              <label className="font-black uppercase text-sm bg-purple-300 border-2 border-black px-2 py-1 inline-block w-max">
                1. The Crime
              </label>
              <div className="flex flex-col gap-2 mt-2">
                {SITUATIONS.map((sit) => {
                  const Icon = sit.icon;
                  const isSelected = selections.situation.id === sit.id;
                  return (
                    <button
                      key={sit.id}
                      onClick={() => updateSelection("situation", sit)}
                      className={`flex items-center gap-3 px-3 py-2 border-2 border-black font-bold text-sm transition-all text-left
                          ${
                            isSelected
                              ? "bg-black text-white translate-x-2"
                              : "bg-gray-100 hover:bg-gray-200"
                          }
                        `}
                    >
                      <Icon
                        size={16}
                        className={
                          isSelected ? "text-purple-400" : "text-gray-500"
                        }
                      />
                      {sit.label}
                    </button>
                  );
                })}
                <div className="relative mt-2">
                  <div
                    className={`absolute left-3 top-1/2 -translate-y-1/2 ${
                      selections.situation.id === "custom"
                        ? "text-purple-400"
                        : "text-gray-500"
                    }`}
                  >
                    <Pencil size={16} />
                  </div>
                  <input
                    type="text"
                    placeholder="Or type your own..."
                    value={customValues.situation}
                    onChange={(e) =>
                      handleCustomInput(
                        "situation",
                        e.target.value,
                        "Unspecified crime"
                      )
                    }
                    onFocus={(e) =>
                      handleCustomInput(
                        "situation",
                        e.target.value,
                        "Unspecified crime"
                      )
                    }
                    className={`w-full pl-9 pr-3 py-2 border-2 border-black font-bold text-sm transition-all outline-none
                        ${
                          selections.situation.id === "custom"
                            ? "bg-black text-white placeholder-gray-500 translate-x-2"
                            : "bg-white text-black placeholder-gray-400 focus:translate-x-2"
                        }
                      `}
                  />
                </div>
              </div>
            </div>

            {/* Target Selector */}
            <div className="flex flex-col gap-2">
              <label className="font-black uppercase text-sm bg-orange-400 border-2 border-black px-2 py-1 inline-block w-max">
                2. The Victim
              </label>
              <div className="flex flex-col gap-2 mt-2">
                {TARGETS.map((target) => {
                  const isSelected = selections.target.id === target.id;
                  return (
                    <button
                      key={target.id}
                      onClick={() => updateSelection("target", target)}
                      className={`px-3 py-2 border-2 border-black font-bold text-sm transition-all text-left
                          ${
                            isSelected
                              ? "bg-black text-white translate-x-2"
                              : "bg-gray-100 hover:bg-gray-200"
                          }
                        `}
                    >
                      {target.label}
                    </button>
                  );
                })}
                <div className="relative mt-2">
                  <div
                    className={`absolute left-3 top-1/2 -translate-y-1/2 ${
                      selections.target.id === "custom"
                        ? "text-orange-400"
                        : "text-gray-500"
                    }`}
                  >
                    <Pencil size={16} />
                  </div>
                  <input
                    type="text"
                    placeholder="Or type your own..."
                    value={customValues.target}
                    onChange={(e) =>
                      handleCustomInput(
                        "target",
                        e.target.value,
                        "Someone important"
                      )
                    }
                    onFocus={(e) =>
                      handleCustomInput(
                        "target",
                        e.target.value,
                        "Someone important"
                      )
                    }
                    className={`w-full pl-9 pr-3 py-2 border-2 border-black font-bold text-sm transition-all outline-none
                        ${
                          selections.target.id === "custom"
                            ? "bg-black text-white placeholder-gray-500 translate-x-2"
                            : "bg-white text-black placeholder-gray-400 focus:translate-x-2"
                        }
                      `}
                  />
                </div>
              </div>
            </div>

            {/* Vibe Selector */}
            <div className="flex flex-col gap-2">
              <label className="font-black uppercase text-sm bg-cyan-300 border-2 border-black px-2 py-1 inline-block w-max">
                3. The Audacity
              </label>
              <div className="flex flex-col gap-2 mt-2">
                {VIBES.map((vibe) => {
                  const isSelected = selections.vibe.id === vibe.id;
                  return (
                    <button
                      key={vibe.id}
                      onClick={() => updateSelection("vibe", vibe)}
                      className={`px-3 py-2 border-2 border-black font-bold text-sm transition-all text-left
                          ${
                            isSelected
                              ? "bg-black text-white translate-x-2"
                              : "bg-gray-100 hover:bg-gray-200"
                          }
                        `}
                    >
                      {vibe.label}
                    </button>
                  );
                })}
                <div className="relative mt-2">
                  <div
                    className={`absolute left-3 top-1/2 -translate-y-1/2 ${
                      selections.vibe.id === "custom"
                        ? "text-cyan-400"
                        : "text-gray-500"
                    }`}
                  >
                    <Pencil size={16} />
                  </div>
                  <input
                    type="text"
                    placeholder="Or type your own..."
                    value={customValues.vibe}
                    onChange={(e) =>
                      handleCustomInput(
                        "vibe",
                        e.target.value,
                        "Unpredictable vibe"
                      )
                    }
                    onFocus={(e) =>
                      handleCustomInput(
                        "vibe",
                        e.target.value,
                        "Unpredictable vibe"
                      )
                    }
                    className={`w-full pl-9 pr-3 py-2 border-2 border-black font-bold text-sm transition-all outline-none
                        ${
                          selections.vibe.id === "custom"
                            ? "bg-black text-white placeholder-gray-500 translate-x-2"
                            : "bg-white text-black placeholder-gray-400 focus:translate-x-2"
                        }
                      `}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Panic Button */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={`
              group relative flex items-center justify-center gap-4 rounded-full border-4 border-black bg-red-500 px-12 py-6 text-2xl font-black uppercase transition-all duration-200 neo-shadow neo-shadow-hover neo-shadow-active text-white
              ${loading ? "opacity-90 cursor-not-allowed bg-red-600" : ""}
            `}
        >
          <Siren
            size={36}
            className={
              loading
                ? "animate-panic text-yellow-300"
                : "group-hover:animate-panic text-white"
            }
          />
          <span style={{ WebkitTextStroke: "1px black" }}>
            {loading ? "Fabricating Lies..." : "Generate Alibi"}
          </span>
        </button>

        {error && (
          <div className="mt-8 bg-black text-red-500 border-4 border-red-500 p-4 neo-shadow-sm font-bold uppercase tracking-widest animate-pulse">
            SYSTEM FAILURE: {error}
          </div>
        )}

        {/* The Receipt Output */}
        {excuse && stats && !loading && (
          <div className="mt-16 w-full max-w-2xl animate-in slide-in-from-bottom-8 duration-500">
            <div className="relative bg-yellow-50 border-4 border-black neo-shadow rotate-[1deg] flex flex-col">
              {/* Receipt Header */}
              <div className="border-b-4 border-black border-dashed p-6 text-center bg-white">
                <h3 className="font-black text-2xl uppercase tracking-widest mb-1">
                  Official Alibi
                </h3>
                <p className="text-xs font-bold text-gray-500 uppercase">
                  Receipt No: #{stats.receiptId}
                </p>
              </div>

              {/* The Excuse */}
              <div className="p-8">
                <MessageSquare className="mb-4 text-purple-400" size={32} />
                <p className="text-2xl md:text-3xl font-bold leading-relaxed text-black">
                  "{excuse}"
                </p>
              </div>

              {/* Stats Section */}
              <div className="border-t-4 border-black border-dashed p-6 bg-gray-100 flex flex-col gap-4">
                <h4 className="font-black uppercase text-sm mb-2 flex items-center gap-2">
                  <Activity size={16} /> Survival Analytics
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Confidence Gauge */}
                  <div className="bg-white border-2 border-black p-3 flex flex-col">
                    <span className="text-xs font-bold uppercase text-gray-500 mb-1">
                      Confidence Score
                    </span>
                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-black">
                        {stats.confidence}%
                      </span>
                      <div className="w-full h-4 border-2 border-black bg-gray-200 mb-1">
                        <div
                          className="h-full bg-purple-500 border-r-2 border-black transition-all duration-1000"
                          style={{ width: `${stats.confidence}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Survival Gauge */}
                  <div className="bg-white border-2 border-black p-3 flex flex-col">
                    <span className="text-xs font-bold uppercase text-gray-500 mb-1">
                      Survival Odds
                    </span>
                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-black">
                        {stats.survival}%
                      </span>
                      <div className="w-full h-4 border-2 border-black bg-gray-200 mb-1">
                        <div
                          className="h-full bg-orange-500 border-r-2 border-black transition-all duration-1000"
                          style={{ width: `${stats.survival}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* HR Verdict */}
                <div className="bg-black text-white border-4 border-black p-4 mt-2 flex flex-col md:flex-row items-center justify-between gap-4">
                  <span className="font-bold uppercase text-sm text-gray-400">
                    Would They believe this?
                  </span>
                  <span className="font-black text-xl text-yellow-300 text-center">
                    {stats.hr}
                  </span>
                </div>
              </div>

              {/* Zig-Zag Bottom Edge (CSS trick) */}
              <div className="absolute -bottom-4 left-0 w-full h-4 flex space-x-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 bg-yellow-50 border-b-4 border-r-4 border-black transform rotate-45 -translate-y-6"
                  ></div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExcuseGeneratorPage;
