import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Swords,
  ScrollText,
  UserRound,
  MessageSquareText,
  MoonStar,
  Cookie,
  User,
  LogIn,
  LogOut,
  Coins,
  Cpu,
  Ghost,
  FolderCode,
} from "lucide-react";
import { usePlayground } from "../hooks/usePlayground";
// import type { AIModel } from "../types/ai";
import { Link } from "react-router-dom";

// const isLoggedIn = true; // change to false to test
// const tokensUsed = "12,450";

const playgroundItems = [
  {
    name: "AI Battle Arena",
    description: "Pit AI models against each other",
    icon: Swords,
    href: "/battle-arena",
    color: "bg-red-400",
  },
  {
    name: "AI Excuse Generator",
    description: "Generate creative excuses instantly",
    icon: ScrollText,
    href: "/excuse-generator",
    color: "bg-green-400",
  },
  {
    name: "AI NPC Generator",
    description: "Create unique NPC characters",
    icon: UserRound,
    href: "/npc-generator",
    color: "bg-orange-400",
  },
  {
    name: "Desi Explainer",
    description: "Complex topics explained with damage",
    icon: MessageSquareText,
    href: "/explain-like",
    color: "bg-pink-400",
  },
  {
    name: "AI Dream Interpreter",
    description: "Decode your unhinged dreams",
    icon: MoonStar,
    href: "/dream-interpreter",
    color: "bg-purple-400",
  },
  {
    name: "Fortune Cookie",
    description: "Receive your questionable fortune",
    icon: Cookie,
    href: "/fortune-cookie",
    color: "bg-blue-400",
  },
  {
    name: "Horror Story Generator",
    description: "Generate spine-chilling horror stories",
    icon: Ghost,
    href: "/horror-story-generator",
    color: "bg-violet-400",
  },
  {
    name: "God Mode Custom",
    description:
      "Create your own AI agent with custom prompts and personalities",
    icon: FolderCode,
    href: "/custom-agents",
    color: "bg-cyan-400",
  },
];

