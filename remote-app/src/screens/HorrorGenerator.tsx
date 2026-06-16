import { useState, useEffect, useRef } from "react";
import {
  Skull,
  Ghost,
  Eye,
  CassetteTape,
  Terminal,
  AlertTriangle,
  PlaySquare,
  Power,
  Droplets,
} from "lucide-react";
import { usePlayground } from "host_app/usePlayground";

const FEAR_TYPES = [
  { id: "psychological", label: "Psychological Thriller", icon: Brain },
  { id: "paranormal", label: "Paranormal / Ghost", icon: Ghost },
  { id: "slasher", label: "Brutal Slasher", icon: Droplets },
  { id: "cosmic", label: "Cosmic Dread", icon: Eye },
  { id: "found_footage", label: "Found Footage", icon: CassetteTape },
];

const LOADING_MESSAGES = [
  "Establishing connection to the other side...",
  "Waking the entity...",
  "Translating ancient curses...",
  "Locking the doors...",
  "You cannot escape now...",
];
type TypewriterTextProps = {
  text: string;
  delay: number;
  onComplete?: () => void;
};

type StoryData = {
  title: string;
  story: string[];
  jumpScare: string;
  survivalOdds: number;
} | null;
// Reusable component for the creepy typing effect
const TypewriterText = ({ text, delay, onComplete }: TypewriterTextProps) => {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setDisplayedText("");
    setCurrentIndex(0);
  }, [text]);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, delay, text, onComplete]);

  return <span>{displayedText}</span>;
};

