import { useEffect, useState, useRef } from "react";
import { 
    CheckCircle2, 
    Check, 
    Loader2, 
    Sparkles, 
    Globe, 
    Server, 
    FileSearch, 
    Activity, 
    ShieldCheck, 
    FileText 
} from "lucide-react";

const STEPS = [
    { label: "Validating URL", threshold: 16, icon: Globe },
    { label: "Connecting to Website", threshold: 33, icon: Server },
    { label: "Fetching HTML", threshold: 50, icon: FileSearch },
    { label: "Parsing Metadata", threshold: 67, icon: FileText },
    { label: "Calculating Website Health", threshold: 84, icon: Activity },
    { label: "Generating Report", threshold: 98, icon: ShieldCheck }
];

export default function LoadingUI({ targetUrl, apiResult, onComplete }) {
    const [progress, setProgress] = useState(0);
    const [isComplete, setIsComplete] = useState(false);
    const [isFadingOut, setIsFadingOut] = useState(false);
    const startTimeRef = useRef(Date.now());
    const completeTimerRef = useRef(null);

    // Minimum display duration is 2.0 seconds (2000ms) for a polished experience
    const MIN_DURATION = 2000;

    useEffect(() => {
        startTimeRef.current = Date.now();

        const timer = setInterval(() => {
            const elapsed = Date.now() - startTimeRef.current;

            setProgress((prev) => {
                if (prev >= 100) return 100;

                // When backend API response has arrived AND minimum duration (2000ms) has elapsed
                if (apiResult !== null && elapsed >= MIN_DURATION) {
                    const next = prev + 12; // Fast finish fill to 100%
                    if (next >= 100) {
                        clearInterval(timer);
                        setIsComplete(true);
                        return 100;
                    }
                    return next;
                }

                // Normal progression curve towards ~95%
                if (prev < 95) {
                    const timeRatio = Math.min(elapsed / 2200, 0.95);
                    const targetVal = timeRatio * 100;
                    const diff = targetVal - prev;
                    const increment = Math.max(0.6, diff * 0.25);
                    return Math.min(95, prev + increment);
                }

                // Holding at 95% if API call takes longer than 2.2s
                return 95;
            });
        }, 30);

        return () => clearInterval(timer);
    }, [apiResult]);

    // Handle completion transition (400ms display of "✓ Analysis Complete")
    useEffect(() => {
        if (isComplete && !completeTimerRef.current) {
            completeTimerRef.current = setTimeout(() => {
                setIsFadingOut(true);
                setTimeout(() => {
                    if (onComplete) onComplete();
                }, 300); // fade out duration
            }, 400); // 400ms display of "✓ Analysis Complete"
        }
    }, [isComplete, onComplete]);

    // Determine current status text
    const getStatusText = () => {
        if (isComplete || progress >= 100) return "Analysis Complete";
        if (progress < 40) return "Analyzing Website...";
        if (progress < 80) return "Preparing Report...";
        return "Almost Done...";
    };

    // Determine current active step index
    const getCurrentStepIndex = () => {
        if (isComplete || progress >= 100) return STEPS.length - 1;
        for (let i = 0; i < STEPS.length; i++) {
            if (progress <= STEPS[i].threshold) return i;
        }
        return STEPS.length - 1;
    };

    const currentStepIndex = getCurrentStepIndex();

    return (
        <div 
            className={`fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 transition-opacity duration-300 ${
                isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100 animate-fade-in"
            }`}
        >
            {/* Glassmorphism Loading Card */}
            <div className="w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-700/80 backdrop-blur-2xl shadow-2xl shadow-indigo-950/60 text-center text-white relative overflow-hidden flex flex-col items-center">
                
                {/* Background Ambient Glow Effects */}
                <div className="absolute -top-20 -left-20 size-48 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -right-20 size-48 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

                {/* Animated Glowing Auditly Logo / Icon Container */}
                <div className="relative size-20 sm:size-22 mb-5 flex items-center justify-center shrink-0">
                    {/* Glowing soft pulse aura */}
                    <div className="absolute inset-0 bg-indigo-500/30 rounded-full blur-xl animate-pulse" />
                    
                    {/* Rotating gradient ring */}
                    <div 
                        className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 animate-spin" 
                        style={{ animationDuration: '3s' }}
                    />
                    
                    {/* Inner Logo Badge */}
                    <div className="size-[calc(100%-4px)] rounded-[14px] bg-slate-900 border border-slate-700/90 flex items-center justify-center relative z-10 shadow-inner">
                        {isComplete ? (
                            <CheckCircle2 className="size-9 text-emerald-400 animate-bounce" />
                        ) : (
                            <Sparkles className="size-8 text-indigo-400 animate-pulse" />
                        )}
                    </div>
                </div>

                {/* Target URL Badge */}
                <div className="mb-4 max-w-full px-3.5 py-1.5 rounded-full bg-slate-800/90 border border-slate-700/80 text-xs font-mono text-indigo-300 flex items-center gap-2 shadow-inner">
                    <Globe className="size-3.5 text-indigo-400 shrink-0" />
                    <span className="truncate max-w-[240px] sm:max-w-[300px]">
                        {targetUrl || "https://example.com"}
                    </span>
                </div>

                {/* Status Heading */}
                <div className="min-h-[36px] flex items-center justify-center mb-4">
                    {isComplete ? (
                        <h2 className="text-xl sm:text-2xl font-extrabold text-emerald-400 flex items-center gap-2 animate-bounce">
                            <Check className="size-6 text-emerald-400 stroke-[3]" />
                            <span>Analysis Complete</span>
                        </h2>
                    ) : (
                        <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                            <span>{getStatusText()}</span>
                        </h2>
                    )}
                </div>

                {/* Progress Bar & Percentage Header */}
                <div className="w-full space-y-2 mb-6">
                    <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-400 font-medium">Progress</span>
                        <span className={`font-bold ${isComplete ? "text-emerald-400" : "text-indigo-400"}`}>
                            {Math.min(100, Math.floor(progress))}%
                        </span>
                    </div>

                    {/* Modern Progress Bar */}
                    <div className="w-full bg-slate-800/90 rounded-full h-3 p-0.5 overflow-hidden border border-slate-700/80 shadow-inner">
                        <div
                            className={`h-full rounded-full transition-all duration-100 ease-out shadow-sm ${
                                isComplete 
                                    ? "bg-gradient-to-r from-emerald-500 to-teal-400 shadow-emerald-500/50" 
                                    : "bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 shadow-indigo-500/50"
                            }`}
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                {/* Loading Steps Checklist (6 Steps) */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 text-left pt-2 border-t border-slate-800/80">
                    {STEPS.map((step, idx) => {
                        const isPassed = isComplete || progress > step.threshold;
                        const isCurrent = !isPassed && idx === currentStepIndex;

                        return (
                            <div
                                key={idx}
                                className={`px-3 py-2 rounded-xl text-xs transition-all duration-200 flex items-center gap-2.5 ${
                                    isPassed
                                        ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-medium"
                                        : isCurrent
                                        ? "bg-indigo-500/20 border border-indigo-500/40 text-white font-bold shadow-md shadow-indigo-500/10 animate-pulse"
                                        : "bg-slate-800/30 border border-slate-800/50 text-slate-500"
                                }`}
                            >
                                <div className="shrink-0 flex items-center justify-center">
                                    {isPassed ? (
                                        <div className="size-4 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center">
                                            <Check className="size-2.5 text-emerald-400 stroke-[3]" />
                                        </div>
                                    ) : isCurrent ? (
                                        <Loader2 className="size-3.5 text-indigo-400 animate-spin" />
                                    ) : (
                                        <div className="size-2 rounded-full bg-slate-700" />
                                    )}
                                </div>

                                <span className="truncate tracking-tight">{step.label}</span>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
}
