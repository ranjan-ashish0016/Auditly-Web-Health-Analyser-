import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
    Search, 
    Filter, 
    ArrowUpDown, 
    Globe, 
    Clock, 
    Zap, 
    ShieldCheck, 
    BarChart3, 
    Trash2, 
    RotateCcw, 
    ExternalLink, 
    FileText, 
    X, 
    Plus, 
    History,
    Sparkles,
    CheckCircle2,
    AlertCircle
} from "lucide-react";
import ReportSection from "../components/audit/ReportSection";

// Default initial sample audits if localStorage is empty
const INITIAL_MOCK_AUDITS = [
    {
        id: "mock-1",
        url: "https://github.com",
        domain: "github.com",
        title: "GitHub: Let's build from here",
        date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        formattedDate: "Today at 02:30 PM",
        healthScore: 94,
        httpStatus: 200,
        responseTime: 180,
        seoScore: 95,
        accessibilityScore: 92,
        statusBadge: "Excellent",
        data: {
            url: "https://github.com",
            finalUrl: "https://github.com",
            httpStatus: 200,
            responseTime: 180,
            title: "GitHub: Let's build from here · GitHub",
            metaDescription: "GitHub is where over 100 million developers shape the future of software, together. Contribute to the open source community, manage your Git repositories...",
            h1Count: 1,
            imagesMissingAlt: 0,
            wordCount: 1250,
            success: true
        }
    },
    {
        id: "mock-2",
        url: "https://wikipedia.org",
        domain: "wikipedia.org",
        title: "Wikipedia, the free encyclopedia",
        date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        formattedDate: "Yesterday at 11:15 AM",
        healthScore: 88,
        httpStatus: 200,
        responseTime: 310,
        seoScore: 90,
        accessibilityScore: 85,
        statusBadge: "Excellent",
        data: {
            url: "https://wikipedia.org",
            finalUrl: "https://wikipedia.org",
            httpStatus: 200,
            responseTime: 310,
            title: "Wikipedia, the free encyclopedia",
            metaDescription: "Wikipedia is a free online encyclopedia, created and edited by volunteers around the world and hosted by the Wikimedia Foundation.",
            h1Count: 1,
            imagesMissingAlt: 2,
            wordCount: 890,
            success: true
        }
    },
    {
        id: "mock-3",
        url: "https://vercel.com",
        domain: "vercel.com",
        title: "Vercel: Build and deploy the web",
        date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
        formattedDate: "2 days ago at 04:45 PM",
        healthScore: 72,
        httpStatus: 200,
        responseTime: 620,
        seoScore: 75,
        accessibilityScore: 70,
        statusBadge: "Good",
        data: {
            url: "https://vercel.com",
            finalUrl: "https://vercel.com",
            httpStatus: 200,
            responseTime: 620,
            title: "Vercel: Build and deploy the web",
            metaDescription: "Vercel's Frontend Cloud gives developers the frameworks, workflows, and infrastructure to build a faster, more personalized Web.",
            h1Count: 2,
            imagesMissingAlt: 4,
            wordCount: 450,
            success: true
        }
    }
];

