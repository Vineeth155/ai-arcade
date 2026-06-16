import { useState } from "react";
import {
  MoonStar,
  Sparkles,
  Brain,
  Eye,
  Ghost,
  Wand2,
  Quote,
  Skull,
} from "lucide-react";
import { usePlayground } from "host_app/usePlayground"; // UNCOMMENT IN REAL APP

type cards = {
  psychology: string;
  meaning: string;
  symbolism: string;
} | null;

const DreamInterpreterPage = () => {
  const { sendPlaygroundMessage } = usePlayground();

  const [dream, setDream] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [tarotCards, setTarotCards] = useState<cards>(null);

  const prompt = `You are a mystical, highly unqualified, and slightly unhinged AI Dream Interpreter. 
          The user will tell you their dream. You must interpret it by providing three things:
          1. Fake Psychology: A completely made-up psychological theory explaining it.
          2. Hidden Meaning: What it "actually" means for their life (make it ridiculous).
          3. Absurd Symbolism: Point out one specific object from the dream and give it a cursed meaning.
          
          You MUST respond with a valid JSON object in this EXACT format:
          {
            "psychology": "your fake psychology text here",
            "meaning": "your hidden meaning text here",
            "symbolism": "your absurd symbolism text here"
          }
          Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON object.`;

  const analyzeDream = async () => {
    if (!dream.trim()) {
      setError("You must enter a dream! The void cannot interpret silence.");
      return;
    }

    setLoading(true);
    setError("");
    setTarotCards(null);

    try {
      const rawResponse = await sendPlaygroundMessage(
        "dream-interpreter",
        `Here is my dream: "${dream}"`,
        prompt
      );

      // Clean up the response in case the AI added markdown block ticks
      const cleanedResponse = rawResponse.replace(/```json\n?|```/g, "").trim();
      const parsedData = JSON.parse(cleanedResponse);

      setTarotCards(parsedData);
    } catch (err) {
      console.error(err);
      setError(
        "The digital spirits are confused. (The AI failed to format the response properly. Try again!)"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-fuchsia-600 font-mono text-black overflow-x-hidden flex flex-col items-center justify-start p-6 selection:bg-yellow-400 selection:text-black pb-24">
      <style>
        {`
          /* Neo-Brutalist Shadows */
          .neo-shadow { box-shadow: 12px 12px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-sm { box-shadow: 6px 6px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-hover:hover { box-shadow: 16px 16px 0px 0px rgba(0,0,0,1); transform: translate(-4px, -4px); }
          .neo-shadow-active:active { box-shadow: 2px 2px 0px 0px rgba(0,0,0,1); transform: translate(10px, 10px); }
          
          /* Loud Checkered Pattern Background */
          .bg-arcade-pattern {
            background-image: linear-gradient(45deg, rgba(0,0,0,0.1) 25%, transparent 25%, transparent 75%, rgba(0,0,0,0.1) 75%, rgba(0,0,0,0.1)), linear-gradient(45deg, rgba(0,0,0,0.1) 25%, transparent 25%, transparent 75%, rgba(0,0,0,0.1) 75%, rgba(0,0,0,0.1));
            background-size: 60px 60px;
            background-position: 0 0, 30px 30px;
          }

          /* Card Reveal Animation */
          @keyframes deal-card {
            0% { opacity: 0; transform: translateY(100px) rotate(-20deg) scale(0.8); }
            100% { opacity: 1; transform: translateY(0) rotate(var(--target-rot)) scale(1); }
          }
          .animate-deal-1 { animation: deal-card 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; --target-rot: -3deg; }
          .animate-deal-2 { animation: deal-card 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.2s forwards; opacity: 0; --target-rot: 2deg; }
          .animate-deal-3 { animation: deal-card 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.4s forwards; opacity: 0; --target-rot: -2deg; }
        `}
      </style>

      {/* Loud Checkered Overlay */}
      <div className="absolute inset-0 bg-arcade-pattern pointer-events-none z-0"></div>

      {/* Decorative Corner Elements */}
      <div className="absolute top-10 left-10 text-yellow-300 opacity-80 animate-pulse">
        <MoonStar size={80} strokeWidth={2} />
      </div>
      <div className="absolute bottom-20 right-10 text-cyan-300 opacity-80 animate-pulse delay-75">
        <Sparkles size={100} strokeWidth={2} />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center mt-12">
        <div className="mb-8 rotate-[-3deg] rounded-none border-4 border-black bg-lime-400 px-6 py-3 text-sm md:text-base font-black uppercase tracking-widest neo-shadow-sm flex items-center gap-3">
          <Eye size={24} /> The All-Seeing Algorithm <Eye size={24} />
        </div>

        <h1
          className="text-center text-6xl md:text-8xl font-black uppercase tracking-tight leading-none mb-6 text-white"
          style={{
            textShadow:
              "6px 6px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
          }}
        >
          AI Dream <br />
          <span className="text-black bg-cyan-400 inline-block rotate-2 border-8 border-black px-6 py-2 mt-4 neo-shadow">
            Decoder
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-center text-xl font-bold bg-white border-4 border-black p-6 neo-shadow-sm rotate-1 leading-relaxed">
          Type your weirdest, most unhinged dreams below. We will use completely
          made-up psychology and digital dark arts to tell you what is wrong
          with you.
        </p>

        <div className="w-full max-w-3xl mt-12 relative group">
          <div className="absolute -top-6 -left-6 bg-pink-500 text-white border-4 border-black px-4 py-2 font-black uppercase text-sm z-10 rotate-[-6deg] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-transform group-hover:scale-110">
            Enter your vision
          </div>
          <textarea
            value={dream}
            onChange={(e) => setDream(e.target.value)}
            placeholder="e.g., I was riding a scooter on the moon eating biryani while my math teacher judged me..."
            className="
              w-full min-h-[200px] resize-none
              border-8 border-black bg-yellow-300 p-8
              text-2xl font-bold font-sans text-black
              placeholder:text-yellow-600 placeholder:font-black
              focus:outline-none focus:bg-yellow-200
              neo-shadow transition-all
            "
          />
        </div>

        <button
          onClick={analyzeDream}
          disabled={loading}
          className={`
            mt-12 group relative flex items-center justify-center gap-4
            border-8 border-black px-10 py-5 text-2xl font-black uppercase tracking-wider
            transition-all duration-200
            ${
              loading
                ? "bg-gray-400 cursor-not-allowed translate-y-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                : "bg-green-400 text-black neo-shadow hover:neo-shadow-hover active:neo-shadow-active"
            }
          `}
        >
          {loading ? (
            <div className="flex items-center gap-3 animate-pulse text-black">
              <Brain size={32} className="animate-spin" />
              Consulting Spirits...
            </div>
          ) : (
            <div className="flex items-center gap-3 text-black">
              <Wand2
                size={32}
                className="group-hover:rotate-12 transition-transform"
              />
              Decode This Nonsense
            </div>
          )}
        </button>

        {error && (
          <div className="mt-8 bg-red-500 text-white border-8 border-black p-6 text-center font-black uppercase text-xl rotate-1 neo-shadow flex items-center justify-center gap-4 w-full max-w-2xl animate-pulse">
            <Skull size={32} /> {error}
          </div>
        )}

        {tarotCards && !loading && (
          <div className="mt-24 w-full pb-12">
            <div className="flex items-center justify-center mb-16 relative">
              <div className="absolute w-full h-2 bg-black"></div>
              <h2 className="relative text-4xl md:text-5xl font-black uppercase text-white tracking-widest text-center border-8 border-black bg-black px-8 py-4 rotate-[-2deg] z-10 shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
                The Cards Have Spoken
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-10 px-4">
              {/* Card 1: Fake Psychology */}
              <div className="animate-deal-1 relative flex flex-col border-8 border-black bg-white p-3 min-h-[450px] neo-shadow">
                <div className="border-4 border-black flex-1 flex flex-col items-center p-6 bg-pink-500 text-white relative overflow-hidden">
                  {/* Decorative background stripes */}
                  <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,#000_10px,#000_20px)]"></div>

                  <div className="w-20 h-20 rounded-full border-4 border-black bg-white flex items-center justify-center mb-6 mt-2 neo-shadow-sm z-10">
                    <Brain size={40} className="text-pink-600" />
                  </div>
                  <h3 className="text-2xl font-black uppercase border-b-4 border-black pb-3 mb-6 w-full text-center z-10 bg-black text-pink-400 py-2">
                    Fake Psychology
                  </h3>
                  <div className="relative flex-1 flex items-center justify-center w-full z-10 bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Quote
                      className="absolute top-2 left-2 text-pink-200"
                      size={24}
                    />
                    <p className="text-black font-bold text-center text-lg leading-snug">
                      {tarotCards.psychology}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Hidden Meaning */}
              <div className="animate-deal-2 relative flex flex-col border-8 border-black bg-white p-3 min-h-[450px] neo-shadow">
                <div className="border-4 border-black flex-1 flex flex-col items-center p-6 bg-cyan-400 text-black relative overflow-hidden">
                  {/* Decorative background dots */}
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_2px,transparent_2px)] [background-size:16px_16px]"></div>

                  <div className="w-20 h-20 rounded-full border-4 border-black bg-white flex items-center justify-center mb-6 mt-2 neo-shadow-sm z-10">
                    <Eye size={40} className="text-cyan-600" />
                  </div>
                  <h3 className="text-2xl font-black uppercase border-b-4 border-black pb-3 mb-6 w-full text-center z-10 bg-black text-cyan-400 py-2">
                    Hidden Meaning
                  </h3>
                  <div className="relative flex-1 flex items-center justify-center w-full z-10 bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Quote
                      className="absolute top-2 left-2 text-cyan-200"
                      size={24}
                    />
                    <p className="text-black font-bold text-center text-lg leading-snug">
                      {tarotCards.meaning}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 3: Absurd Symbolism */}
              <div className="animate-deal-3 relative flex flex-col border-8 border-black bg-white p-3 min-h-[450px] neo-shadow">
                <div className="border-4 border-black flex-1 flex flex-col items-center p-6 bg-yellow-400 text-black relative overflow-hidden">
                  {/* Decorative background zigzags */}
                  <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,#000_10px,#000_20px)]"></div>

                  <div className="w-20 h-20 rounded-full border-4 border-black bg-white flex items-center justify-center mb-6 mt-2 neo-shadow-sm z-10">
                    <Ghost size={40} className="text-yellow-600" />
                  </div>
                  <h3 className="text-2xl font-black uppercase border-b-4 border-black pb-3 mb-6 w-full text-center z-10 bg-black text-yellow-400 py-2">
                    Absurd Symbolism
                  </h3>
                  <div className="relative flex-1 flex items-center justify-center w-full z-10 bg-white border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <Quote
                      className="absolute top-2 left-2 text-yellow-200"
                      size={24}
                    />
                    <p className="text-black font-bold text-center text-lg leading-snug">
                      {tarotCards.symbolism}
                    </p>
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

export default DreamInterpreterPage;
