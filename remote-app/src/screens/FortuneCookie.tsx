import { useState } from "react";
import {
  Cookie,
  Sparkles,
  PartyPopper,
  Zap,
  Quote,
  Star,
  Skull,
  Rocket,
  Terminal,
  Flame,
  Dices,
} from "lucide-react";
import { usePlayground } from "host_app/usePlayground";

const CATEGORIES = [
  {
    id: "random",
    label: "Random",
    icon: Dices,
    prompt: "quirky, unexpected, and random",
  },
  {
    id: "programmer",
    label: "Programmer Prophecy",
    icon: Terminal,
    prompt: "about coding, bugs, and software engineering",
  },
  {
    id: "startup",
    label: "Startup Wisdom",
    icon: Rocket,
    prompt: "about venture capital, hustle culture, and disruptive startups",
  },
  {
    id: "chaotic",
    label: "Chaotic Motivation",
    icon: Flame,
    prompt: "aggressively motivational but slightly unhinged",
  },
  {
    id: "cursed",
    label: "Cursed Advice",
    icon: Skull,
    prompt: "terrible, unsettling, but funny advice",
  },
  {
    id: "npc",
    label: "NPC Wisdom",
    icon: Star,
    prompt: "like a background character in a weird RPG video game",
  },
];

type Rarity = {
  level: string;
  bg: string;
  border: string;
  text: string;
  tag: string;
  isLegendary?: boolean;
};