const HorrorGeneratorPage = () => {
  const { sendPlaygroundMessage } = usePlayground();

  const [location, setLocation] = useState("");
  const [object, setObject] = useState("");
  const [fearType, setFearType] = useState(FEAR_TYPES[0]);

  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState(LOADING_MESSAGES[0]);
  const [storyData, setStoryData] = useState<StoryData>(null);
  const [error, setError] = useState("");

  // Cinematic State
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const [showJumpScare, setShowJumpScare] = useState(false);
  const terminalRef = useRef<HTMLDivElement>(null);

  // Loading Text Carousel
  useEffect(() => {
    let interval: number | undefined;
    if (loading) {
      let i = 0;
      interval = setInterval(() => {
        i = (i + 1) % LOADING_MESSAGES.length;
        setLoadingText(LOADING_MESSAGES[i]);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Auto-scroll terminal
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [currentParagraphIndex, storyData]);

  const handleGenerate = async () => {
    if (!location.trim() || !object.trim()) {
      setError(
        "Provide a location and an object. The ritual requires sacrifices."
      );
      return;
    }

    setLoading(true);
    setError("");
    setStoryData(null);
    setCurrentParagraphIndex(0);
    setShowJumpScare(false);

    try {
      const prompt = `You are a sinister AI generating a short, cinematic horror story.
        Location: "${location}"
        Cursed Object: "${object}"
        Fear Style: "${fearType.label}"
        
        Write a terrifying story in 3-5 short, punchy paragraphs. 
        It MUST be in the second-person ("You"). 
        Include a final "jumpScare" string that is a terrifying plot twist or action to flash on screen at the end.
        
        You MUST respond with a valid JSON object in this EXACT format:
        {
          "title": "A creepy title",
          "story": [
            "Paragraph 1...",
            "Paragraph 2...",
            "Paragraph 3..."
          ],
          "jumpScare": "A FINAL TERRIFYING SENTENCE IN ALL CAPS.",
          "survivalOdds": 0.05
        }
        Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON object.`;

      const rawResponse = await sendPlaygroundMessage(
        "horror-generator",
        `Summon a horror story.`,
        prompt
      );

      const cleanedResponse = rawResponse.replace(/```json\n?|```/g, "").trim();
      const parsedData = JSON.parse(cleanedResponse);

      setStoryData(parsedData);
    } catch (err) {
      console.error(err);
      setError(
        "The connection was severed. Whatever was on the other end is loose."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleParagraphComplete = () => {
    if (storyData && currentParagraphIndex < storyData.story.length - 1) {
      setTimeout(() => {
        setCurrentParagraphIndex((prev) => prev + 1);
      }, 1000); // 1 second pause between paragraphs for suspense
    } else {
      setTimeout(() => {
        setShowJumpScare(true);
      }, 1500); // Wait 1.5s then hit them with the jump scare
    }
  };

  return (
    <div className="relative min-h-screen bg-black font-mono text-green-500 overflow-x-hidden flex flex-col items-center py-12 px-4 md:px-8 selection:bg-red-600 selection:text-white pb-24">
      <style>
        {`
          /* Cursed Neo-Brutalism */
          .neo-shadow-red { box-shadow: 6px 6px 0px 0px #dc2626; }
          .neo-shadow-red-hover:hover { box-shadow: 10px 10px 0px 0px #dc2626; transform: translate(-4px, -4px); }
          .neo-shadow-red-active:active { box-shadow: 0px 0px 0px 0px #dc2626; transform: translate(6px, 6px); }
          
          /* CRT Scanline Effect */
          .crt::before {
            content: " ";
            display: block;
            position: absolute;
            top: 0;
            left: 0;
            bottom: 0;
            right: 0;
            background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
            z-index: 2;
            background-size: 100% 2px, 3px 100%;
            pointer-events: none;
          }

          /* Flickering vignette */
          .vignette {
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: radial-gradient(circle, transparent 50%, rgba(0,0,0,0.9) 100%);
            pointer-events: none;
            z-index: 10;
            animation: flicker 0.15s infinite;
            opacity: 0.8;
          }

          @keyframes flicker {
            0% { opacity: 0.8; }
            50% { opacity: 0.9; }
            100% { opacity: 0.8; }
          }

          /* Glitch Animations */
          @keyframes glitch-anim {
            0% { transform: translate(0) }
            20% { transform: translate(-4px, 4px) }
            40% { transform: translate(-4px, -4px) }
            60% { transform: translate(4px, 4px) }
            80% { transform: translate(4px, -4px) }
            100% { transform: translate(0) }
          }
          .animate-glitch { animation: glitch-anim 0.2s cubic-bezier(.25, .46, .45, .94) both infinite; }

          @keyframes text-glitch {
            0% { text-shadow: 2px 0 red, -2px 0 blue; }
            50% { text-shadow: -2px 0 red, 2px 0 blue; }
            100% { text-shadow: 2px 0 red, -2px 0 blue; }
          }
          .glitch-text { animation: text-glitch 0.2s linear infinite; }

          /* Jump Scare Flash */
          @keyframes jumpscare-flash {
            0% { background-color: #dc2626; color: black; transform: scale(1.05) rotate(-1deg); }
            10% { background-color: black; color: white; transform: scale(1) rotate(1deg); }
            20% { background-color: white; color: red; transform: scale(1.05) rotate(-2deg); }
            100% { background-color: black; color: #ef4444; transform: scale(1) rotate(0deg); }
          }
          .animate-jumpscare {
            animation: jumpscare-flash 0.4s ease-out forwards;
          }
          
          /* Custom Scrollbar */
          ::-webkit-scrollbar { width: 10px; }
          ::-webkit-scrollbar-track { background: #000; border-left: 2px solid #333; }
          ::-webkit-scrollbar-thumb { background: #22c55e; }
        `}
      </style>

      {/* Global Overlays */}
      <div className="crt fixed inset-0 z-0"></div>
      <div className="vignette"></div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Header Label */}
        <div className="mb-8 border-2 border-red-600 bg-black px-6 py-2 text-red-600 font-black uppercase tracking-widest flex items-center gap-3 glitch-text">
          <AlertTriangle size={20} /> Department of Anomalies{" "}
          <AlertTriangle size={20} />
        </div>

        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-center leading-none mb-4 text-red-600">
          Cursed Story <br />
          <span className="text-black bg-red-600 inline-block px-4 py-1 mt-2 border-2 border-red-600">
            Generator
          </span>
        </h1>

        <p className="mb-12 text-center text-sm font-bold text-gray-400 uppercase tracking-widest">
          Do not read these aloud after midnight.
        </p>

        {/* --- INPUT FORM --- */}
        {!storyData && !loading && (
          <div className="w-full bg-black border-4 border-red-600 p-6 md:p-8 relative neo-shadow-red animate-in fade-in slide-in-from-bottom-8">
            <div className="flex flex-col gap-6">
              {/* Location */}
              <div className="flex flex-col gap-2">
                <label className="font-bold uppercase text-xs text-red-500 flex items-center gap-2">
                  <Terminal size={14} /> // Target Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., An abandoned Chuck E. Cheese"
                  className="w-full px-4 py-3 border-2 border-green-500 bg-black text-green-400 font-bold text-lg focus:outline-none focus:border-red-500 focus:text-red-500 transition-colors placeholder:text-green-900"
                />
              </div>

              {/* Object */}
              <div className="flex flex-col gap-2">
                <label className="font-bold uppercase text-xs text-red-500 flex items-center gap-2">
                  <Terminal size={14} /> // Cursed Artifact
                </label>
                <input
                  type="text"
                  value={object}
                  onChange={(e) => setObject(e.target.value)}
                  placeholder="e.g., A tamagotchi that never dies"
                  className="w-full px-4 py-3 border-2 border-green-500 bg-black text-green-400 font-bold text-lg focus:outline-none focus:border-red-500 focus:text-red-500 transition-colors placeholder:text-green-900"
                />
              </div>

              {/* Fear Type */}
              <div className="flex flex-col gap-2">
                <label className="font-bold uppercase text-xs text-red-500 flex items-center gap-2">
                  <Terminal size={14} /> // Threat Signature
                </label>
                <div className="flex flex-wrap gap-3">
                  {FEAR_TYPES.map((type) => {
                    const Icon = type.icon;
                    const isSelected = fearType.id === type.id;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setFearType(type)}
                        className={`flex items-center gap-2 px-3 py-2 border-2 font-bold text-sm transition-all uppercase
                          ${
                            isSelected
                              ? "border-red-600 bg-red-600 text-black translate-x-1"
                              : "border-green-800 text-green-600 hover:border-green-500 hover:text-green-400"
                          }
                        `}
                      >
                        <Icon size={16} />
                        {type.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              className="mt-8 w-full group relative flex items-center justify-center gap-4 border-4 border-red-600 bg-black px-6 py-4 text-xl font-black uppercase text-red-600 transition-all duration-200 hover:bg-red-600 hover:text-black neo-shadow-red neo-shadow-red-hover neo-shadow-red-active"
            >
              <Power size={24} className="group-hover:animate-pulse" />
              Initialize Sequence
            </button>

            {error && (
              <div className="mt-4 border-2 border-red-600 bg-black text-red-600 p-3 font-bold uppercase text-sm tracking-widest text-center animate-pulse">
                [SYSTEM ERROR] {error}
              </div>
            )}
          </div>
        )}

        {/* --- LOADING STATE --- */}
        {loading && (
          <div className="w-full h-64 border-4 border-red-600 bg-black flex flex-col items-center justify-center p-8 neo-shadow-red">
            <Skull size={64} className="text-red-600 animate-glitch mb-6" />
            <div className="text-red-600 font-bold uppercase tracking-widest text-xl text-center">
              {loadingText}
            </div>
            <div className="w-64 h-2 border-2 border-red-600 mt-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 h-full bg-red-600 w-1/3 animate-[marquee_1s_linear_infinite]"></div>
            </div>
          </div>
        )}

        {/* --- CINEMATIC STORY TERMINAL --- */}
        {storyData && !loading && (
          <div
            className={`w-full max-w-4xl transition-all duration-300 ${
              showJumpScare ? "animate-jumpscare scale-105 z-50" : ""
            }`}
          >
            <div className="border-4 border-red-600 bg-black flex flex-col neo-shadow-red relative overflow-hidden">
              {/* Terminal Header */}
              <div className="border-b-4 border-red-600 p-3 flex justify-between items-center bg-[#0a0000]">
                <div className="flex items-center gap-2 text-red-600 font-bold uppercase text-sm">
                  <PlaySquare size={16} className="animate-pulse" />
                  REC // FILE:{" "}
                  {storyData.title.toUpperCase().replace(/\s+/g, "_")}.log
                </div>
                <div className="text-red-600 font-bold text-sm">
                  {new Date().toLocaleTimeString()}
                </div>
              </div>

              {/* Terminal Body */}
              <div
                ref={terminalRef}
                className="p-6 md:p-10 min-h-[400px] max-h-[600px] overflow-y-auto flex flex-col gap-6"
              >
                <h2 className="text-3xl font-black uppercase text-white mb-4 border-b-2 border-red-900 pb-2 inline-block w-max">
                  {storyData.title}
                </h2>

                {storyData.story.map((paragraph, index) => (
                  <div
                    key={index}
                    className={`text-lg md:text-xl font-medium leading-relaxed ${
                      index <= currentParagraphIndex
                        ? "opacity-100"
                        : "opacity-0 hidden"
                    }`}
                  >
                    {/* Only type out the current paragraph, instantly show previous ones */}
                    {index === currentParagraphIndex ? (
                      <span className="text-green-400">
                        <TypewriterText
                          text={paragraph}
                          delay={30} // Typing speed (ms per char)
                          onComplete={handleParagraphComplete}
                        />
                        <span className="animate-pulse ml-1 inline-block w-2 h-5 bg-green-400 align-middle"></span>
                      </span>
                    ) : (
                      <span className="text-green-600">{paragraph}</span>
                    )}
                  </div>
                ))}

                {/* Jump Scare Output */}
                {showJumpScare && (
                  <div className="mt-8 p-6 border-4 border-red-600 bg-red-950 text-white font-black text-3xl md:text-5xl uppercase text-center leading-tight glitch-text">
                    "{storyData.jumpScare}"
                  </div>
                )}

                {/* Stats Footer (Shows after jump scare) */}
                {showJumpScare && (
                  <div className="mt-12 border-t-2 border-red-900 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 animate-in fade-in duration-1000">
                    <span className="text-red-500 font-bold uppercase tracking-widest text-sm">
                      END OF TRANSMISSION
                    </span>
                    <div className="bg-red-600 text-black px-4 py-2 font-black uppercase border-2 border-red-600">
                      Survival Odds: {storyData.survivalOdds}%
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Reset Button */}
            {showJumpScare && (
              <button
                onClick={() => setStoryData(null)}
                className="mt-8 mx-auto flex items-center justify-center gap-2 border-2 border-green-600 text-green-600 bg-black px-6 py-3 font-bold uppercase hover:bg-green-600 hover:text-black transition-colors"
              >
                <Power size={18} /> Reboot Terminal
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Component scoped to App.jsx to fit single-file requirement
function Brain(): React.ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
      <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
      <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
      <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
    </svg>
  );
}

export default HorrorGeneratorPage;