const Header = () => {
  const {
    user,
    signIn,
    signOut,
    model,
    models,
    setModel,
    isAuthenticated,
    messagesSent,
  } = usePlayground();

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("AI Playground");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent): void => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <style>
        {`
          .neo-shadow { box-shadow: 6px 6px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-sm { box-shadow: 4px 4px 0px 0px rgba(0,0,0,1); }
          .neo-shadow-hover:hover { box-shadow: 8px 8px 0px 0px rgba(0,0,0,1); transform: translate(-2px, -2px); }
          .neo-shadow-active:active { box-shadow: 2px 2px 0px 0px rgba(0,0,0,1); transform: translate(4px, 4px); }
        `}
      </style>

      <header className="sticky top-0 z-50 w-full border-b-4 border-black bg-white text-black selection:bg-pink-500 selection:text-white">
        <div className="mx-auto p-6 flex max-w-7xl items-center justify-between">
          {/* Logo Section */}
          <Link
            to="/"
            className="group flex items-center gap-2 cursor-pointer select-none w-64"
          >
            <div className="bg-yellow-300 border-4 border-black p-2 rotate-[-6deg] group-hover:rotate-0 transition-transform neo-shadow-sm">
              <Cpu size={28} className="text-black" />
            </div>
            <h1 className="text-xl font-black uppercase tracking-tighter ml-2 group-hover:text-pink-500 transition-colors">
              AI Attic
            </h1>
          </Link>

          {/* Center: Playground Launcher */}
          <div
            ref={dropdownRef}
            className="relative hidden sm:flex flex-1 justify-center px-4 z-50"
          >
            <button
              onClick={() => {
                setOpen((prev) => !prev);
                setProfileOpen(false);
              }}
              className={`
                flex min-w-[280px] items-center justify-between gap-4 
                border-4 border-black bg-pink-400 px-6 py-3
                transition-all duration-200 
                ${
                  open
                    ? "neo-shadow-active bg-pink-500"
                    : "neo-shadow hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                }
              `}
            >
              <div className="flex items-center gap-3">
                <div className="text-left">
                  <p className="text-[10px] font-black uppercase tracking-widest text-black/70 mb-0.5">
                    Pick Your Poison
                  </p>
                  <p
                    className="font-black text-lg text-white uppercase"
                    style={{ WebkitTextStroke: "1px black" }}
                  >
                    {selected}
                  </p>
                </div>
              </div>

              <ChevronDown
                size={24}
                strokeWidth={3}
                className={`text-black transition-transform duration-300 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Launcher Dropdown */}
            {open && (
              <div
                className="
                  absolute top-full w-[60vw] max-w-150 overflow-hidden 
                  border-4 border-black bg-white p-2 
                  shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]
                  animate-in fade-in slide-in-from-top-4 duration-200
                "
              >
                <div className="bg-black text-white text-xs font-black uppercase tracking-widest py-1 px-2 mb-2 text-center rotate-1">
                  Active Modules
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {playgroundItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        onClick={() => {
                          setSelected(item.name);
                          setOpen(false);
                        }}
                        to={item.href || "#"}
                        className="
                        group flex w-full items-center gap-4 border-2 border-transparent
                        p-3 text-left transition-all duration-150
                        hover:border-black hover:bg-gray-100 hover:rotate-1
                      "
                      >
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center border-2 border-black ${item.color} group-hover:scale-110 transition-transform shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]`}
                        >
                          <Icon size={24} className="text-black" />
                        </div>
                        <div>
                          <p className="font-black uppercase text-black text-sm leading-none mb-1">
                            {item.name}
                          </p>
                          <p className="text-xs font-bold text-gray-500 leading-tight">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right: Profile Dropdown */}
          <div className="relative flex justify-end w-64" ref={profileRef}>
            <button
              onClick={() => {
                setProfileOpen(!profileOpen);
                setOpen(false);
              }}
              className={`
                flex items-center gap-3 border-4 border-black bg-yellow-300 px-4 py-2
                transition-all duration-200
                ${
                  profileOpen
                    ? "neo-shadow-active bg-yellow-400"
                    : "neo-shadow hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
                }
              `}
            >
              <div className="flex h-10 w-10 overflow-hidden items-center justify-center border-2 border-black bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                {user?.avatar && isAuthenticated ? (
                  <img
                    src={user.avatar}
                    alt="avatar"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <User size={24} className="text-black" />
                )}
              </div>

              <div className="hidden md:block text-left">
                {!isAuthenticated ? (
                  <span className="font-black uppercase text-sm">Guest</span>
                ) : (
                  <span className="font-black uppercase text-sm truncate max-w-[100px] block">
                    {user?.username}
                  </span>
                )}
              </div>

              <ChevronDown
                size={20}
                strokeWidth={3}
                className={`transition-transform duration-300 ${
                  profileOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {profileOpen && (
              <div
                className="
                  absolute right-0 top-full w-80 
                  border-4 border-black bg-white
                  shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]
                  animate-in fade-in zoom-in-95 duration-200
                "
              >
                {/* Profile Header */}
                <div className="border-b-4 border-black bg-blue-400 p-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 opacity-20 -rotate-12 translate-x-4 -translate-y-4">
                    <UserRound size={100} />
                  </div>
                  <p className="text-xs font-black uppercase tracking-widest text-black/70 mb-1">
                    Player 1 Status
                  </p>
                  {isAuthenticated ? (
                    <>
                      <p
                        className="font-black text-xl text-white uppercase"
                        style={{ WebkitTextStroke: "1px black" }}
                      >
                        {user?.username}
                      </p>
                      <p className="text-sm font-bold text-black mt-1 bg-white/50 inline-block px-2">
                        {user?.email}
                      </p>
                    </>
                  ) : (
                    <p
                      className="font-black text-xl text-white uppercase"
                      style={{ WebkitTextStroke: "1px black" }}
                    >
                      Not Logged In
                    </p>
                  )}
                </div>

                {/* Token Usage */}
                <div className="border-b-4 border-black p-4 bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center border-4 border-black bg-green-400 rotate-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <Coins size={24} className="text-black" />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase text-gray-500">
                        Tokens Burned
                      </p>
                      <p className="font-black text-2xl text-black">
                        {messagesSent.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* AI Model Selector */}
                {isAuthenticated && (
                  <div className="border-b-4 border-black p-4">
                    <p className="mb-2 text-xs font-black uppercase text-gray-500">
                      Brain Selection
                    </p>
                    <select
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      className="
                      w-full cursor-pointer appearance-none rounded-none
                      border-4 border-black bg-pink-100 px-4 py-3 
                      text-sm font-black uppercase text-black
                      focus:outline-none focus:ring-0
                      shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
                      active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-[2px] active:translate-x-[2px]
                    "
                    >
                      {models.length > 0 ? (
                        models.map((item) => (
                          <option key={item.modelId} value={item.modelId}>
                            {item.name}
                          </option>
                        ))
                      ) : (
                        <option value="default">Default Model</option>
                      )}
                    </select>
                  </div>
                )}

                {/* Auth Actions */}
                <div className="p-4 bg-white">
                  {isAuthenticated ? (
                    <button
                      onClick={async () => {
                        await signOut();
                        setProfileOpen(false);
                      }}
                      className="
                        flex w-full items-center justify-center gap-3 
                        border-4 border-black bg-red-500 px-4 py-3 
                        text-left font-black uppercase text-white
                        transition-all hover:bg-red-600 neo-shadow-sm hover:neo-shadow-active
                      "
                    >
                      <LogOut size={20} />
                      Rage Quit
                    </button>
                  ) : (
                    <button
                      onClick={async () => {
                        await signIn();
                        setProfileOpen(false);
                      }}
                      className="
                        flex w-full items-center justify-center gap-3 
                        border-4 border-black bg-blue-500 px-4 py-3 
                        text-left font-black uppercase text-black
                        transition-all hover:bg-blue-600 neo-shadow-sm hover:neo-shadow-active
                      "
                    >
                      <LogIn size={20} />
                      Insert Coin to Sign In
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