const FortuneCookiePage = () => {
  const { sendPlaygroundMessage } = usePlayground();
  const [loading, setLoading] = useState(false);
  const [fortune, setFortune] = useState("");
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  const [rarity, setRarity] = useState<Rarity>({
    level: "",
    bg: "",
    border: "",
    text: "",
    tag: "",
  });

  const getRarityStyle = (level: string): Rarity => {
    switch (level.toLowerCase()) {
      case "rare":
        return {
          level: "Rare",
          bg: "bg-blue-100",
          border: "border-blue-500",
          text: "text-blue-700",
          tag: "Rare Fortune ✦",
        };
      case "epic":
        return {
          level: "Epic",
          bg: "bg-purple-200",
          border: "border-purple-600",
          text: "text-purple-800",
          tag: "Epic Fortune ★",
        };
      case "legendary":
        return {
          level: "Legendary",
          bg: "bg-yellow-300",
          border: "border-orange-500",
          text: "text-orange-900",
          tag: "✨ LEGENDARY FORTUNE ✨",
          isLegendary: true,
        };
      case "common":
      default:
        return {
          level: "Common",
          bg: "bg-gray-100",
          border: "border-black",
          text: "text-gray-600",
          tag: "Common Fortune",
        };
    }
  };

  const crackCookie = async () => {
    setLoading(true);
    setError("");
    setFortune("");

    try {
      const fullPrompt = `You are a sarcastic, absurd, and delightfully quirky digital fortune teller. 
        Give me a fortune cookie prediction that is ${selectedCategory.prompt}. 
        Make it weird, funny, and unexpected.
        
        You must also determine the rarity of this fortune. The rarity tiers are:
        - Common (70% chance): Normal, slightly funny advice.
        - Rare (20% chance): More specific, slightly weirder.
        - Epic (8% chance): Very strange, highly specific, slightly threatening.
        - Legendary (2% chance): Utterly unhinged, chaotic, and terrifying.

        Choose a rarity, and let the rarity dictate the tone of the fortune.
        
        You MUST respond with a valid JSON object in this EXACT format:
        {
          "fortune": "The 1-2 sentence fortune cookie prediction here",
          "rarity": "Common" | "Rare" | "Epic" | "Legendary"
        }
        Do NOT include markdown formatting like \`\`\`json. Return ONLY the raw JSON object.`;

      const result = await sendPlaygroundMessage(
        "fortune-cookie",
        "Give me a fortune cookie.",
        fullPrompt
      );

      // Clean the response in case the model adds markdown code blocks
      const cleanedResponse = result.replace(/```json\n?|```/g, "").trim();
      const parsedData = JSON.parse(cleanedResponse);

      setFortune(parsedData.fortune);
      setRarity(getRarityStyle(parsedData.rarity));
    } catch (err) {
      console.error(err);
      setError(
        "Something broke in the multiverse. The AI probably got confused."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-yellow-300 font-sans text-black overflow-hidden flex flex-col items-center justify-center p-6 selection:bg-pink-500 selection:text-white pb-24">
      <style>
        {`
            @keyframes wiggle {
              0%, 100% { transform: rotate(-5deg) scale(1); }
              50% { transform: rotate(5deg) scale(1.1); }
            }
            @keyframes legendary-shake {
              0%, 100% { transform: rotate(-1deg) scale(1.02); }
              50% { transform: rotate(1deg) scale(1.05); }
            }
            .animate-wiggle { animation: wiggle 0.4s ease-in-out infinite; }
            .animate-legendary { animation: legendary-shake 0.3s ease-in-out infinite; }
            .neo-shadow { box-shadow: 8px 8px 0px 0px rgba(0,0,0,1); }
            .neo-shadow-sm { box-shadow: 4px 4px 0px 0px rgba(0,0,0,1); }
            .neo-shadow-hover:hover { box-shadow: 12px 12px 0px 0px rgba(0,0,0,1); transform: translate(-4px, -4px); }
            .neo-shadow-active:active { box-shadow: 2px 2px 0px 0px rgba(0,0,0,1); transform: translate(6px, 6px); }
            .neo-shadow-gold { box-shadow: 8px 8px 0px 0px #f97316; }
          `}
      </style>

      {/* Decorative background blobs */}
      <div className="absolute top-10 left-10 text-pink-500 opacity-80 -rotate-12 animate-pulse">
        <Sparkles size={64} strokeWidth={1.5} />
      </div>
      <div className="absolute bottom-20 right-10 text-blue-500 opacity-80 rotate-12">
        <Zap size={80} strokeWidth={1.5} />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center mt-12">
        {/* Quirky Top Badge */}
        <div className="mb-6 rotate-[-2deg] rounded-full border-4 border-black bg-white px-6 py-2 text-sm font-black uppercase tracking-wider neo-shadow-sm">
          🚨 Highly Inaccurate AI Predictions 🚨
        </div>

        {/* Main Title */}
        <h1
          className="text-center text-5xl md:text-7xl font-black uppercase tracking-tight leading-none mb-6 text-white"
          style={{
            textShadow:
              "4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
          }}
        >
          Crack Open <br />
          <span className="text-pink-500 inline-block rotate-2">
            Your Destiny
          </span>
        </h1>

        {/* Categories Selection */}
        <div className="w-full max-w-3xl mt-8 mb-4">
          <p className="text-center font-bold mb-4 uppercase tracking-widest text-sm bg-white border-2 border-black inline-block px-4 py-1 rounded-full neo-shadow-sm rotate-1">
            Choose Your Flavor:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = selectedCategory.id === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat)}
                  className={`
                      flex items-center gap-2 px-4 py-2 rounded-xl border-4 border-black font-bold text-sm md:text-base transition-all
                      ${
                        isSelected
                          ? "bg-pink-400 text-white translate-y-1 neo-shadow-active"
                          : "bg-white hover:bg-gray-100 neo-shadow-sm neo-shadow-hover"
                      }
                    `}
                >
                  <Icon size={18} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={crackCookie}
          disabled={loading}
          className={`
              mt-8 group relative flex items-center justify-center gap-4 rounded-2xl border-4 border-black bg-blue-400 px-10 py-6 text-2xl font-black uppercase transition-all duration-200 neo-shadow neo-shadow-hover neo-shadow-active
              ${loading ? "opacity-80 cursor-not-allowed" : ""}
            `}
        >
          <div
            className={`transition-transform duration-300 ${
              loading
                ? "animate-wiggle text-yellow-300"
                : "group-hover:rotate-12 text-white"
            }`}
          >
            {loading ? <Zap size={36} /> : <Cookie size={36} />}
          </div>
          <span
            className="text-white"
            style={{ WebkitTextStroke: "1px black" }}
          >
            {loading ? "Consulting Spirits..." : "Crack Cookie!"}
          </span>
        </button>

        {error && (
          <div className="mt-8 bg-red-500 text-white border-4 border-black p-4 rounded-xl neo-shadow-sm font-bold rotate-1">
            Uh oh: {error}
          </div>
        )}

        {/* Fortune Output */}
        {fortune && rarity.level && !loading && (
          <div className="mt-16 w-full max-w-2xl animate-in fade-in zoom-in duration-300 bounce">
            <div
              className={`
                relative rounded-lg border-4 px-8 py-10 text-center transition-all duration-300
                ${rarity.bg} ${rarity.border}
                ${
                  rarity.isLegendary
                    ? "neo-shadow-gold animate-legendary rotate-0"
                    : "neo-shadow rotate-[-1deg] border-black"
                }
              `}
            >
              {/* Tape decoration */}
              <div className="absolute -top-4 left-1/2 h-8 w-24 -translate-x-1/2 rotate-3 bg-pink-400/50 mix-blend-multiply"></div>

              {/* Rarity Tag */}
              <div
                className={`absolute -top-5 right-4 border-2 border-black px-3 py-1 text-xs font-black uppercase tracking-widest bg-white ${rarity.text} rounded-full neo-shadow-sm rotate-3`}
              >
                {rarity.tag}
              </div>

              <Quote
                className={`mx-auto mb-4 ${
                  rarity.isLegendary ? "text-orange-400" : "text-gray-400"
                }`}
                size={32}
              />

              <p className="text-2xl md:text-3xl font-bold leading-relaxed text-black font-serif italic whitespace-pre-wrap">
                {fortune}
              </p>

              <div className="mt-6 flex items-center justify-center gap-2 text-sm font-bold text-gray-500 uppercase tracking-widest">
                <PartyPopper size={16} />
                Lucky Numbers: {Math.floor(Math.random() * 99)},{" "}
                {Math.floor(Math.random() * 99)},{" "}
                {Math.floor(Math.random() * 99)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FortuneCookiePage;
