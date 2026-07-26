import { AlertCircle, Globe, WifiOff, FileCode, Clock, ShieldAlert, Lock, Repeat, Ban, X } from "lucide-react";

export default function ErrorUI({ targetUrl, errorData, onReset }) {
    const error = errorData || {};
    const errorCode = error.error || "UNKNOWN_ERROR";
    const errorMessage = error.message || "An unexpected error occurred while processing the request.";

    const errorMeta = {
        INVALID_URL: {
            title: "Invalid URL Format",
            badge: "Format Error",
            icon: Globe,
            suggestion: "Please check the web address and try again (e.g., google.com, chatgpt, or https://example.com)."
        },
        MISSING_URL: {
            title: "Missing Target URL",
            badge: "Input Required",
            icon: AlertCircle,
            suggestion: "Please enter a web address in the input field before initiating an audit."
        },
        TIMEOUT: {
            title: "Connection Timed Out",
            badge: "Timeout Error",
            icon: Clock,
            suggestion: "The server took longer than 10 seconds to respond. Check if the domain is reachable."
        },
        DNS_ERROR: {
            title: "DNS Resolution Failed",
            badge: "Host Not Found",
            icon: WifiOff,
            suggestion: "We could not find the IP address for this domain. Check the domain spelling."
        },
        NETWORK_ERROR: {
            title: "Network Connection Failed",
            badge: "Unreachable Domain",
            icon: WifiOff,
            suggestion: "Unable to establish a connection to the server. Check if the host is online."
        },
        SSL_ERROR: {
            title: "SSL / TLS Handshake Error",
            badge: "Security Error",
            icon: Lock,
            suggestion: "The target website has an invalid or untrusted SSL certificate."
        },
        TOO_MANY_REDIRECTS: {
            title: "Redirect Loop Detected",
            badge: "Redirect Loop",
            icon: Repeat,
            suggestion: "The URL redirected too many times. Please provide the direct final URL."
        },
        NON_HTML_RESPONSE: {
            title: "Non-HTML Resource",
            badge: "Content Error",
            icon: FileCode,
            suggestion: "This tool analyzes HTML webpages. PDF, images, or raw API endpoints cannot be audited."
        },
        BLOCKED_URL: {
            title: "Blocked or Restricted URL",
            badge: "Access Restricted",
            icon: Ban,
            suggestion: "Localhost, internal IP addresses, and private protocols (file://, ftp://) are restricted."
        }
    };

    const currentMeta = errorMeta[errorCode] || {
        title: "Audit Error Encountered",
        badge: "Audit Error",
        icon: AlertCircle,
        suggestion: "Please verify the URL and try again."
    };

    const ErrorIcon = currentMeta.icon;

    return (
        <div className="w-full max-w-2xl mx-auto my-10 p-8 md:p-10 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-rose-100 dark:border-rose-900/50 shadow-2xl shadow-rose-500/10 dark:shadow-rose-950/30 animate-fade-in relative overflow-hidden transition-colors duration-300">
            {/* Top Warning Accent Line */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-500 via-amber-500 to-rose-600"></div>

            {/* Top Right Dismiss Button */}
            {onReset && (
                <button
                    onClick={onReset}
                    type="button"
                    className="absolute top-4 right-4 p-2 rounded-full text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                    title="Back to search"
                >
                    <X className="size-5" />
                </button>
            )}

            <div className="flex flex-col items-center text-center">
                {/* Warning Icon */}
                <div className="size-16 rounded-2xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200/80 dark:border-rose-900/80 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-5 shadow-sm shadow-rose-200/50 dark:shadow-none">
                    <ErrorIcon className="size-8" />
                </div>

                {/* Badge */}
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/80 text-xs font-bold uppercase tracking-wider mb-3">
                    <ShieldAlert className="size-3.5" />
                    {currentMeta.badge}
                </div>


                {targetUrl && (
                    <p className="text-xs font-mono bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-md mb-4 max-w-full truncate border border-slate-200 dark:border-slate-700">
                        {targetUrl}
                    </p>
                )}

                {/* Error Message */}
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                    {errorMessage}
                </p>
            </div>
        </div>
    );
}
