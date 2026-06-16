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
} from "lucide-react";

const isLoggedIn = true; // change to false to test
const tokensUsed = "12,450";

const playgroundItems = [
  {
    name: "AI Battle Arena",
    description: "Pit AI models against each other",
    icon: Swords,
  },
  {
    name: "AI Excuse Generator",
    description: "Generate creative excuses instantly",
    icon: ScrollText,
  },
  {
    name: "AI NPC Generator",
    description: "Create unique NPC characters",
    icon: UserRound,
  },
  {
    name: "Indian AI Explains",
    description: "Complex topics explained simply",
    icon: MessageSquareText,
  },
  {
    name: "AI Dream Interpreter",
    description: "Decode your dreams with AI",
    icon: MoonStar,
  },
  {
    name: "AI Fortune Cookie Machine",
    description: "Receive your AI fortune",
    icon: Cookie,
  },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("AI Playground");
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="group w-64 cursor-pointer select-none">
          <h1 className="text-2xl w-fit font-black tracking-tight">
            <span className="bg-linear-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
              AI
            </span>
            <span className="text-white"> Arcade</span>
          </h1>
        </div>

        {/* Playground Launcher */}
        <div
          ref={dropdownRef}
          className="relative flex flex-1 justify-center px-4"
        >
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="
              flex
              min-w-85
              items-center
              justify-between
              gap-3
              rounded-2xl
              border
              border-white/10
              bg-white/4
              px-5
              py-3.5
              text-white
              backdrop-blur-md
              transition-all
              duration-200
              hover:border-cyan-400/30
              hover:bg-white/6
            "
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10">
                ✨
              </div>

              <div className="text-left">
                <p className="text-xs text-slate-400">Launch Tool</p>
                <p className="font-medium">{selected}</p>
              </div>
            </div>

            <ChevronDown
              size={18}
              className={`transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Dropdown */}
          {open && (
            <div
              className="
                absolute
                top-18
                w-105
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-slate-900/95
                p-2
                shadow-2xl
                backdrop-blur-xl
              "
            >
              {playgroundItems.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setSelected(item.name);
                      setOpen(false);

                      // navigate here if needed
                      // navigate('/battle-arena')
                    }}
                    className="
                      flex
                      w-full
                      items-center
                      gap-4
                      rounded-2xl
                      p-3
                      text-left
                      transition-all
                      duration-150
                      hover:bg-white/5
                    "
                  >
                    <div
                      className="
                        flex
                        h-11
                        w-11
                        items-center
                        justify-center
                        rounded-xl
                        bg-cyan-500/10
                        text-cyan-400
                      "
                    >
                      <Icon size={20} />
                    </div>

                    <div>
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="text-sm text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right side placeholder */}
        <div className="relative w-64" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="
      flex
      items-center
      float-right
      gap-2
      rounded-2xl
      border
      border-white/10
      bg-white/4
      px-4
      py-3
      text-white
      transition-all
      hover:border-cyan-400/30
      hover:bg-white/6
    "
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500/10">
              <User size={18} />
            </div>

            <ChevronDown
              size={16}
              className={`transition-transform ${
                profileOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {profileOpen && (
            <div
              className="
        absolute
        right-0
        top-16
        w-72
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-slate-900/95
        p-2
        shadow-2xl
        backdrop-blur-xl
      "
            >
              {/* Profile Info */}
              <div className="border-b border-white/10 px-4 py-4">
                <p className="text-sm text-slate-400">AI Arcade Account</p>

                <p className="mt-1 font-medium text-white">guest@aiarcade.ai</p>
              </div>

              {/* Token Usage */}
              <div className="px-4 py-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-cyan-500/10 p-2 text-cyan-400">
                    <Coins size={18} />
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">Tokens Used</p>

                    <p className="font-semibold text-white">{tokensUsed}</p>
                  </div>
                </div>
              </div>

              {/* Auth Action */}
              <div className="border-t border-white/10 p-2">
                {isLoggedIn ? (
                  <button
                    className="
              flex
              w-full
              items-center
              gap-3
              rounded-2xl
              px-4
              py-3
              text-left
              text-white
              transition-colors
              hover:bg-white/5
            "
                  >
                    <LogOut size={18} />
                    Sign Out
                  </button>
                ) : (
                  <button
                    className="
              flex
              w-full
              items-center
              gap-3
              rounded-2xl
              px-4
              py-3
              text-left
              text-white
              transition-colors
              hover:bg-white/5
            "
                  >
                    <LogIn size={18} />
                    Sign In
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
