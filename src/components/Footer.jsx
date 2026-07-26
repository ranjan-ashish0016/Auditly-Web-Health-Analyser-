import { Link } from "react-router-dom";
import { 
    Sparkles, 
    Github, 
    Linkedin, 
    Instagram, 
    Mail, 
    ExternalLink, 
    Heart, 
    Code2, 
    User, 
    FileText, 
    Wrench, 
    Layers, 
    Bug, 
    CheckCircle2,
    ArrowUpRight
} from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full border-t border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl transition-colors duration-300 pt-16 pb-12 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32">
            <div className="max-w-6xl mx-auto space-y-12">
                
                {/* FOUR COLUMNS GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
                    
                    {/* COLUMN 1: AUDITLY BRAND (Span 4) */}
                    <div className="lg:col-span-4 space-y-4">
                        <Link to="/" className="inline-flex items-center gap-2.5 text-xl font-black text-slate-900 dark:text-white tracking-tight group">
                            <div className="size-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                                <Sparkles className="size-4" />
                            </div>
                            <span>Auditly</span>
                        </Link>

                        <div className="inline-block px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/60 dark:border-indigo-800/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold uppercase tracking-wider">
                            Modern Website Audit Platform
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                            Auditly helps developers, businesses, students, and website owners analyze website health, SEO, accessibility, performance, and technical insights through a clean, interactive dashboard.
                        </p>

                        {/* Social Links */}
                        <div className="pt-2 flex items-center gap-2.5">
                            <a
                                href="https://github.com/ranjan-ashish0016"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub Profile"
                                className="size-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
                            >
                                <Github className="size-4" />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/ashish-ranjan-842741298/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn Profile"
                                className="size-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
                            >
                                <Linkedin className="size-4" />
                            </a>

                            <a
                                href="https://www.instagram.com/ashishranjan6206?igsh=MW12eHZhZGJ2N2VqdA=="
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram Profile"
                                className="size-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
                            >
                                <Instagram className="size-4" />
                            </a>

                            <a
                                href="mailto:ashishranjan6206@gmail.com"
                                aria-label="Email Contact"
                                className="size-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 dark:hover:text-white text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-sm"
                            >
                                <Mail className="size-4" />
                            </a>
                        </div>
                    </div>

                    {/* COLUMN 2: PRODUCT (Span 2) */}
                    <div className="lg:col-span-2 space-y-4">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                            Product
                        </h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm">
                            <li>
                                <Link to="/" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition flex items-center gap-1.5">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/features" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition flex items-center gap-1.5">
                                    Features
                                </Link>
                            </li>
                            <li>
                                <Link to="/recent" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition flex items-center gap-1.5">
                                    Recent Audits
                                </Link>
                            </li>
                            <li>
                                <Link to="/" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition flex items-center gap-1.5">
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition flex items-center gap-1.5">
                                    About
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* COLUMN 3: RESOURCES (Span 3) */}
                    <div className="lg:col-span-3 space-y-4">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                            Resources
                        </h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm">
                            <li>
                                <a
                                    href="https://github.com/ranjan-ashish0016/web-Health-Analyser"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition inline-flex items-center gap-1.5 group"
                                >
                                    <span>Documentation</span>
                                    <ExternalLink className="size-3 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://github.com/ranjan-ashish0016/web-Health-Analyser"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition inline-flex items-center gap-1.5 group"
                                >
                                    <span>GitHub Repository</span>
                                    <ExternalLink className="size-3 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition" />
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://tool-verse-beige.vercel.app/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition inline-flex items-center gap-1.5 group"
                                >
                                    <span>Explore ToolVerse</span>
                                    <ArrowUpRight className="size-3.5 text-indigo-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </a>
                            </li>
                            <li>
                                <Link to="/about" className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition flex items-center gap-1.5">
                                    Upcoming Products
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="https://github.com/ranjan-ashish0016/web-Health-Analyser/issues"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition inline-flex items-center gap-1.5 group"
                                >
                                    <span>Report Issue</span>
                                    <ExternalLink className="size-3 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition" />
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* COLUMN 4: CONNECT (Span 3) */}
                    <div className="lg:col-span-3 space-y-4 p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 backdrop-blur-md">
                        <div className="space-y-1">
                            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                                <User className="size-3.5 text-indigo-500" />
                                Connect
                            </h4>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">
                                Ashish Ranjan
                            </p>
                            <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
                                Developer & Creator
                            </p>
                        </div>

                        <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 space-y-2 text-xs font-medium">
                            <a
                                href="mailto:ashishranjan6206@gmail.com"
                                className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition truncate"
                            >
                                <Mail className="size-3.5 text-indigo-500 shrink-0" />
                                <span className="truncate">ashishranjan6206@gmail.com</span>
                            </a>

                            <a
                                href="https://github.com/ranjan-ashish0016"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                            >
                                <Github className="size-3.5 text-indigo-500 shrink-0" />
                                <span>GitHub Profile</span>
                            </a>

                            <a
                                href="https://www.linkedin.com/in/ashish-ranjan-842741298/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                            >
                                <Linkedin className="size-3.5 text-indigo-500 shrink-0" />
                                <span>LinkedIn Profile</span>
                            </a>

                            <a
                                href="https://www.instagram.com/ashishranjan6206?igsh=MW12eHZhZGJ2N2VqdA=="
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
                            >
                                <Instagram className="size-3.5 text-indigo-500 shrink-0" />
                                <span>Instagram Profile</span>
                            </a>
                        </div>
                    </div>

                </div>

                {/* BOTTOM BAR */}
                <div className="pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                    
                    {/* Left */}
                    <div className="text-center md:text-left font-medium">
                        © 2026 Auditly. All rights reserved.
                    </div>

                    {/* Center */}
                    <div className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300 text-center">
                        <span>Built with</span>
                        <Heart className="size-3.5 text-rose-500 fill-rose-500 animate-pulse" />
                        <span>using React, Node.js & Tailwind CSS</span>
                    </div>

                    {/* Right: Rounded Pill Button */}
                    <div>
                        <a
                            href="https://digitalheroestraining.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-indigo-500/10 hover:from-indigo-600 hover:to-purple-600 hover:text-white dark:bg-indigo-950/60 dark:hover:bg-indigo-600 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold transition-all duration-300 shadow-sm hover:shadow-indigo-500/25 hover:shadow-lg active:scale-95 group"
                        >
                            <span className="group-hover:scale-110 transition-transform">🚀</span>
                            <span>Built for Digital Heroes Training Task</span>
                        </a>
                    </div>

                </div>

            </div>
        </footer>
    );
}
