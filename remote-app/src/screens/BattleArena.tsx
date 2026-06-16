import { useState, useEffect } from "react";
import {
  Swords,
  Trophy,
  Flame,
  Skull,
  Crosshair,
  Activity,
  Microscope,
  ScrollText,
} from "lucide-react";
import { usePlayground } from "host_app/usePlayground"; // UNCOMMENT IN REAL APP

type BattleResult = {
  winner: string;
  commentary: string;
  absurdPhysics: string;
  battleLog: string[];
} | null;

const LOADING_MESSAGES = [
  "Calculating combat physics...",
  "Measuring caffeine levels...",
  "Simulating duck aerodynamics...",
  "Bribing the referee...",
  "Consulting the chaos gods...",
];

const BattleArenaPage = () => {
  const { sendPlaygroundMessage } = usePlayground();

  const [player1, setPlayer1] = useState("");
  const [player2, setPlayer2] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingText, setLoadingText] = useState(LOADING_MESSAGES[0]);
  const [result, setResult] = useState<BattleResult>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let interval: number;
    if (loading) {
      let i = 0;
      interval = setInterval(() => {
        i = (i + 1) % LOADING_MESSAGES.length;
        setLoadingText(LOADING_MESSAGES[i]);
      }, 800);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleFight = async () => {
    if (!player1.trim() || !player2.trim()) {
      setError("You need two fighters to start a brawl! Don't be a coward.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const prompt = `You are an unhinged, high-energy esports commentator hosting a battle to the death.
        The combatants are:
        Player 1: "${player1}"
        Player 2: "${player2}"
        
        Determine who would logically (or absurdly) win. 
        
        You MUST respond with a valid JSON object in this EXACT format:
        {
          "winner": "Name of the winning combatant",
          "commentary": "1-2 sentences of screaming hype commentary about the outcome.",
          "absurdPhysics": "Explain the bizarre, nonsensical science/logic that led to this outcome.",
          "battleLog": [
            "Round 1: ...",
            "Round 2: ...",
            "Final Blow: ..."
          ]
        }
        Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON object.`;

      const rawResponse = await sendPlaygroundMessage(
        "battle-arena",
        `FIGHT: ${player1} VS ${player2}`,
        prompt
      );

      const cleanedResponse = rawResponse.replace(/```json\n?|```/g, "").trim();
      const parsedData = JSON.parse(cleanedResponse);

      setResult(parsedData);
    } catch (err) {
      console.error(err);
      setError("The arena exploded. The AI refuses to simulate this matchup.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-blue-700 font-sans text-black overflow-x-hidden flex flex-col items-center py-12 px-4 md:px-8 selection:bg-yellow-400 selection:text-black pb-24">
      <style>
        {`
          /* Neo-Brutalist Shadows */
          .neo-shadow { box-shadow: 10px 10px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-sm { box-shadow: 6px 6px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-hover:hover { box-shadow: 14px 14px 0px 0px rgba(0,0,0,1); transform: translate(-4px, -4px); }
          .neo-shadow-active:active { box-shadow: 2px 2px 0px 0px rgba(0,0,0,1); transform: translate(8px, 8px); }
          
          /* Arcade Halftone Background */
          .bg-arcade-dots {
            background-image: radial-gradient(#000 2px, transparent 2px);
            background-size: 24px 24px;
            opacity: 0.15;
          }

          /* Animations */
          @keyframes rumble {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(-2px, 2px) rotate(-1deg); }
            50% { transform: translate(2px, -2px) rotate(1deg); }
            75% { transform: translate(-2px, -2px) rotate(0deg); }
          }
          .animate-rumble { animation: rumble 0.2s linear infinite; }
          
          @keyframes vs-pulse {
            0%, 100% { transform: scale(1) rotate(-5deg); }
            50% { transform: scale(1.2) rotate(-5deg); text-shadow: 0 0 20px yellow; }
          }
          .animate-vs { animation: vs-pulse 1s ease-in-out infinite; }
        `}
      </style>

      {/* Decorative Backgrounds */}
      <div className="absolute inset-0 bg-arcade-dots pointer-events-none z-0"></div>

      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center">
        {/* Header Label */}
        <div className="mb-8 rotate-[-2deg] bg-black text-yellow-300 border-4 border-black px-8 py-2 text-sm font-black uppercase tracking-widest neo-shadow-sm flex items-center gap-3">
          <Crosshair size={20} /> Deathmatch Simulator <Crosshair size={20} />
        </div>

        <h1
          className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-center leading-none mb-12 text-white"
          style={{
            textShadow:
              "6px 6px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
          }}
        >
          AI Battle <br />
          <span className="text-red-500 bg-yellow-400 inline-block rotate-2 border-8 border-black px-6 py-1 mt-2 neo-shadow">
            Arena
          </span>
        </h1>

        {}
        <div className="w-full relative flex flex-col md:flex-row items-center justify-center gap-8 md:gap-0 mt-8 mb-16">
          {/* PLAYER 1 (RED CORNER) */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-end md:pr-12 relative z-10">
            <div className="bg-red-500 border-4 border-black px-4 py-1 font-black uppercase text-white tracking-widest mb-2 rotate-[-2deg] neo-shadow-sm">
              Player 1
            </div>
            <textarea
              value={player1}
              onChange={(e) => setPlayer1(e.target.value)}
              placeholder="e.g. 100 Duck-sized horses..."
              className="w-full max-w-sm h-32 resize-none border-8 border-black bg-white p-4 text-2xl font-black text-center placeholder:text-gray-300 focus:outline-none focus:bg-red-50 neo-shadow transform md:rotate-[-2deg] transition-all focus:scale-105"
            />
          </div>

          {/* THE "VS" BADGE */}
          <div className="md:absolute left-1/2 top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-30 flex items-center justify-center pointer-events-none">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-yellow-400 border-8 border-black rounded-full flex items-center justify-center neo-shadow animate-vs">
              <span
                className="font-black text-4xl md:text-6xl italic text-black"
                style={{ WebkitTextStroke: "2px white" }}
              >
                VS
              </span>
            </div>
          </div>

          {/* PLAYER 2 (BLUE CORNER) */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start md:pl-12 relative z-10">
            <div className="bg-cyan-400 border-4 border-black px-4 py-1 font-black uppercase text-black tracking-widest mb-2 rotate-[2deg] neo-shadow-sm">
              Player 2
            </div>
            <textarea
              value={player2}
              onChange={(e) => setPlayer2(e.target.value)}
              placeholder="e.g. 1 Frontend dev with caffeine..."
              className="w-full max-w-sm h-32 resize-none border-8 border-black bg-white p-4 text-2xl font-black text-center placeholder:text-gray-300 focus:outline-none focus:bg-cyan-50 neo-shadow transform md:rotate-[2deg] transition-all focus:scale-105"
            />
          </div>
        </div>

        {}
        <button
          onClick={handleFight}
          disabled={loading}
          className={`
            group relative flex items-center justify-center gap-4
            border-8 border-black px-16 py-6 text-3xl md:text-5xl font-black uppercase tracking-wider
            transition-all duration-200 z-20
            ${
              loading
                ? "bg-gray-400 cursor-not-allowed translate-y-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] grayscale"
                : "bg-red-500 text-white neo-shadow hover:neo-shadow-hover active:neo-shadow-active hover:bg-red-600"
            }
          `}
        >
          {loading ? (
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center gap-3">
                <Flame size={40} className="animate-spin text-black" />
                <span
                  className="text-black"
                  style={{ WebkitTextStroke: "1px white" }}
                >
                  FIGHTING...
                </span>
              </div>
              <span className="text-sm font-bold text-black tracking-widest bg-yellow-300 px-2">
                {loadingText}
              </span>
            </div>
          ) : (
            <>
              <Swords size={48} className="group-hover:animate-rumble" />
              <span style={{ WebkitTextStroke: "2px black" }}>
                SIMULATE BATTLE
              </span>
            </>
          )}
        </button>

        {error && (
          <div className="mt-8 bg-black text-red-500 border-8 border-red-500 p-4 font-black uppercase text-xl animate-pulse neo-shadow flex items-center gap-4">
            <Skull size={32} /> {error} <Skull size={32} />
          </div>
        )}

        {}
        {result && !loading && (
          <div className="mt-20 w-full animate-in slide-in-from-bottom-16 duration-700 pb-12">
            <div className="bg-white border-8 border-black p-2 neo-shadow">
              {/* WINNER BANNER */}
              <div className="bg-yellow-400 border-4 border-black p-6 md:p-10 flex flex-col items-center text-center relative overflow-hidden mb-4">
                {/* Ray bursts in background */}
                <div className="absolute inset-0 bg-[repeating-conic-gradient(rgba(0,0,0,0.1)_0_15deg,transparent_15deg_30deg)] opacity-50 animate-[spin_20s_linear_infinite]"></div>

                <Trophy
                  size={64}
                  className="text-black mb-4 z-10 animate-bounce"
                />
                <span className="font-black text-xl uppercase tracking-widest bg-black text-white px-4 py-1 mb-4 z-10 rotate-[-1deg]">
                  Winner
                </span>
                <h2 className="text-4xl md:text-6xl font-black uppercase z-10 leading-none">
                  {result.winner}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* LEFT: Commentary & Physics */}
                <div className="flex flex-col gap-4">
                  {/* Commentary Box */}
                  <div className="bg-pink-400 border-4 border-black p-6 relative flex-1">
                    <div className="absolute -top-4 -left-4 bg-black text-white px-3 py-1 font-black uppercase text-sm border-2 border-black rotate-[-3deg]">
                      Live Commentary
                    </div>
                    <Activity
                      size={32}
                      className="mb-4 text-black opacity-50"
                    />
                    <p className="font-black text-xl md:text-2xl leading-tight italic">
                      "{result.commentary}"
                    </p>
                  </div>

                  {/* Physics Box */}
                  <div className="bg-cyan-300 border-4 border-black p-6 relative flex-1">
                    <div className="absolute -top-4 -right-4 bg-black text-white px-3 py-1 font-black uppercase text-sm border-2 border-black rotate-[3deg]">
                      Absurd Physics
                    </div>
                    <Microscope
                      size={32}
                      className="mb-4 text-black opacity-50"
                    />
                    <p className="font-bold text-lg leading-snug font-mono">
                      {result.absurdPhysics}
                    </p>
                  </div>
                </div>

                {/* RIGHT: Battle Log */}
                <div className="bg-black border-4 border-black p-2 flex flex-col">
                  <div className="bg-black text-green-400 font-mono flex items-center gap-2 p-2 border-b-2 border-gray-800">
                    <ScrollText size={18} />
                    <span className="font-bold uppercase tracking-widest text-sm">
                      System Battle Log
                    </span>
                  </div>
                  <div className="bg-gray-900 p-6 flex-1 text-green-400 font-mono text-sm md:text-base space-y-4 overflow-y-auto text-left">
                    {result.battleLog.map((log, index) => (
                      <div
                        key={index}
                        className="border-l-2 border-green-700 pl-4 py-1 relative"
                      >
                        {/* Terminal prompt symbol */}
                        <div className="absolute left-[-11px] top-2 w-5 h-5 bg-gray-900 flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        </div>
                        <span className="opacity-70 text-xs block mb-1">
                          [TIMESTAMP: 00:0{index + 1}:00]
                        </span>
                        <span
                          className={`${
                            index === result.battleLog.length - 1
                              ? "font-bold text-yellow-400 text-lg"
                              : ""
                          }`}
                        >
                          {log}
                        </span>
                      </div>
                    ))}
                    <div className="animate-pulse opacity-50 mt-4">_</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BattleArenaPage;
