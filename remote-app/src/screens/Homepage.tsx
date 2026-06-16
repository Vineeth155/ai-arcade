import {
  Sparkles,
  ArrowRight,
  Zap,
  Gamepad2,
  Cookie,
  Swords,
  Ghost,
  ScrollText,
  UserRound,
  MessageSquareText,
  MoonStar,
  FolderCode,
} from "lucide-react";

const ATTRACTIONS = [
  {
    title: "AI Battle Arena",
    path: "/battle-arena",
    desc: "Force two AIs to argue about things nobody asked for.",
    icon: Swords,
    color: "bg-red-400",
    status: "LIVE",
  },
  {
    title: "AI Excuse Generator",
    path: "/excuse-generator",
    desc: "Professional-grade alibis to gaslight your HR department.",
    icon: ScrollText,
    color: "bg-green-400",
    status: "LIVE",
  },
  {
    title: "AI NPC Generator",
    path: "/npc-generator",
    desc: "Generate random characters with unhinged backstories.",
    icon: UserRound,
    color: "bg-orange-400",
    status: "LIVE",
  },
  {
    title: "Desi Explainer",
    path: "/explain-like",
    desc: "Complex topics explained with severe emotional damage.",
    icon: MessageSquareText,
    color: "bg-pink-400",
    status: "LIVE",
  },
  {
    title: "AI Dream Interpreter",
    path: "/dream-interpreter",
    desc: "You saw a purple goat driving a Honda? Let's investigate.",
    icon: MoonStar,
    color: "bg-purple-400",
    status: "LIVE",
  },
  {
    title: "AI Fortune Cookie",
    path: "/fortune-cookie",
    desc: "Receive ancient wisdom of highly questionable accuracy.",
    icon: Cookie,
    color: "bg-blue-400",
    status: "LIVE",
  },
  {
    title: "Horror Story Generator",
    desc: "Generate spine-chilling horror stories",
    icon: Ghost,
    path: "/horror-story-generator",
    color: "bg-violet-400",
    status: "LIVE",
  },
  {
    title: "God Mode Custom",
    desc: "Create your own AI agent with custom prompts and personalities",
    icon: FolderCode,
    path: "/custom-agents",
    color: "bg-cyan-400",
    status: "LIVE",
  },
];

