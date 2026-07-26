import { 
    ExternalLink, 
    ArrowRight, 
    Rocket, 
    Code2, 
    Target, 
    Users, 
    Wrench, 
    Sparkles, 
    Video, 
    FileText, 
    Clock, 
    Globe, 
    Layers
} from "lucide-react";
import officeImage from "../assets/images/office_collaboration_1785050006281.jpg";
import dashboardImage from "../assets/images/toolverse_dashboard_1785050021043.jpg";

export default function About() {
    return (
        <main className="min-h-screen pt-28 pb-16 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 text-slate-900 dark:text-slate-100 transition-colors duration-300">
            <div className="max-w-6xl mx-auto space-y-20">
                
                {/* HERO SECTION: Two-Column Layout */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    
                    {/* Left Column: Copy & Actions */}
                    <div className="lg:col-span-7 space-y-6 text-left">
                        {/* Small badge */}
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/80 text-indigo-700 dark:text-indigo-300 text-xs font-bold tracking-wider uppercase">
                            <Sparkles className="size-3.5 text-indigo-600 dark:text-indigo-400" />
                            <span>About Auditly</span>
                        </div>

                        {/* Large Heading */}
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                            Building Smarter Tools <br className="hidden sm:inline" />
                            for a <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800 dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-200 bg-clip-text text-transparent">Better Web</span>
                        </h1>

                        {/* Description */}
                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                            Auditly is a modern SaaS platform that helps developers, businesses, students, and website owners analyze website health and performance instantly. We build simple, powerful software that transforms technical data into clear insights, making website optimization faster, easier, and more accessible for everyone.
                        </p>

                        {/* Primary Button */}
                        <div className="pt-2">
                            <a
                                href="https://tool-verse-beige.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-sm shadow-xl shadow-indigo-600/25 transition-all duration-200 active:scale-95 group"
                            >
                                <span>Explore More Tools</span>
                                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Office / Collaboration Image */}
                    <div className="lg:col-span-5 relative">
                        <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl shadow-indigo-500/10 group">
                            {/* Ambient Soft Glow Background */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition duration-500 -z-10" />
                            
                            <img 
                                src={officeImage} 
                                alt="Auditly team collaboration" 
                                className="w-full h-auto object-cover rounded-3xl group-hover:scale-105 transition-transform duration-500"
                            />
                            
                            {/* Soft Gradient Overlay for SaaS finish */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none rounded-3xl" />
                        </div>
                    </div>

                </section>

                {/* SECTION 2: Four Equal Feature Cards */}
                <section className="space-y-6">
                    <div className="text-center max-w-2xl mx-auto space-y-2">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                            Core Pillars & Philosophy
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                            Empowering developers, students, and businesses with modern digital software.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        
                        {/* Card 1: What We Do */}
                        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-xl shadow-xl shadow-slate-200/40 dark:shadow-none hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 flex flex-col justify-between group">
                            <div className="space-y-4">
                                <div className="size-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-100 dark:border-indigo-900/80 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                                    <Rocket className="size-6" />
                                </div>
                                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                                    <span>🚀</span> What We Do
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                    We help developers, businesses, students, and website owners instantly analyze website performance, SEO, accessibility, and overall website health through a clean and interactive dashboard.
                                </p>
                            </div>
                        </div>

                        {/* Card 2: What We Build */}
                        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-xl shadow-xl shadow-slate-200/40 dark:shadow-none hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 flex flex-col justify-between group">
                            <div className="space-y-4">
                                <div className="size-12 rounded-2xl bg-purple-50 dark:bg-purple-950/80 border border-purple-100 dark:border-purple-900/80 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                                    <Code2 className="size-6" />
                                </div>
                                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                                    <span>💻</span> What We Build
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                    We build modern Software-as-a-Service (SaaS) products focused on developer productivity, website analysis, AI-powered tools, and workflow automation with simple, fast, and user-friendly experiences.
                                </p>
                            </div>
                        </div>

                        {/* Card 3: Our Mission */}
                        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-xl shadow-xl shadow-slate-200/40 dark:shadow-none hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 flex flex-col justify-between group">
                            <div className="space-y-4">
                                <div className="size-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-100 dark:border-indigo-900/80 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                                    <Target className="size-6" />
                                </div>
                                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                                    <span>🎯</span> Our Mission
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                    Our mission is to make people familiar with modern technologies and powerful digital tools through simple, fast, and accessible SaaS applications. We aim to build software that helps developers, students, businesses, and creators improve productivity, automate everyday tasks, and stay updated with the latest innovations in technology. Through continuous innovation, we strive to create reliable, user-friendly, and intelligent solutions that make technology easier to understand and more accessible for everyone.
                                </p>
                            </div>
                        </div>

                        {/* Card 4: Built For Everyone */}
                        <div className="p-6 sm:p-8 rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-xl shadow-xl shadow-slate-200/40 dark:shadow-none hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 flex flex-col justify-between group">
                            <div className="space-y-4">
                                <div className="size-12 rounded-2xl bg-purple-50 dark:bg-purple-950/80 border border-purple-100 dark:border-purple-900/80 flex items-center justify-center text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                                    <Users className="size-6" />
                                </div>
                                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                                    <span>👥</span> Built For Everyone
                                </h3>
                                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                    Whether you're a developer, student, startup, business owner, or creator, Auditly is designed to help you analyze websites quickly and improve their performance with confidence.
                                </p>
                            </div>
                        </div>

                    </div>
                </section>

                {/* SECTION 3: Two Equal Cards (Left: ToolVerse / Right: Upcoming Products) */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                    
                    {/* LEFT CARD: Explore More Tools - ToolVerse */}
                    <div className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 backdrop-blur-xl shadow-xl shadow-slate-200/40 dark:shadow-none flex flex-col justify-between space-y-6 group">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800/80 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                                    <Wrench className="size-3.5 text-indigo-600 dark:text-indigo-400" />
                                    <span>Product Ecosystem</span>
                                </div>
                                <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">SaaS Suite</span>
                            </div>

                            <div>
                                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-bold uppercase tracking-wider block mb-1">
                                    Explore More Tools
                                </span>
                                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                    ToolVerse
                                </h3>
                            </div>

                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                ToolVerse is an all-in-one SaaS platform offering productivity tools, calculators, generators, converters, and smart utilities designed to simplify everyday digital tasks.
                            </p>

                            {/* Modern Laptop/Dashboard Illustration */}
                            <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 shadow-md my-4">
                                <img 
                                    src={dashboardImage} 
                                    alt="ToolVerse dashboard preview" 
                                    className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 to-transparent pointer-events-none" />
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                            <a
                                href="https://tool-verse-beige.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 text-center transition active:scale-95 flex items-center justify-center gap-2"
                            >
                                <span>Explore ToolVerse</span>
                                <ArrowRight className="size-3.5" />
                            </a>

                            <a
                                href="https://tool-verse-beige.vercel.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs border border-slate-200 dark:border-slate-700 text-center transition active:scale-95 flex items-center justify-center gap-1.5"
                            >
                                <ExternalLink className="size-3.5 text-indigo-500" />
                                <span>Visit Website</span>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT CARD: Upcoming Products */}
                    <div className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 backdrop-blur-xl shadow-xl shadow-slate-200/40 dark:shadow-none flex flex-col justify-between space-y-6">
                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                                <div>
                                    <span className="text-xs text-purple-600 dark:text-purple-400 font-bold uppercase tracking-wider block mb-1">
                                        Roadmap
                                    </span>
                                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                                        Upcoming Products
                                    </h3>
                                </div>
                                <span className="px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-mono font-bold">
                                    2 In Pipeline
                                </span>
                            </div>

                            {/* Two Roadmap Cards */}
                            <div className="space-y-4">
                                
                                {/* Roadmap 1: AI Creative Studio */}
                                <div className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-purple-300 dark:hover:border-purple-700 transition space-y-3 group">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 font-bold">
                                                <Video className="size-4" />
                                            </div>
                                            <h4 className="text-base font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                                                <span>🤖</span> AI Creative Studio
                                            </h4>
                                        </div>
                                        <span className="px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-[11px] font-bold">
                                            Coming Soon
                                        </span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                        A complete AI toolkit featuring an AI Video Generator, AI Image Generator, and AI Voice Generator that helps creators generate high-quality content faster using artificial intelligence.
                                    </p>
                                </div>

                                {/* Roadmap 2: AI Resume Builder */}
                                <div className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 hover:border-indigo-300 dark:hover:border-indigo-700 transition space-y-3 group">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2.5">
                                            <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold">
                                                <FileText className="size-4" />
                                            </div>
                                            <h4 className="text-base font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                                                <span>📄</span> AI Resume Builder
                                            </h4>
                                        </div>
                                        <span className="px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-[11px] font-bold">
                                            Coming Soon
                                        </span>
                                    </div>
                                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                        Create professional ATS-friendly resumes using AI-powered suggestions, modern templates, and one-click PDF export.
                                    </p>
                                </div>

                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
                            <span className="flex items-center gap-1.5">
                                <Clock className="size-3.5 text-indigo-500" />
                                Next Generation Releases
                            </span>
                            <span>2026 Vision</span>
                        </div>
                    </div>

                </section>

            </div>
        </main>
    );
}
