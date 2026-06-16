import {
  HardHat,
  Wrench,
  Coffee,
  Cookie,
  FileWarning,
  GraduationCap,
  Home,
  Zap,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

const ComingSoonPage = () => {
  // Navigation cards data
  const TOOLS = [
    {
      title: "Fortune Cookie",
      path: "/fortune-cookie",
      icon: Cookie,
      color: "bg-blue-400",
      textColor: "text-blue-900",
      desc: "Receive wisdom of questionable accuracy.",
      status: "LIVE",
    },
    {
      title: "Excuse Generator",
      path: "/excuse-generator",
      icon: FileWarning,
      color: "bg-green-400",
      textColor: "text-green-900",
      desc: "Professional-grade excuses crafted by artificial intelligence.",
      status: "LIVE",
    },
    {
      title: "Explainer",
      path: "/explain-like",
      icon: GraduationCap,
      color: "bg-pink-400",
      textColor: "text-pink-900",
      desc: "Complex topics explained like an Indian.",
      status: "LIVE",
    },
  ];

  const COMING_SOON = [
    {
      title: "AI Dream Interpreter",
      icon: Zap,
      color: "bg-gray-300",
      textColor: "text-gray-600",
      desc: "You saw a purple goat? Let's investigate.",
    },
    {
      title: "AI NPC Generator",
      icon: AlertTriangle,
      color: "bg-gray-300",
      textColor: "text-gray-600",
      desc: "Generate random NPCs with strange personalities.",
    },
  ];

  return (
    <div className="relative min-h-screen bg-yellow-400 font-sans text-black overflow-hidden flex flex-col items-center selection:bg-black selection:text-yellow-400 pb-20">
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee {
            display: inline-block;
            white-space: nowrap;
            animation: marquee 15s linear infinite;
          }
          @keyframes spin-slow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .animate-spin-slow { animation: spin-slow 8s linear infinite; }
          
          /* Neo-Brutalist Shadows */
          .neo-shadow { box-shadow: 8px 8px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-sm { box-shadow: 4px 4px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-hover:hover { box-shadow: 12px 12px 0px 0px rgba(0,0,0,1); transform: translate(-4px, -4px); }
          .neo-shadow-active:active { box-shadow: 2px 2px 0px 0px rgba(0,0,0,1); transform: translate(6px, 6px); }
          
          /* Caution Tape Background */
          .bg-caution {
            background-color: #facc15;
            background-image: repeating-linear-gradient(
              45deg,
              transparent,
              transparent 20px,
              #000000 20px,
              #000000 40px
            );
          }
        `}
      </style>

      <div className="w-full bg-black text-yellow-400 border-b-4 border-black py-2 overflow-hidden flex whitespace-nowrap z-20">
        <div className="animate-marquee font-black uppercase text-xl tracking-widest flex items-center gap-4">
          <span>⚠️ CAUTION: AI IS CURRENTLY ON A CHAI BREAK ⚠️</span>
          <span>DO NOT FEED THE BOTS ⚠️</span>
          <span>EXPECT UNHANDLED PROMISES ⚠️</span>
          <span>⚠️ CAUTION: AI IS CURRENTLY ON A CHAI BREAK ⚠️</span>
          <span>DO NOT FEED THE BOTS ⚠️</span>
          <span>EXPECT UNHANDLED PROMISES ⚠️</span>
        </div>
        {/* Duplicate for seamless looping */}
        <div className="animate-marquee font-black uppercase text-xl tracking-widest flex items-center gap-4 absolute top-2 left-[100%]">
          <span>⚠️ CAUTION: AI IS CURRENTLY ON A CHAI BREAK ⚠️</span>
          <span>DO NOT FEED THE BOTS ⚠️</span>
          <span>EXPECT UNHANDLED PROMISES ⚠️</span>
          <span>⚠️ CAUTION: AI IS CURRENTLY ON A CHAI BREAK ⚠️</span>
          <span>DO NOT FEED THE BOTS ⚠️</span>
          <span>EXPECT UNHANDLED PROMISES ⚠️</span>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto mt-12 px-6 flex flex-col items-center">
        {/* Home Button Floating Top Left */}
        <a
          href="/"
          className="absolute top-0 left-6 md:left-12 flex items-center gap-2 bg-white border-4 border-black px-4 py-2 font-black uppercase transition-all neo-shadow-sm hover:neo-shadow-hover active:neo-shadow-active rotate-[-2deg]"
        >
          <Home size={20} /> Back to Safety
        </a>

        {/* Decorative Icons */}
        <HardHat size={64} className="text-black mb-4 animate-spin-slow" />

        <h1
          className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-center leading-none mb-6 text-white"
          style={{
            textShadow:
              "4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000",
          }}
        >
          Under <br />
          <span className="text-orange-500 block mt-2 text-7xl md:text-9xl">
            Construction
          </span>
        </h1>

        <p className="mb-12 max-w-2xl text-center text-xl md:text-2xl font-bold bg-white border-4 border-black p-4 rotate-1 neo-shadow">
          We are currently building more highly questionable AI tools.
          <br />
          <span className="text-sm font-black text-orange-600 uppercase flex items-center justify-center gap-2 mt-2">
            <Coffee size={16} /> (The devs are sleeping)
          </span>
        </p>

        <div className="w-full mb-16">
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-3xl font-black uppercase bg-black text-white px-4 py-2 inline-block rotate-[-1deg]">
              Play with these while you wait
            </h2>
            <Sparkles className="text-black animate-pulse" size={32} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TOOLS.map((tool, idx) => {
              const Icon = tool.icon;
              return (
                <a
                  key={idx}
                  href={tool.path}
                  className={`
                    group relative flex flex-col border-4 border-black ${
                      tool.color
                    } p-6 
                    transition-all duration-200 neo-shadow hover:neo-shadow-hover active:neo-shadow-active
                    ${idx % 2 === 0 ? "rotate-1" : "rotate-[-1deg]"}
                  `}
                >
                  <div className="absolute -top-4 -right-4 bg-red-500 text-white font-black uppercase px-3 py-1 border-4 border-black rotate-12 animate-pulse">
                    {tool.status}
                  </div>
                  <Icon
                    size={48}
                    className="mb-4 text-black group-hover:scale-110 transition-transform"
                  />
                  <h3 className="text-2xl font-black uppercase mb-2 leading-tight">
                    {tool.title}
                  </h3>
                  <p
                    className={`font-bold ${tool.textColor} text-sm md:text-base`}
                  >
                    {tool.desc}
                  </p>
                  <div className="mt-auto pt-6">
                    <span className="bg-black text-white font-black uppercase px-4 py-2 text-sm w-full block text-center group-hover:bg-white group-hover:text-black border-2 border-transparent group-hover:border-black transition-colors">
                      Launch Tool &rarr;
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <div className="w-full">
          <h2 className="text-3xl font-black uppercase text-black mb-6 flex items-center gap-3 border-b-4 border-black pb-2 inline-block">
            <Wrench size={32} /> Coming Eventually (Maybe)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {COMING_SOON.map((tool, idx) => {
              const Icon = tool.icon;
              return (
                <div
                  key={idx}
                  className={`
                    relative flex items-center gap-4 border-4 border-dashed border-black ${tool.color} p-4 
                    opacity-80 cursor-not-allowed
                  `}
                >
                  <div className="bg-black text-white p-3">
                    <Icon size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black uppercase">
                      {tool.title}
                    </h3>
                    <p className={`font-bold ${tool.textColor} text-sm`}>
                      {tool.desc}
                    </p>
                  </div>
                  {/* Warning Tape Overlay */}
                  <div className="absolute inset-0 pointer-events-none opacity-20 bg-caution mix-blend-overlay"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonPage;
