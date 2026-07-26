import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Globe, ArrowRight, History, Trash2, Loader2 } from "lucide-react";
import LoadingUI from "../components/audit/LoadingUI";
import ReportSection from "../components/audit/ReportSection";
import ErrorUI from "../components/audit/ErrorUI";
import { normalizeAndValidateUrl } from "../utils/urlUtils";

export default function HeroSection() {
    const [searchParams] = useSearchParams();
    const [urlInput, setUrlInput] = useState("");
    const [viewState, setViewState] = useState("idle"); // "idle" | "loading" | "report" | "error"
    const [errorData, setErrorData] = useState(null);
    const [activeTargetUrl, setActiveTargetUrl] = useState("https://example.com");
    const [auditData, setAuditData] = useState(null);
    const [apiResult, setApiResult] = useState(null);
    const [recentUrls, setRecentUrls] = useState([]);

    // Load recent URLs from localStorage on mount
    useEffect(() => {
        try {
            const stored = JSON.parse(localStorage.getItem("auditly_recent_urls") || "[]");
            if (Array.isArray(stored)) {
                setRecentUrls(stored);
            }
        } catch (e) {
            console.error("Failed to parse recent URLs from localStorage", e);
        }
    }, []);

    // Check for ?url= parameter in query string
    useEffect(() => {
        const queryUrl = searchParams.get("url");
        if (queryUrl && queryUrl.trim().length > 0) {
            setUrlInput(queryUrl);
            runAnalysis(queryUrl);
        }
        // eslint-disable-next-deps
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [searchParams]);

    // Save URL to recent history (both quick list and full audit history)
    const saveToRecentUrls = (data, target) => {
        const url = data?.url || target;
        if (!url) return;
        try {
            // 1. Quick URLs list
            const stored = JSON.parse(localStorage.getItem("auditly_recent_urls") || "[]");
            const filtered = stored.filter(item => item.toLowerCase() !== url.toLowerCase());
            const updated = [url, ...filtered].slice(0, 5);
            localStorage.setItem("auditly_recent_urls", JSON.stringify(updated));
            setRecentUrls(updated);

            // 2. Rich Audits list
            if (data && data.success) {
                const storedAudits = JSON.parse(localStorage.getItem("auditly_recent_audits") || "[]");
                const finalUrl = data.finalUrl || data.url || target;
                const cleanDomain = finalUrl.replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
                
                const rt = data.responseTime || 0;
                const isStatusOk = data.httpStatus >= 200 && data.httpStatus < 300;
                const hasTitle = Boolean(data.title && data.title.trim().length > 0);
                const hasMeta = Boolean(data.metaDescription && data.metaDescription.trim().length > 0);
                const h1 = data.h1Count || 0;
                const altMissing = data.imagesMissingAlt || 0;
                const words = data.wordCount || 0;

                let seo = (hasTitle ? 35 : 0) + (hasMeta ? 35 : 0) + (h1 === 1 ? 20 : h1 > 0 ? 10 : 0) + (words > 300 ? 10 : 5);
                let access = Math.max(0, 100 - (altMissing * 15));
                let perf = rt < 200 ? 100 : rt < 500 ? 90 : rt < 1000 ? 75 : rt < 2000 ? 55 : 30;
                let content = words > 1000 ? 100 : words > 500 ? 85 : words > 300 ? 70 : words > 100 ? 50 : 30;
                let tech = (isStatusOk ? 60 : 10) + (rt < 500 ? 40 : rt < 1000 ? 25 : 10);

                const health = Math.min(100, Math.max(0, Math.round(
                    seo * 0.30 + perf * 0.25 + access * 0.20 + content * 0.15 + tech * 0.10
                )));

                let statusBadge = "Excellent";
                if (health < 55) statusBadge = "Needs Improvement";
                else if (health < 75) statusBadge = "Good";

                const now = new Date();
                const newAudit = {
                    id: Date.now().toString(),
                    url: finalUrl,
                    domain: cleanDomain,
                    title: data.title || cleanDomain,
                    date: now.toISOString(),
                    formattedDate: now.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" }) + " at " + now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                    healthScore: health,
                    httpStatus: data.httpStatus || 200,
                    responseTime: rt,
                    seoScore: seo,
                    accessibilityScore: access,
                    statusBadge: statusBadge,
                    data: data
                };

                const filteredAudits = storedAudits.filter(a => a.url.toLowerCase() !== finalUrl.toLowerCase());
                const updatedAudits = [newAudit, ...filteredAudits];
                localStorage.setItem("auditly_recent_audits", JSON.stringify(updatedAudits));
            }
        } catch (e) {
            console.error("Failed to save recent URL / audit to localStorage", e);
        }
    };

    // Clear recent history
    const handleClearRecentUrls = () => {
        try {
            localStorage.removeItem("auditly_recent_urls");
            setRecentUrls([]);
        } catch (e) {
            console.error("Failed to clear recent URLs", e);
        }
    };

    const runAnalysis = async (inputUrl) => {
        const validation = normalizeAndValidateUrl(inputUrl);

        if (!validation.valid) {
            const displayTarget = (inputUrl || "").trim().toLowerCase();
            setActiveTargetUrl(displayTarget || "Invalid URL");
            setErrorData({
                error: validation.error,
                message: validation.message
            });
            setViewState("error");
            return;
        }

        const target = validation.normalizedUrl;
        setUrlInput(target);
        setActiveTargetUrl(target);
        setApiResult(null);
        setViewState("loading");
        setErrorData(null);

        try {
            const res = await fetch("/api/audit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url: target }),
            });
            const data = await res.json();

            if (data.success) {
                saveToRecentUrls(data, target);
                setApiResult({ success: true, data });
            } else {
                setApiResult({
                    success: false,
                    errorData: {
                        error: data.error || "INVALID_URL",
                        message: data.message || "Unable to complete the audit request."
                    }
                });
            }
        } catch {
            setApiResult({
                success: false,
                errorData: {
                    error: "NETWORK_ERROR",
                    message: "Unable to connect to the website or server endpoint."
                }
            });
        }
    };

    const handleLoadingComplete = () => {
        if (!apiResult) return;
        if (apiResult.success) {
            setAuditData(apiResult.data);
            setViewState("report");
        } else {
            setErrorData(apiResult.errorData);
            setViewState("error");
        }
    };

    const handleAnalyze = (e) => {
        if (e) e.preventDefault();
        runAnalysis(urlInput);
    };

    const handleRecentClick = (url) => {
        setUrlInput(url);
        runAnalysis(url);
    };

    const handleReset = () => {
        setViewState("idle");
        setAuditData(null);
        setErrorData(null);
        setApiResult(null);
    };

    return (
        <section className="min-h-[85vh] pt-28 md:pt-36 pb-16 flex flex-col items-center justify-center text-center bg-[url('/assets/hero-section-dot-image.png')] dark:bg-none dark:bg-[#0b1120] bg-cover bg-no-repeat relative px-4 transition-colors duration-300">
            {/* Ambient Lighting Accents */}
            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-indigo-500/10 via-pink-500/10 to-transparent dark:from-indigo-600/20 dark:via-purple-600/20 dark:to-transparent blur-3xl pointer-events-none rounded-full"></div>

            <div className={`w-full ${viewState === "report" ? "max-w-7xl" : "max-w-4xl"} mx-auto flex flex-col items-center relative z-10 transition-all duration-300`}>

                {/* MAIN TOOL: Input & Button */}
                {(viewState === "idle" || viewState === "loading") && (
                    <div className="w-full max-w-2xl mt-8 animate-fade-in flex flex-col items-center">
                        <form onSubmit={handleAnalyze} className="w-full relative group">
                            <div className="relative flex flex-col sm:flex-row items-center bg-white dark:bg-slate-900/90 backdrop-blur-xl border border-indigo-200/80 dark:border-slate-700/80 rounded-2xl md:rounded-3xl p-2 md:p-2.5 shadow-2xl shadow-indigo-500/10 dark:shadow-indigo-950/40 gap-2 transition-colors duration-300">
                                <div className="flex items-center gap-3 pl-4 pr-2 w-full py-2 sm:py-0">
                                    <Globe className="size-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                                    <input
                                        type="text"
                                        value={urlInput}
                                        onChange={(e) => setUrlInput(e.target.value)}
                                        placeholder="https://example.com"
                                        disabled={viewState === "loading"}
                                        className="w-full bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 font-mono text-sm md:text-base focus:outline-none disabled:opacity-60"
                                        autoFocus
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={viewState === "loading"}
                                    className="w-full sm:w-auto px-8 py-3.5 md:py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 dark:from-indigo-500 dark:to-purple-600 dark:hover:from-indigo-600 dark:hover:to-purple-700 disabled:from-slate-400 disabled:to-slate-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm md:text-base rounded-xl md:rounded-2xl transition duration-200 flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-indigo-600/30 dark:shadow-indigo-900/40 active:scale-98 cursor-pointer"
                                >
                                    {viewState === "loading" ? (
                                        <>
                                            <Loader2 className="size-4 animate-spin text-white" />
                                            <span>Analyzing...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Analyze Website</span>
                                            <ArrowRight className="size-4" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>

                        {/* RECENT ANALYSES SECTION */}
                        {recentUrls.length > 0 && viewState === "idle" && (
                            <div className="mt-8 w-full text-left animate-fade-in">
                                <div className="flex items-center justify-between mb-2.5 px-1">
                                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                                        <History className="size-3.5 text-indigo-600 dark:text-indigo-400" />
                                        Recent Analyses
                                    </span>
                                    <button
                                        type="button"
                                        onClick={handleClearRecentUrls}
                                        className="text-[11px] font-medium text-slate-400 hover:text-rose-500 dark:text-slate-500 dark:hover:text-rose-400 flex items-center gap-1 transition cursor-pointer"
                                        title="Clear Recent History"
                                    >
                                        <Trash2 className="size-3" />
                                        Clear History
                                    </button>
                                </div>
                                <div className="flex flex-wrap items-center justify-start gap-2">
                                    {recentUrls.map((url, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => handleRecentClick(url)}
                                            className="px-3.5 py-1.5 rounded-xl bg-white/80 dark:bg-slate-800/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/60 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-300 font-mono text-xs border border-slate-200/80 dark:border-slate-700/80 transition-all flex items-center gap-1.5 shadow-xs group active:scale-95 cursor-pointer"
                                        >
                                            <Globe className="size-3 text-slate-400 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors" />
                                            <span className="truncate max-w-[180px] sm:max-w-[220px]">{url}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* LOADING OVERLAY STATE */}
                {viewState === "loading" && (
                    <LoadingUI 
                        targetUrl={activeTargetUrl} 
                        apiResult={apiResult}
                        onComplete={handleLoadingComplete}
                    />
                )}

                {/* REPORT STATE UI */}
                {viewState === "report" && (
                    <ReportSection 
                        targetUrl={activeTargetUrl} 
                        auditData={auditData}
                        onReset={handleReset} 
                        onReAudit={(url) => runAnalysis(url)}
                    />
                )}

                {/* ERROR STATE UI */}
                {viewState === "error" && (
                    <ErrorUI 
                        errorData={errorData} 
                        targetUrl={activeTargetUrl} 
                        onRetry={() => runAnalysis(activeTargetUrl)} 
                        onReset={handleReset} 
                    />
                )}
            </div>
        </section>
    );
}
