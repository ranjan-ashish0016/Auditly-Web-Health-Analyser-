import { NavLink, Link } from "react-router-dom";
import { useTheme } from "../context/useTheme";
import { Sun, Moon, Sparkles, History, Info } from "lucide-react";

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="flex items-center justify-between fixed z-50 top-0 w-full px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 py-3.5 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#0b1120]/85 backdrop-blur-md transition-colors duration-300">
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group">
                <div className="flex items-center justify-center p-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/60 group-hover:scale-105 transition-transform">
                    <img className="h-7 md:h-8 w-auto shrink-0" src="/assets/logo.svg" alt="Auditly Logo" width={32} height={32} />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-800 dark:from-white dark:via-indigo-200 dark:to-slate-200 bg-clip-text text-transparent tracking-tight">
                    Auditly
                </span>
            </Link>

            {/* Center Navigation Links */}
            <div className="flex items-center gap-1 sm:gap-2 p-1 rounded-2xl bg-slate-100/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                            isActive
                                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200/60 dark:border-slate-700/60"
                                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`
                    }
                >
                    Home
                </NavLink>

                <NavLink
                    to="/features"
                    className={({ isActive }) =>
                        `px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                            isActive
                                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200/60 dark:border-slate-700/60"
                                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`
                    }
                >
                    <Sparkles className="size-3.5 text-indigo-500" />
                    <span>Features</span>
                </NavLink>

                <NavLink
                    to="/recent"
                    className={({ isActive }) =>
                        `px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                            isActive
                                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200/60 dark:border-slate-700/60"
                                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`
                    }
                >
                    <History className="size-3.5 text-indigo-500" />
                    <span>Recent Audits</span>
                </NavLink>

                <NavLink
                    to="/about"
                    className={({ isActive }) =>
                        `px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                            isActive
                                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-slate-200/60 dark:border-slate-700/60"
                                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                        }`
                    }
                >
                    <Info className="size-3.5 text-indigo-500" />
                    <span>About</span>
                </NavLink>
            </div>

            {/* Right Controls: Dark/Light mode toggle */}
            <button
                onClick={toggleTheme}
                type="button"
                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                className="relative inline-flex items-center justify-center p-2.5 rounded-2xl bg-slate-100/90 hover:bg-slate-200/90 dark:bg-slate-800/90 dark:hover:bg-slate-700/90 border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer group active:scale-95"
                title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
            >
                <div className="relative size-5 flex items-center justify-center">
                    <Sun 
                        className={`size-5 text-amber-500 absolute transition-all duration-300 transform ${
                            theme === "dark" ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50 pointer-events-none"
                        }`} 
                    />
                    <Moon 
                        className={`size-5 text-indigo-600 dark:text-indigo-400 absolute transition-all duration-300 transform ${
                            theme === "dark" ? "opacity-0 rotate-90 scale-50 pointer-events-none" : "opacity-100 rotate-0 scale-100"
                        }`} 
                    />
                </div>
            </button>
        </nav>
    );
}