export default function RecentAudits() {
    const navigate = useNavigate();
    const [audits, setAudits] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All"); // All | Excellent | Good | Needs Improvement
    const [sortBy, setSortBy] = useState("latest"); // latest | oldest | bestScore | fastest
    const [selectedAuditForModal, setSelectedAuditForModal] = useState(null);
    const [showClearConfirmModal, setShowClearConfirmModal] = useState(false);

    // Load audit history from localStorage
    useEffect(() => {
        try {
            const stored = JSON.parse(localStorage.getItem("auditly_recent_audits") || "[]");
            // If stored audits contain old mock items, filter them out if needed, or just set stored
            const realAudits = stored.filter(a => !a.id.startsWith("mock-"));
            setAudits(realAudits);
            localStorage.setItem("auditly_recent_audits", JSON.stringify(realAudits));
        } catch (e) {
            console.error("Failed to load audit history:", e);
            setAudits([]);
        }
    }, []);

    // Save updated list to localStorage
    const updateAudits = (newAudits) => {
        setAudits(newAudits);
        try {
            localStorage.setItem("auditly_recent_audits", JSON.stringify(newAudits));
        } catch (e) {
            console.error("Failed to save audits to localStorage:", e);
        }
    };

    // Delete single audit
    const handleDeleteSingle = (id, e) => {
        if (e) e.stopPropagation();
        const updated = audits.filter(a => a.id !== id);
        updateAudits(updated);
    };

    // Clear all history
    const handleClearAll = () => {
        updateAudits([]);
        setShowClearConfirmModal(false);
    };

    // Filter and sort audits
    const filteredAudits = audits.filter(audit => {
        const matchesQuery = 
            (audit.title || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
            (audit.domain || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
            (audit.url || "").toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus = 
            statusFilter === "All" || audit.statusBadge === statusFilter;

        return matchesQuery && matchesStatus;
    }).sort((a, b) => {
        if (sortBy === "latest") {
            return new Date(b.date).getTime() - new Date(a.date).getTime();
        }
        if (sortBy === "oldest") {
            return new Date(a.date).getTime() - new Date(b.date).getTime();
        }
        if (sortBy === "bestScore") {
            return b.healthScore - a.healthScore;
        }
        if (sortBy === "fastest") {
            return a.responseTime - b.responseTime;
        }
        return 0;
    });

    const handleReAnalyze = (url, e) => {
        if (e) e.stopPropagation();
        navigate(`/?url=${encodeURIComponent(url)}`);
    };

    const getBadgeStyle = (status) => {
        switch (status) {
            case "Excellent":
                return "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800";
            case "Good":
                return "bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800";
            case "Needs Improvement":
            default:
                return "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800";
        }
    };

    const getScoreColor = (score) => {
        if (score >= 80) return "text-emerald-600 dark:text-emerald-400 border-emerald-500";
        if (score >= 55) return "text-indigo-600 dark:text-indigo-400 border-indigo-500";
        return "text-amber-600 dark:text-amber-400 border-amber-500";
    };

    return (
        <main className="min-h-screen pt-28 pb-16 px-4 sm:px-6 md:px-16 lg:px-24 xl:px-32 text-slate-900 dark:text-slate-100 transition-colors duration-300">
            <div className="max-w-6xl mx-auto space-y-8">
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800 pb-6">
                    <div className="space-y-2">
                        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                            Recent Audits
                        </h1>
                        <p className="text-sm text-slate-600 dark:text-slate-300">
                            View and revisit your previously analyzed websites.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        {audits.length > 0 && (
                            <button
                                onClick={() => setShowClearConfirmModal(true)}
                                type="button"
                                className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition active:scale-95 flex items-center gap-2 cursor-pointer"
                            >
                                <Trash2 className="size-3.5" />
                                <span>Clear History</span>
                            </button>
                        )}
                        <Link
                            to="/"
                            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-lg shadow-indigo-600/20 transition active:scale-95 flex items-center gap-2"
                        >
                            <Plus className="size-3.5" />
                            <span>Audit New Website</span>
                        </Link>
                    </div>
                </div>

                {/* Filters, Search & Sorting Bar */}
                {audits.length > 0 && (
                    <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md shadow-md shadow-slate-200/30 dark:shadow-none flex flex-col md:flex-row items-center justify-between gap-4">
                        
                        {/* Search Input */}
                        <div className="relative w-full md:w-80">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by website name or URL..."
                                className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition"
                            />
                            {searchQuery && (
                                <button 
                                    onClick={() => setSearchQuery("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                >
                                    <X className="size-3.5" />
                                </button>
                            )}
                        </div>

                        {/* Filter & Sort controls */}
                        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                            {/* Filter Status */}
                            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200/60 dark:border-slate-700/60 text-xs">
                                <span className="px-2 text-slate-400 font-semibold flex items-center gap-1">
                                    <Filter className="size-3" />
                                    <span className="hidden sm:inline">Status:</span>
                                </span>
                                {["All", "Excellent", "Good", "Needs Improvement"].map((badge) => (
                                    <button
                                        key={badge}
                                        onClick={() => setStatusFilter(badge)}
                                        className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                                            statusFilter === badge
                                                ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm"
                                                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                                        }`}
                                    >
                                        {badge === "Needs Improvement" ? "Needs Imp." : badge}
                                    </button>
                                ))}
                            </div>

                            {/* Sort Dropdown */}
                            <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs">
                                <ArrowUpDown className="size-3.5 text-indigo-500" />
                                <span className="text-slate-400 font-medium hidden sm:inline">Sort:</span>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="bg-transparent text-slate-800 dark:text-slate-200 font-semibold focus:outline-none cursor-pointer"
                                >
                                    <option value="latest" className="dark:bg-slate-900">Latest First</option>
                                    <option value="oldest" className="dark:bg-slate-900">Oldest First</option>
                                    <option value="bestScore" className="dark:bg-slate-900">Best Score</option>
                                    <option value="fastest" className="dark:bg-slate-900">Fastest Response</option>
                                </select>
                            </div>
                        </div>

                    </div>
                )}

                {/* Audit Cards Grid */}
                {filteredAudits.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredAudits.map((audit) => (
                            <div
                                key={audit.id}
                                className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 backdrop-blur-xl shadow-xl shadow-slate-200/40 dark:shadow-none hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                            >
                                <div className="space-y-4">
                                    
                                    {/* Top Info Bar */}
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3 min-w-0">
                                            {/* Favicon */}
                                            <div className="size-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-100 dark:border-indigo-900/80 flex items-center justify-center shrink-0 p-1.5">
                                                <img
                                                    src={`https://www.google.com/s2/favicons?domain=${audit.domain}&sz=64`}
                                                    alt={audit.domain}
                                                    className="size-full object-contain rounded-lg"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display = 'none';
                                                        e.currentTarget.nextElementSibling.style.display = 'block';
                                                    }}
                                                />
                                                <Globe className="size-5 text-indigo-600 dark:text-indigo-400 hidden" />
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="text-base font-bold text-slate-900 dark:text-white truncate tracking-tight">
                                                    {audit.title || audit.domain}
                                                </h3>
                                                <a
                                                    href={audit.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs font-mono text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 truncate mt-0.5"
                                                >
                                                    <span className="truncate">{audit.domain}</span>
                                                    <ExternalLink className="size-3 shrink-0" />
                                                </a>
                                            </div>
                                        </div>

                                        <button
                                            onClick={(e) => handleDeleteSingle(audit.id, e)}
                                            type="button"
                                            title="Delete audit entry"
                                            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition shrink-0"
                                        >
                                            <Trash2 className="size-4" />
                                        </button>
                                    </div>

                                    {/* Date & Health Score Header */}
                                    <div className="flex items-center justify-between bg-slate-50/80 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-700/60">
                                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                                            <Clock className="size-3.5 text-slate-400" />
                                            <span>{audit.formattedDate}</span>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getBadgeStyle(audit.statusBadge)}`}>
                                                {audit.statusBadge}
                                            </span>
                                            <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-mono font-bold">
                                                <span className="text-slate-400 text-[10px]">HEALTH</span>
                                                <span className={`font-black ${getScoreColor(audit.healthScore)}`}>
                                                    {audit.healthScore}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* 4 Core Metrics Grid */}
                                    <div className="grid grid-cols-2 gap-2.5">
                                        <div className="p-2.5 rounded-xl bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">HTTP Status</span>
                                            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                                                {audit.httpStatus} OK
                                            </span>
                                        </div>

                                        <div className="p-2.5 rounded-xl bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">Response Time</span>
                                            <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
                                                <Zap className="size-3 text-indigo-500" />
                                                {audit.responseTime} ms
                                            </span>
                                        </div>

                                        <div className="p-2.5 rounded-xl bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">SEO Score</span>
                                            <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400">
                                                {audit.seoScore} / 100
                                            </span>
                                        </div>

                                        <div className="p-2.5 rounded-xl bg-slate-50/60 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-800">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-0.5">Accessibility</span>
                                            <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400">
                                                {audit.accessibilityScore} / 100
                                            </span>
                                        </div>
                                    </div>

                                </div>

                                {/* Card Footer Actions */}
                                <div className="pt-4 mt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-3">
                                    <button
                                        onClick={() => setSelectedAuditForModal(audit)}
                                        type="button"
                                        className="flex-1 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/80 dark:hover:bg-indigo-900/80 text-indigo-700 dark:text-indigo-300 font-semibold text-xs border border-indigo-200/80 dark:border-indigo-800/80 transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                                    >
                                        <FileText className="size-3.5" />
                                        <span>View Report</span>
                                    </button>

                                    <button
                                        onClick={(e) => handleReAnalyze(audit.url, e)}
                                        type="button"
                                        className="py-2 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs border border-slate-200 dark:border-slate-700 transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                                    >
                                        <RotateCcw className="size-3.5 text-indigo-600 dark:text-indigo-400" />
                                        <span>Re-analyze</span>
                                    </button>
                                </div>

                            </div>
                        ))}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="p-12 sm:p-16 rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 backdrop-blur-xl text-center space-y-4 max-w-lg mx-auto shadow-xl">
                        <div className="size-16 rounded-3xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto">
                            <History className="size-8" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {searchQuery || statusFilter !== "All" ? "No matching audits found" : "No recent audits yet"}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                            {searchQuery || statusFilter !== "All"
                                ? "Try adjusting your search terms or filters to find previously audited websites."
                                : "Analyze your first website to start building your audit history and track performance metrics over time."}
                        </p>
                        <div className="pt-2">
                            <Link
                                to="/"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-lg shadow-indigo-600/20 transition active:scale-95"
                            >
                                <Plus className="size-4" />
                                <span>Analyze your first website</span>
                            </Link>
                        </div>
                    </div>
                )}

            </div>

            {/* FULL REPORT MODAL OVERLAY */}
            {selectedAuditForModal && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-8 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 w-full max-w-6xl rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col relative">
                        
                        {/* Modal Top Sticky Header */}
                        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white/90 dark:bg-slate-900/90 backdrop-blur-md sticky top-0 z-30 shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900">
                                    <FileText className="size-5" />
                                </div>
                                <div>
                                    <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
                                        Audit Report: {selectedAuditForModal.domain}
                                    </h2>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">
                                        Scanned on {selectedAuditForModal.formattedDate}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => setSelectedAuditForModal(null)}
                                type="button"
                                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        {/* Modal Body: Render ReportSection component */}
                        <div className="p-4 sm:p-6 overflow-y-auto flex-1">
                            <ReportSection
                                targetUrl={selectedAuditForModal.url}
                                auditData={selectedAuditForModal.data}
                                onReset={() => setSelectedAuditForModal(null)}
                                onReAudit={(url) => {
                                    setSelectedAuditForModal(null);
                                    navigate(`/?url=${encodeURIComponent(url)}`);
                                }}
                            />
                        </div>

                    </div>
                </div>
            )}

            {/* CONFIRMATION MODAL FOR CLEAR ALL */}
            {showClearConfirmModal && (
                <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-slate-900 max-w-sm w-full rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-2xl text-center space-y-4">
                        <div className="size-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900 flex items-center justify-center mx-auto">
                            <AlertCircle className="size-6" />
                        </div>
                        <div className="space-y-1">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Clear Audit History?</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                                Are you sure you want to delete all saved website audits? This action cannot be undone.
                            </p>
                        </div>
                        <div className="flex items-center gap-3 pt-2">
                            <button
                                onClick={() => setShowClearConfirmModal(false)}
                                type="button"
                                className="flex-1 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleClearAll}
                                type="button"
                                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold shadow-lg shadow-rose-600/20 transition"
                            >
                                Clear All
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </main>
    );
}