const HomePage = () => {
  return (
    <div className="relative min-h-screen bg-teal-400 font-sans text-black overflow-x-hidden selection:bg-pink-500 selection:text-white pb-20">
      <style>
        {`
          /* Neo-Brutalist Shadows */
          .neo-shadow { box-shadow: 8px 8px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-sm { box-shadow: 4px 4px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-hover:hover { box-shadow: 12px 12px 0px 0px rgba(0,0,0,1); transform: translate(-4px, -4px); }
          
          /* Comic Polka Dot Background */
          .bg-polka {
            background-image: radial-gradient(#000000 2px, transparent 2px);
            background-size: 30px 30px;
          }
          
          @keyframes spin-slow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .animate-spin-slow { animation: spin-slow 10s linear infinite; }
          
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(-2deg); }
            50% { transform: translateY(-10px) rotate(2deg); }
          }
          .animate-float { animation: float 3s ease-in-out infinite; }
        `}
      </style>

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-polka opacity-10 pointer-events-none"></div>

      {/* Top Banner Marquee */}
      <div className="w-full bg-black text-white border-b-4 border-black py-2 overflow-hidden flex whitespace-nowrap z-20">
        <div className="animate-[marquee_15s_linear_infinite] font-black uppercase tracking-widest flex items-center gap-4">
          <span>🎮 NO PRODUCTIVITY ALLOWED 🎮</span>
          <span>EMBRACE THE CHAOS 🎮</span>
          <span>WEIRD AI EXPERIMENTS 🎮</span>
          <span>🎮 NO PRODUCTIVITY ALLOWED 🎮</span>
          <span>EMBRACE THE CHAOS 🎮</span>
          <span>WEIRD AI EXPERIMENTS 🎮</span>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-24 flex flex-col items-center">
        {}
        <section className="flex flex-col justify-center items-center text-center w-full mt-8">
          <div className="mb-8 inline-flex items-center gap-2 rounded-none border-4 border-black bg-yellow-300 px-6 py-2 font-black uppercase tracking-widest neo-shadow rotate-[-2deg] animate-float">
            <Sparkles size={20} className="text-pink-600" />
            Zero Productivity Guaranteed
            <Sparkles size={20} className="text-pink-600" />
          </div>

          <Gamepad2 size={80} className="text-black mb-6 animate-spin-slow" />

          <h1
            className="mx-auto max-w-5xl text-6xl font-black uppercase leading-[0.9] md:text-8xl lg:text-[7rem] text-white"
            style={{
              textShadow:
                "6px 6px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
            }}
          >
            The Internet's <br />
            <span
              className="inline-block bg-pink-500 text-black px-4 py-2 mt-4 border-4 border-black rotate-1 neo-shadow"
              style={{ textShadow: "none" }}
            >
              AI Toybox
            </span>
          </h1>

          <p className="mx-auto mt-10 max-w-3xl text-xl md:text-2xl font-bold bg-white border-4 border-black p-6 neo-shadow rotate-[-1deg]">
            A collection of questionable, unnecessary, and occasionally
            brilliant AI-powered experiments. No life hacks. Just weird internet
            joy.
          </p>
        </section>

        {}
        <section className="mt-20 w-full max-w-4xl">
          <div className="rounded-none border-4 border-black bg-black p-8 neo-shadow relative">
            <h2 className="text-center text-3xl font-black text-yellow-400 uppercase tracking-widest mb-8 flex items-center justify-center gap-3">
              ⚠️ Side Effects May Include ⚠️
            </h2>

            <div className="flex flex-wrap justify-center gap-4">
              {[
                {
                  text: "Talking to AI NPCs",
                  color: "bg-blue-400",
                  rot: "rotate-2",
                },
                {
                  text: "Interpreting nonsense dreams",
                  color: "bg-purple-400",
                  rot: "-rotate-3",
                },
                {
                  text: "Generating suspicious excuses",
                  color: "bg-green-400",
                  rot: "rotate-1",
                },
                {
                  text: "Starting AI battles",
                  color: "bg-red-400",
                  rot: "-rotate-2",
                },
                {
                  text: "Questioning reality",
                  color: "bg-pink-400",
                  rot: "rotate-3",
                },
                {
                  text: "Laughing alone at 2AM",
                  color: "bg-yellow-400",
                  rot: "-rotate-1",
                },
              ].map((item) => (
                <span
                  key={item.text}
                  className={`
                    border-4 border-black px-4 py-2 text-lg font-black uppercase 
                    neo-shadow-sm transition-transform hover:scale-110 cursor-default
                    ${item.color} ${item.rot} text-black
                  `}
                >
                  {item.text}
                </span>
              ))}
            </div>
          </div>
        </section>

        {}
        <section className="mt-32 w-full">
          <div className="mb-10 flex items-center justify-center gap-4">
            <h2 className="text-4xl md:text-5xl font-black uppercase bg-white text-black px-6 py-3 border-4 border-black neo-shadow rotate-1 inline-flex items-center gap-3">
              <Zap className="text-yellow-500 fill-yellow-500" size={40} />
              Current Attractions
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
            {ATTRACTIONS.map((tool, idx) => {
              const Icon = tool.icon;
              const isLive = tool.status === "LIVE";

              return (
                <a
                  key={tool.title}
                  href={tool.path}
                  className={`
                    group relative flex flex-col rounded-none border-4 border-black p-6 
                    transition-all duration-200 neo-shadow hover:neo-shadow-hover active:neo-shadow-active
                    ${tool.color}
                    ${
                      isLive
                        ? "opacity-100 cursor-pointer"
                        : "opacity-80 grayscale hover:grayscale-0 cursor-pointer"
                    }
                    ${idx % 2 === 0 ? "rotate-1" : "-rotate-1"}
                  `}
                >
                  {/* Status Badge */}
                  <div
                    className={`
                    absolute -top-5 -right-5 border-4 border-black px-4 py-1 font-black uppercase text-sm z-10 neo-shadow-sm
                    ${
                      isLive
                        ? "bg-black text-yellow-300 animate-pulse rotate-12"
                        : "bg-gray-300 text-gray-700 -rotate-6"
                    }
                  `}
                  >
                    {tool.status}
                  </div>

                  <div className="bg-white border-4 border-black w-16 h-16 flex items-center justify-center mb-6 neo-shadow-sm group-hover:rotate-12 transition-transform">
                    <Icon size={32} className="text-black" />
                  </div>

                  <h3 className="text-2xl font-black uppercase mb-3 leading-tight text-black">
                    {tool.title}
                  </h3>

                  <p className="text-black font-bold text-base leading-relaxed mb-8 flex-grow">
                    {tool.desc}
                  </p>

                  <div className="mt-auto flex items-center justify-between border-t-4 border-black pt-4">
                    <span className="font-black uppercase text-sm">
                      {isLive ? "Insert Coin" : "Under Construction"}
                    </span>
                    <ArrowRight
                      size={24}
                      className="transition-transform group-hover:translate-x-2"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {}
        <section className="mt-32 w-full max-w-2xl text-center flex flex-col items-center">
          <div className="border-4 border-black bg-white p-6 neo-shadow rotate-1">
            <p className="text-2xl font-black uppercase leading-tight">
              "This website should probably not exist, but we're glad it does."
            </p>
          </div>

          <div className="mt-8 bg-black text-white px-6 py-2 border-4 border-black font-bold uppercase rotate-[-2deg]">
            Made with AI, curiosity, and zero adult supervision.
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
