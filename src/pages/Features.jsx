import { Zap, LayoutDashboard, Download, Sparkles, Unlink, ShieldCheck, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export default function Features() {
    const currentFeatures = [
        {
            icon: Zap,
            title: "Fast Website Analysis",
            description: "Analyze any public website within seconds.",
            badge: "Live",
            badgeColor: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
        },
        {
            icon: LayoutDashboard,
            title: "Interactive Dashboard",
            description: "Visualize website health, SEO score, accessibility score, and response time with modern charts.",
            badge: "Live",
            badgeColor: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
        },
        {
            icon: Download,
            title: "Export Reports",
            description: "Download audit reports as PDF or JSON or copy them to the clipboard.",
            badge: "Live",
            badgeColor: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
        }
    ];

    const upcomingFeatures = [
        {
            icon: Sparkles,
            title: "AI Website Recommendations",
            description: "Get intelligent, AI-powered insights and actionable optimization recommendations for your site.",
            badge: "Roadmap",
            badgeColor: "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800"
        },
        {
            icon: Unlink,
            title: "Broken Link Checker",
            description: "Deep crawl pages to locate dead links, broken redirects, and 404 errors instantly.",
            badge: "In Progress",
            badgeColor: "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
        },
        {
            icon: ShieldCheck,
            title: "SSL & Security Analysis",
            description: "Inspect SSL certificate health, security headers, CORS settings, and HTTPS configuration.",
            badge: "Upcoming",
            badgeColor: "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800"
        }
    ];

    return (
        <main className="min-h-screen pt-28 pb-16 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 text-slate-900 dark:text-slate-100 transition-colors duration-300">
            <div className="max-w-6xl mx-auto space-y-16">
                
                {/* Header Section */}
                <div className="text-center space-y-4 max-w-3xl mx-auto">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
                        Features & <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-800 dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-200 bg-clip-text text-transparent">Product Roadmap</span>
                    </h1>
                </div>

                {/* Section 1: Current Features */}
                <section className="space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4">
                        <div>
                            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
                                <CheckCircle2 className="size-6 text-emerald-600 dark:text-emerald-400" />
                                Current Features
                            </h2>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-semibold hidden sm:inline-block">
                            3 Core Modules
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {currentFeatures.map((feature, idx) => {
                            const IconComponent = feature.icon;
                            return (
                                <div 
                                    key={idx}
                                    className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 backdrop-blur-xl shadow-xl shadow-slate-200/50 dark:shadow-none hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 flex flex-col justify-between group"
                                >
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-100 dark:border-indigo-900/80 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                                                <IconComponent className="size-6" />
                                            </div>
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${feature.badgeColor}`}>
                                                {feature.badge}
                                            </span>
                                        </div>

                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-2">
                                                {feature.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Section 2: Upcoming Features */}
                <section className="space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4">
                        <div>
                            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
                                <Clock className="size-6 text-purple-600 dark:text-purple-400" />
                                Upcoming Features
                            </h2>
                            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                                Next-generation capabilities coming soon to the platform.
                            </p>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-mono font-semibold hidden sm:inline-block">
                            Roadmap
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {upcomingFeatures.map((feature, idx) => {
                            const IconComponent = feature.icon;
                            return (
                                <div 
                                    key={idx}
                                    className="p-6 rounded-3xl bg-white/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-xl shadow-lg shadow-slate-200/30 dark:shadow-none hover:border-purple-300 dark:hover:border-purple-700 transition-all duration-300 flex flex-col justify-between group"
                                >
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between">
                                            <div className="p-3 rounded-2xl bg-purple-50 dark:bg-purple-950/80 border border-purple-100 dark:border-purple-900/80 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300">
                                                <IconComponent className="size-6" />
                                            </div>
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${feature.badgeColor}`}>
                                                {feature.badge}
                                            </span>
                                        </div>

                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-2">
                                                {feature.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 font-mono">
                                        <span>Status: Planned</span>
                                        <span>v2.0</span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* Bottom Call-to-Action */}
                <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 text-white shadow-2xl shadow-indigo-600/20 text-center space-y-4 relative overflow-hidden">
                    <div className="absolute -top-20 -right-20 size-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                    <div className="relative z-10 space-y-3">
                        <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                            Ready to analyze your website?
                        </h3>
                        <p className="text-sm text-indigo-100 max-w-lg mx-auto">
                            Run a instant audit right now with speed, SEO metrics, and actionable structural health scores.
                        </p>
                        <div className="pt-2">
                            <Link 
                                to="/" 
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-indigo-950 font-bold text-sm shadow-md hover:bg-indigo-50 transition active:scale-95"
                            >
                                <span>Go to Audit Tool</span>
                                <ArrowRight className="size-4" />
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </main>
    );
}
