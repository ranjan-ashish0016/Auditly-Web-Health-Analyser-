import { useState, useEffect, useRef } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { 
    Globe, 
    Zap, 
    Search,
    Type, 
    FileText, 
    Heading1, 
    Image, 
    BarChart3, 
    RefreshCw,
    RotateCcw,
    ShieldCheck,
    Clock,
    Activity,
    Sparkles,
    Download,
    Copy,
    FileJson,
    CheckCheck,
    FileDown,
    ChevronDown
} from "lucide-react";

export default function ReportSection({ targetUrl, auditData, onReset, onReAudit }) {
    const [scanTime, setScanTime] = useState("");
    const [copied, setCopied] = useState(false);
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
    const [isExportOpen, setIsExportOpen] = useState(false);
    const exportDropdownRef = useRef(null);

    useEffect(() => {
        const now = new Date();
        setScanTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + " • " + now.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }));
    }, [auditData]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (exportDropdownRef.current && !exportDropdownRef.current.contains(event.target)) {
                setIsExportOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const displayUrl = auditData?.finalUrl || auditData?.url || targetUrl || "https://example.com";

    const data = auditData || {
        httpStatus: 200,
        responseTime: 0,
        title: null,
        metaDescription: null,
        h1Count: 0,
        imagesMissingAlt: 0,
        wordCount: 0
    };

    // Calculate sub-scores and metrics strictly derived from auditData
    const isStatusOk = data.httpStatus === 200;
    const rt = data.responseTime || 0;
    const hasTitle = Boolean(data.title && data.title.trim());
    const hasMeta = Boolean(data.metaDescription && data.metaDescription.trim());
    const h1 = data.h1Count || 0;
    const altMissing = data.imagesMissingAlt || 0;
    const words = data.wordCount || 0;

    // 1. Performance Score (0-100)
    let perfScore = 100;
    if (!isStatusOk) perfScore -= 40;
    if (rt <= 200) perfScore = Math.min(perfScore, 100);
    else if (rt <= 500) perfScore = Math.min(perfScore, 90);
    else if (rt <= 800) perfScore = Math.min(perfScore, 80);
    else if (rt <= 1200) perfScore = Math.min(perfScore, 65);
    else if (rt <= 1500) perfScore = Math.min(perfScore, 50);
    else perfScore = Math.min(perfScore, 30);

    // 2. SEO Score (0-100)
    let seoScore = 0;
    if (hasTitle) seoScore += 35;
    if (hasMeta) seoScore += 35;
    if (h1 === 1) seoScore += 20;
    else if (h1 > 1) seoScore += 10;
    if (altMissing === 0) seoScore += 10;

    // 3. Accessibility Score (0-100)
    let accessScore = 0;
    if (altMissing === 0) accessScore += 50;
    else accessScore += Math.max(0, 50 - altMissing * 10);
    if (h1 === 1) accessScore += 30;
    else accessScore += 15;
    if (hasTitle) accessScore += 20;

    // 4. Content Quality Score (0-100)
    let contentScore = 30;
    if (words > 1000) contentScore = 100;
    else if (words > 700) contentScore = 85;
    else if (words > 300) contentScore = 70;
    else if (words > 100) contentScore = 50;

    // 5. Technical Score (0-100)
    let techScore = (isStatusOk ? 60 : 10) + (rt < 500 ? 40 : rt < 1000 ? 25 : 10);

    // Overall Health Score (0-100)
    const healthScore = Math.min(100, Math.max(0, Math.round(
        seoScore * 0.30 + perfScore * 0.25 + accessScore * 0.20 + contentScore * 0.15 + techScore * 0.10
    )));

    // Health Badge
    let healthBadge = { text: "Excellent", bg: "bg-emerald-50 border-emerald-200 text-emerald-700", dot: "bg-emerald-500" };
    if (healthScore < 55) {
        healthBadge = { text: "Poor", bg: "bg-rose-50 border-rose-200 text-rose-700", dot: "bg-rose-500" };
    } else if (healthScore < 75) {
        healthBadge = { text: "Average", bg: "bg-amber-50 border-amber-200 text-amber-700", dot: "bg-amber-500" };
    } else if (healthScore < 90) {
        healthBadge = { text: "Good", bg: "bg-indigo-50 border-indigo-200 text-indigo-700", dot: "bg-indigo-500" };
    }

    // Evaluate 7 core metrics for Passed / Warning / Critical count
    const statusEvaluations = [
        // 1. HTTP Status
        {
            key: "httpStatus",
            name: "HTTP Status",
            value: data.httpStatus,
            type: isStatusOk ? "passed" : "critical",
            badge: isStatusOk ? "200 Healthy" : `Status ${data.httpStatus}`,
            recommendation: isStatusOk ? "Website responded successfully." : "Server returned a non-200 status code.",
            icon: Globe
        },
        // 2. Response Time
        {
            key: "responseTime",
            name: "Response Time",
            value: `${rt} ms`,
            type: rt < 200 ? "passed" : rt <= 800 ? "passed" : rt <= 1500 ? "warning" : "critical",
            badge: rt < 200 ? "Excellent (<200ms)" : rt <= 800 ? "Good (200-800ms)" : rt <= 1500 ? "Average (800-1500ms)" : "Slow (>1500ms)",
            recommendation: rt <= 200 ? "Fast server response." : rt <= 800 ? "Acceptable response time." : rt <= 1500 ? "Consider optimizing server load time." : "Optimize server response time.",
            icon: Zap
        },
        // 3. Page Title
        {
            key: "title",
            name: "Page Title",
            value: hasTitle ? data.title : "Missing",
            isText: true,
            type: hasTitle ? "passed" : "critical",
            badge: hasTitle ? "Present" : "Missing",
            recommendation: hasTitle ? "Title tag detected successfully." : "Add a descriptive page title.",
            icon: Type
        },
        // 4. Meta Description
        {
            key: "metaDescription",
            name: "Meta Description",
            value: hasMeta ? data.metaDescription : "Missing",
            isText: true,
            type: hasMeta ? "passed" : "critical",
            badge: hasMeta ? "Present" : "Missing",
            recommendation: hasMeta ? "Meta description detected." : "Add a meta description to improve SEO.",
            icon: FileText
        },
        // 5. H1 Count
        {
            key: "h1Count",
            name: "H1 Count",
            value: `${h1} ${h1 === 1 ? 'Tag' : 'Tags'}`,
            type: h1 === 1 ? "passed" : h1 === 0 ? "critical" : "warning",
            badge: h1 === 1 ? "Perfect" : h1 === 0 ? "Missing" : "Multiple H1 Tags",
            recommendation: h1 === 1 ? "Exactly one H1 detected." : h1 === 0 ? "Add one H1 heading." : "Consider using a single H1 for better document structure.",
            icon: Heading1
        },
        // 6. Images Missing ALT
        {
            key: "imagesMissingAlt",
            name: "Images Missing ALT",
            value: `${altMissing} ${altMissing === 1 ? 'Image' : 'Images'}`,
            type: altMissing === 0 ? "passed" : "warning",
            badge: altMissing === 0 ? "Great" : "Needs Attention",
            recommendation: altMissing === 0 ? "All images contain ALT attributes." : "Add ALT attributes to improve accessibility and SEO.",
            icon: Image
        },
        // 7. Word Count
        {
            key: "wordCount",
            name: "Word Count",
            value: `${words.toLocaleString()} Words`,
            type: words > 700 ? "passed" : words > 300 ? "warning" : "critical",
            badge: words > 700 ? "Good" : words > 300 ? "Moderate" : "Very Low",
            recommendation: words > 700 ? "Content length is sufficient." : words > 300 ? "Content length is fair." : "Expand body content to improve search ranking.",
            icon: BarChart3
        }
    ];

    // Priority recommendations derived from checks
    const highPriorityRecs = statusEvaluations.filter(e => e.type === "critical");
    const medPriorityRecs = statusEvaluations.filter(e => e.type === "warning");
    const lowPriorityRecs = [
        ...(statusEvaluations.filter(e => e.type === "passed").slice(0, 2).map(e => ({
            name: e.name,
            recommendation: `${e.recommendation} Maintain current configuration for optimal performance.`
        }))),
        { name: "Security & Viewport", recommendation: "Ensure standard viewport tags and HTTPS encryption are continuously monitored." }
    ];

    // ====================================================
    // EXPORT FUNCTIONS: PDF, COPY, JSON
    // ====================================================

    // 1. Download PDF
    const handleDownloadPdf = () => {
        setIsGeneratingPdf(true);
        try {
            const doc = new jsPDF({
                orientation: "portrait",
                unit: "mm",
                format: "a4"
            });

            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();

            // Primary Top Header Bar (Auditly Brand Dark Indigo)
            doc.setFillColor(49, 46, 129); // #312e81
            doc.rect(0, 0, pageWidth, 28, "F");

            // Accent Line
            doc.setFillColor(99, 102, 241); // #6366f1
            doc.rect(0, 27, pageWidth, 1.5, "F");

            // Auditly Logo & Brand Text
            doc.setTextColor(255, 255, 255);
            doc.setFont("helvetica", "bold");
            doc.setFontSize(20);
            doc.text("Auditly", 14, 17);

            doc.setFontSize(9);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(224, 231, 255);
            doc.text("WEBSITE AUDIT REPORT", pageWidth - 14, 17, { align: "right" });

            let currentY = 36;

            // Overview Header Card
            doc.setFillColor(248, 250, 252); // #f8fafc
            doc.setDrawColor(226, 232, 240); // #e2e8f0
            doc.roundedRect(14, currentY, pageWidth - 28, 34, 3, 3, "FD");

            // Target URL & Details
            doc.setTextColor(15, 23, 42); // #0f172a
            doc.setFont("helvetica", "bold");
            doc.setFontSize(9.5);
            doc.text("Website URL:", 18, currentY + 8);

            doc.setFont("helvetica", "bold");
            doc.setTextColor(79, 70, 229); // Indigo
            const truncatedUrl = displayUrl.length > 52 ? displayUrl.substring(0, 49) + "..." : displayUrl;
            doc.text(truncatedUrl, 44, currentY + 8);

            doc.setFont("helvetica", "normal");
            doc.setFontSize(8.5);
            doc.setTextColor(71, 85, 105);
            doc.text(`Scan Date & Time: ${scanTime || "Just now"}`, 18, currentY + 16);
            doc.text(`HTTP Status Code: ${data.httpStatus} OK   •   Response Time: ${rt} ms`, 18, currentY + 23);
            doc.text(`Approximate Word Count: ${words.toLocaleString()} Words`, 18, currentY + 29);

            // Health Score Badge Box on Right
            const scoreBoxX = pageWidth - 58;
            doc.setFillColor(238, 242, 255); // #eef2ff
            doc.setDrawColor(199, 210, 254); // #c7d2fe
            doc.roundedRect(scoreBoxX, currentY + 4, 40, 26, 2, 2, "FD");

            doc.setFont("helvetica", "bold");
            doc.setFontSize(16);
            doc.setTextColor(79, 70, 229);
            doc.text(`${healthScore} / 100`, scoreBoxX + 20, currentY + 15, { align: "center" });

            doc.setFontSize(8);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(
                healthBadge.text === "Excellent" ? 16 :
                healthBadge.text === "Good" ? 79 :
                healthBadge.text === "Average" ? 217 : 220,
                healthBadge.text === "Excellent" ? 185 :
                healthBadge.text === "Good" ? 70 :
                healthBadge.text === "Average" ? 119 : 38,
                healthBadge.text === "Excellent" ? 129 :
                healthBadge.text === "Good" ? 229 :
                healthBadge.text === "Average" ? 6 : 38
            );
            doc.text(`${healthBadge.text} Health`, scoreBoxX + 20, currentY + 22, { align: "center" });

            currentY += 42;

            // Section 1: Executive Scores Table
            doc.setFont("helvetica", "bold");
            doc.setFontSize(11);
            doc.setTextColor(15, 23, 42);
            doc.text("1. Executive Scores & Health Summary", 14, currentY);
            currentY += 4;

            autoTable(doc, {
                startY: currentY,
                head: [["Category", "Score Progress", "Status Rating", "Key Observation"]],
                body: [
                    ["Website Health Progress", `${healthScore}%`, healthBadge.text, "Composite overall health score"],
                    ["SEO Score", `${seoScore}%`, seoScore >= 80 ? "Optimized" : seoScore >= 50 ? "Needs Work" : "Critical", hasTitle && hasMeta ? "Title & Meta tags present" : "Missing title/meta tags"],
                    ["Accessibility Score", `${accessScore}%`, accessScore >= 80 ? "Passed" : "Action Needed", altMissing === 0 ? "0 images missing ALT" : `${altMissing} images missing ALT tags`],
                    ["Performance Score", `${perfScore}%`, perfScore >= 80 ? "Fast" : perfScore >= 65 ? "Average" : "Slow", `Server latency: ${rt} ms`],
                    ["Content Quality Score", `${contentScore}%`, contentScore >= 85 ? "Good" : contentScore >= 70 ? "Moderate" : "Low Content", `${words.toLocaleString()} words analyzed`]
                ],
                theme: "striped",
                headStyles: {
                    fillColor: [49, 46, 129],
                    textColor: [255, 255, 255],
                    fontSize: 8.5,
                    fontStyle: "bold"
                },
                bodyStyles: {
                    fontSize: 8,
                    textColor: [30, 41, 59]
                },
                alternateRowStyles: {
                    fillColor: [248, 250, 252]
                },
                margin: { left: 14, right: 14 }
            });

            currentY = doc.lastAutoTable.finalY + 10;

            // Section 2: Core Audit Metrics
            doc.setFont("helvetica", "bold");
            doc.setFontSize(11);
            doc.setTextColor(15, 23, 42);
            doc.text("2. Core Audit Metrics Breakdown", 14, currentY);
            currentY += 4;

            const metricsRows = statusEvaluations.map(e => [
                e.name,
                String(e.value),
                e.type === "passed" ? "Passed" : e.type === "warning" ? "Warning" : "Critical",
                e.recommendation
            ]);

            autoTable(doc, {
                startY: currentY,
                head: [["Audit Metric", "Detected Value", "Status Badge", "Recommendation / Insight"]],
                body: metricsRows,
                theme: "grid",
                headStyles: {
                    fillColor: [30, 41, 59],
                    textColor: [255, 255, 255],
                    fontSize: 8.5,
                    fontStyle: "bold"
                },
                bodyStyles: {
                    fontSize: 8,
                    textColor: [30, 41, 59]
                },
                columnStyles: {
                    0: { cellWidth: 38, fontStyle: "bold" },
                    1: { cellWidth: 42 },
                    2: { cellWidth: 24, fontStyle: "bold" },
                    3: { cellWidth: "auto" }
                },
                didParseCell: function (dataCell) {
                    if (dataCell.section === "body" && dataCell.column.index === 2) {
                        const val = dataCell.cell.raw;
                        if (val === "Passed") {
                            dataCell.cell.styles.textColor = [16, 185, 129];
                        } else if (val === "Warning") {
                            dataCell.cell.styles.textColor = [217, 119, 6];
                        } else if (val === "Critical") {
                            dataCell.cell.styles.textColor = [220, 38, 38];
                        }
                    }
                },
                margin: { left: 14, right: 14 }
            });

            currentY = doc.lastAutoTable.finalY + 10;

            // Page overflow check for Recommendations
            if (currentY > pageHeight - 60) {
                doc.addPage();
                currentY = 20;
            }

            // Section 3: Recommendations
            doc.setFont("helvetica", "bold");
            doc.setFontSize(11);
            doc.setTextColor(15, 23, 42);
            doc.text("3. Prioritized Recommendations", 14, currentY);
            currentY += 6;

            // High Priority
            doc.setFontSize(9);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(220, 38, 38); // Rose
            doc.text("• High Priority Issues:", 14, currentY);
            currentY += 4.5;

            doc.setFont("helvetica", "normal");
            doc.setTextColor(51, 65, 85);
            if (highPriorityRecs.length === 0) {
                doc.text("   [✓] None - All critical checks passed successfully.", 14, currentY);
                currentY += 5;
            } else {
                highPriorityRecs.forEach(item => {
                    if (currentY > pageHeight - 30) { doc.addPage(); currentY = 20; }
                    const lines = doc.splitTextToSize(`   - ${item.name}: ${item.recommendation}`, pageWidth - 28);
                    doc.text(lines, 14, currentY);
                    currentY += lines.length * 4 + 1.5;
                });
            }

            currentY += 2;

            // Medium Priority
            if (currentY > pageHeight - 35) { doc.addPage(); currentY = 20; }
            doc.setFont("helvetica", "bold");
            doc.setTextColor(217, 119, 6); // Amber
            doc.text("• Medium Priority Issues:", 14, currentY);
            currentY += 4.5;

            doc.setFont("helvetica", "normal");
            doc.setTextColor(51, 65, 85);
            if (medPriorityRecs.length === 0) {
                doc.text("   [✓] None - No medium priority issues detected.", 14, currentY);
                currentY += 5;
            } else {
                medPriorityRecs.forEach(item => {
                    if (currentY > pageHeight - 30) { doc.addPage(); currentY = 20; }
                    const lines = doc.splitTextToSize(`   - ${item.name}: ${item.recommendation}`, pageWidth - 28);
                    doc.text(lines, 14, currentY);
                    currentY += lines.length * 4 + 1.5;
                });
            }

            currentY += 2;

            // Low Priority
            if (currentY > pageHeight - 35) { doc.addPage(); currentY = 20; }
            doc.setFont("helvetica", "bold");
            doc.setTextColor(79, 70, 229); // Indigo
            doc.text("• Low Priority Improvements:", 14, currentY);
            currentY += 4.5;

            doc.setFont("helvetica", "normal");
            doc.setTextColor(51, 65, 85);
            lowPriorityRecs.forEach(item => {
                if (currentY > pageHeight - 30) { doc.addPage(); currentY = 20; }
                const lines = doc.splitTextToSize(`   - ${item.name}: ${item.recommendation}`, pageWidth - 28);
                doc.text(lines, 14, currentY);
                currentY += lines.length * 4 + 1.5;
            });

            // Footer on all pages
            const totalPages = doc.internal.getNumberOfPages();
            for (let i = 1; i <= totalPages; i++) {
                doc.setPage(i);
                
                // Footer divider line
                doc.setDrawColor(226, 232, 240);
                doc.line(14, pageHeight - 18, pageWidth - 14, pageHeight - 18);

                doc.setFont("helvetica", "normal");
                doc.setFontSize(8);
                doc.setTextColor(100, 116, 139);
                
                // Required Footer Text:
                // Generated by Auditly
                // Built for Digital Heroes Training Task
                doc.text("----------------------------------------------------", pageWidth / 2, pageHeight - 14, { align: "center" });
                doc.text("Generated by Auditly", pageWidth / 2, pageHeight - 10, { align: "center" });
                doc.text("Built for Digital Heroes Training Task", pageWidth / 2, pageHeight - 6, { align: "center" });
                doc.text(`Page ${i} of ${totalPages}`, pageWidth - 14, pageHeight - 6, { align: "right" });
            }

            // Clean domain name for output file
            const cleanDomain = displayUrl.replace(/^https?:\/\//, "").replace(/[^a-zA-Z0-9.-]/g, "_");
            doc.save(`auditly-report-${cleanDomain}.pdf`);
        } catch (err) {
            console.error("PDF generation failed:", err);
        } finally {
            setIsGeneratingPdf(false);
        }
    };

    // 2. Copy Report Text
    const handleCopyReport = async () => {
        const reportText = `=========================================================
AUDITLY WEBSITE AUDIT REPORT
=========================================================
Website URL         : ${displayUrl}
Scan Date & Time    : ${scanTime || "Just now"}
Overall Health Score: ${healthScore} / 100 (${healthBadge.text})

---------------------------------------------------------
EXECUTIVE SCORES
---------------------------------------------------------
• Website Health Progress : ${healthScore}%
• SEO Score               : ${seoScore}%
• Accessibility Score     : ${accessScore}%
• Performance Score       : ${perfScore}%
• Content Quality Score   : ${contentScore}%
• Technical Score         : ${techScore}%

---------------------------------------------------------
CORE AUDIT METRICS
---------------------------------------------------------
• HTTP Status       : ${data.httpStatus} ${isStatusOk ? 'OK' : 'Error'}
• Response Time     : ${rt} ms
• Page Title        : ${hasTitle ? data.title : 'Missing Title Tag'}
• Meta Description  : ${hasMeta ? data.metaDescription : 'Missing Meta Description'}
• H1 Tag Count      : ${h1} ${h1 === 1 ? 'Tag' : 'Tags'}
• Images Missing ALT: ${altMissing} ${altMissing === 1 ? 'Image' : 'Images'}
• Word Count        : ${words.toLocaleString()} Words

---------------------------------------------------------
RECOMMENDATIONS
---------------------------------------------------------
High Priority Issues:
${highPriorityRecs.length > 0 ? highPriorityRecs.map(i => `• ${i.name}: ${i.recommendation}`).join('\n') : '• None - All critical checks passed.'}

Medium Priority Issues:
${medPriorityRecs.length > 0 ? medPriorityRecs.map(i => `• ${i.name}: ${i.recommendation}`).join('\n') : '• None - No medium priority issues.'}

Low Priority Improvements:
${lowPriorityRecs.map(i => `• ${i.name}: ${i.recommendation}`).join('\n')}

----------------------------------------------------
Generated by Auditly
Built for Digital Heroes Training Task
----------------------------------------------------`;

        try {
            await navigator.clipboard.writeText(reportText);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
        } catch (err) {
            console.error("Failed to copy report:", err);
        }
    };

    // 3. Download JSON
    const handleDownloadJson = () => {
        const jsonReport = {
            app: "Auditly",
            websiteUrl: displayUrl,
            scanDateTime: scanTime || new Date().toISOString(),
            healthSummary: {
                overallWebsiteHealthScore: healthScore,
                healthStatus: healthBadge.text,
                progressPercentage: healthScore
            },
            scores: {
                seoScore,
                accessibilityScore: accessScore,
                performanceScore: perfScore,
                contentQualityScore: contentScore,
                technicalScore: techScore
            },
            auditMetrics: {
                httpStatus: data.httpStatus,
                responseTimeMs: rt,
                pageTitle: data.title || null,
                metaDescription: data.metaDescription || null,
                h1Count: h1,
                imagesMissingAlt: altMissing,
                approximateWordCount: words
            },
            recommendations: {
                highPriority: highPriorityRecs.map(i => ({ name: i.name, recommendation: i.recommendation })),
                mediumPriority: medPriorityRecs.map(i => ({ name: i.name, recommendation: i.recommendation })),
                lowPriority: lowPriorityRecs.map(i => ({ name: i.name, recommendation: i.recommendation }))
            },
            footer: {
                line1: "----------------------------------------------------",
                line2: "Generated by Auditly",
                line3: "Built for Digital Heroes Training Task",
                line4: "----------------------------------------------------"
            }
        };

        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(jsonReport, null, 2));
        const downloadAnchor = document.createElement("a");
        const cleanDomain = displayUrl.replace(/^https?:\/\//, "").replace(/[^a-zA-Z0-9.-]/g, "_");
        downloadAnchor.setAttribute("href", dataStr);
        downloadAnchor.setAttribute("download", `auditly-report-${cleanDomain}.json`);
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    };

    return (
        <div className="w-full max-w-7xl mx-auto my-4 px-2 sm:px-4 text-left space-y-6 text-slate-900 dark:text-slate-100 animate-fade-in font-sans transition-colors duration-300">
            
            {/* ====================================================
                TOP SUMMARY SECTION WITH COMPACT EXPORT DROPDOWN
               ==================================================== */}
            <div className="p-6 md:p-8 rounded-3xl bg-white/90 dark:bg-slate-900/90 border border-indigo-100 dark:border-slate-800 backdrop-blur-xl shadow-2xl shadow-indigo-500/10 dark:shadow-indigo-950/30 relative overflow-hidden transition-colors duration-300">
                {/* Background Ambient Glow */}
                <div className="absolute -top-24 -right-24 size-96 bg-indigo-500/5 dark:bg-indigo-500/10 blur-3xl pointer-events-none rounded-full" />
                <div className="absolute -bottom-24 -left-24 size-96 bg-purple-500/5 dark:bg-purple-500/10 blur-3xl pointer-events-none rounded-full" />

                <div className="relative z-10 space-y-6">
                    {/* Top Dashboard Header Bar: Status Badges Left, Export Button Right */}
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100/80 dark:border-slate-800">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold tracking-wide flex items-center gap-1.5">
                                <Sparkles className="size-3.5 text-indigo-600 dark:text-indigo-400" />
                                Audit Complete
                            </span>
                            <span className={`px-3 py-1 rounded-full border text-xs font-semibold flex items-center gap-1.5 ${healthBadge.bg}`}>
                                <span className={`size-1.5 rounded-full ${healthBadge.dot}`} />
                                {healthBadge.text} Health
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono hidden sm:inline-block">
                                Status: <strong className="text-emerald-600 dark:text-emerald-400">{data.httpStatus} OK</strong>
                            </span>
                        </div>

                        {/* Top-Right Compact Export Dropdown Button */}
                        <div className="relative" ref={exportDropdownRef}>
                            <button
                                onClick={() => setIsExportOpen(!isExportOpen)}
                                type="button"
                                className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-semibold text-xs border border-slate-200/90 dark:border-slate-700 shadow-md shadow-slate-900/5 transition-all duration-200 active:scale-95 flex items-center gap-2 cursor-pointer group"
                                aria-expanded={isExportOpen}
                                aria-haspopup="true"
                            >
                                <Download className="size-3.5 text-indigo-600 dark:text-indigo-400 group-hover:translate-y-0.5 transition-transform" />
                                <span className="font-semibold text-slate-900 dark:text-white">Export</span>
                                <ChevronDown className={`size-3.5 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${isExportOpen ? 'rotate-180 text-slate-900 dark:text-white' : ''}`} />
                            </button>

                            {/* Dropdown Menu */}
                            {isExportOpen && (
                                <div className="absolute right-0 mt-2 w-72 sm:w-80 rounded-2xl bg-white dark:bg-slate-900 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-2xl shadow-slate-900/15 dark:shadow-black/60 p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200 text-slate-900 dark:text-slate-100">
                                    <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-1.5">
                                            <FileDown className="size-3.5 text-indigo-600 dark:text-indigo-400" />
                                            EXPORT OPTIONS
                                        </span>
                                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                                            {displayUrl.replace(/^https?:\/\//, "").substring(0, 20)}
                                        </span>
                                    </div>

                                    <div className="p-1 space-y-1 mt-1">
                                        {/* Option 1: PDF */}
                                        <button
                                            onClick={() => {
                                                handleDownloadPdf();
                                                setIsExportOpen(false);
                                            }}
                                            disabled={isGeneratingPdf}
                                            type="button"
                                            className="w-full text-left p-2.5 rounded-xl border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900 hover:bg-indigo-50/60 dark:hover:bg-indigo-950/50 transition-all duration-200 flex items-start gap-3 group cursor-pointer text-slate-900 dark:text-white"
                                        >
                                            <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800 shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                                                <FileText className="size-4" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5 transition-colors">
                                                    <span>📄 Download PDF</span>
                                                </div>
                                                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                                                    Generate and download the professional PDF audit report.
                                                </p>
                                            </div>
                                        </button>

                                        {/* Option 2: Copy Report */}
                                        <button
                                            onClick={() => {
                                                handleCopyReport();
                                                setIsExportOpen(false);
                                            }}
                                            type="button"
                                            className="w-full text-left p-2.5 rounded-xl border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900 hover:bg-indigo-50/60 dark:hover:bg-indigo-950/50 transition-all duration-200 flex items-start gap-3 group cursor-pointer text-slate-900 dark:text-white"
                                        >
                                            <div className={`p-2 rounded-xl shrink-0 border group-hover:scale-105 transition-transform mt-0.5 ${copied ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800' : 'bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 border-slate-200 dark:border-slate-700'}`}>
                                                {copied ? <CheckCheck className="size-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="size-4 text-indigo-600 dark:text-indigo-400" />}
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5 transition-colors">
                                                    <span>📋 Copy Report</span>
                                                </div>
                                                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                                                    Copy a clean formatted audit summary to the clipboard.
                                                </p>
                                            </div>
                                        </button>

                                        {/* Option 3: Download JSON */}
                                        <button
                                            onClick={() => {
                                                handleDownloadJson();
                                                setIsExportOpen(false);
                                            }}
                                            type="button"
                                            className="w-full text-left p-2.5 rounded-xl border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900 hover:bg-indigo-50/60 dark:hover:bg-indigo-950/50 transition-all duration-200 flex items-start gap-3 group cursor-pointer text-slate-900 dark:text-white"
                                        >
                                            <div className="p-2 rounded-xl bg-cyan-50 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 border border-cyan-200/60 dark:border-cyan-800 shrink-0 group-hover:scale-105 transition-transform mt-0.5">
                                                <FileJson className="size-4" />
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5 transition-colors">
                                                    <span>📥 Download JSON</span>
                                                </div>
                                                <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                                                    Download the audit report as a JSON file.
                                                </p>
                                            </div>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Main Summary Content */}
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                        
                        {/* Left: Metadata & URL Info */}
                        <div className="space-y-4 max-w-2xl w-full">
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-1 flex items-center gap-2">
                                    <span>Target Website</span>
                                    <span className="text-slate-300 dark:text-slate-600">•</span>
                                    <span className="font-mono text-slate-500 dark:text-slate-400">Response Time: {rt} ms</span>
                                </div>
                                <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white font-mono break-all tracking-tight flex items-center gap-2">
                                    <Globe className="size-6 text-indigo-600 dark:text-indigo-400 shrink-0" />
                                    <span>{displayUrl}</span>
                                </h1>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                                <div className="flex items-center gap-1.5">
                                    <Clock className="size-3.5 text-slate-400" />
                                    <span>Last Scan: <strong className="text-slate-700 dark:text-slate-200 font-mono">{scanTime || "Just now"}</strong></span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <Activity className="size-3.5 text-slate-400" />
                                    <span>Latency: <strong className="text-indigo-600 dark:text-indigo-400 font-mono">{rt} ms</strong></span>
                                </div>
                            </div>

                            <div className="pt-2 flex flex-wrap items-center gap-3">
                                <button
                                    onClick={onReset}
                                    type="button"
                                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 dark:from-indigo-500 dark:to-purple-600 text-white font-semibold text-xs shadow-lg shadow-indigo-600/20 dark:shadow-indigo-900/30 transition active:scale-95 flex items-center gap-2 cursor-pointer"
                                >
                                    <RefreshCw className="size-3.5" />
                                    <span>Audit Another URL</span>
                                </button>
                                {onReAudit && (
                                    <button
                                        onClick={() => onReAudit(displayUrl)}
                                        type="button"
                                        className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-xs font-semibold transition active:scale-95 flex items-center gap-2 cursor-pointer"
                                    >
                                        <RotateCcw className="size-3.5 text-indigo-600 dark:text-indigo-400" />
                                        <span>Re-scan</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Right: Large Circular Health Gauge */}
                        <div className="flex flex-col items-center justify-center bg-slate-50/80 dark:bg-slate-800/60 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-inner w-full lg:w-auto shrink-0 min-w-[260px]">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2">Overall Website Health</span>
                            
                            <div className="relative size-36 flex items-center justify-center my-1">
                                <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                                    {/* Track */}
                                    <circle 
                                        cx="50" cy="50" r="42" 
                                        className="stroke-slate-200 dark:stroke-slate-700" 
                                        strokeWidth="8" 
                                        fill="transparent" 
                                    />
                                    {/* Animated Progress Ring */}
                                    <circle 
                                        cx="50" cy="50" r="42" 
                                        stroke="url(#gradientRing)" 
                                        strokeWidth="8" 
                                        strokeDasharray={2 * Math.PI * 42}
                                        strokeDashoffset={2 * Math.PI * 42 * (1 - healthScore / 100)}
                                        strokeLinecap="round"
                                        fill="transparent" 
                                        className="transition-all duration-1000 ease-out"
                                    />
                                    <defs>
                                        <linearGradient id="gradientRing" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#4f46e5" />
                                            <stop offset="50%" stopColor="#9333ea" />
                                            <stop offset="100%" stopColor="#06b6d4" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                    <span className="text-3xl font-black text-slate-900 dark:text-white font-mono tracking-tight">{healthScore}</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">out of 100</span>
                                </div>
                            </div>

                            <div className={`mt-2 px-3 py-1 rounded-full border text-xs font-bold flex items-center gap-1.5 ${healthBadge.bg}`}>
                                <span className={`size-2 rounded-full ${healthBadge.dot} animate-pulse`} />
                                <span>{healthBadge.text} Rating</span>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* ====================================================
                FIRST ROW: FOUR KPI CARDS
               ==================================================== */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* 1. HTTP Status */}
                <div className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md hover:border-indigo-200 dark:hover:border-indigo-900 transition-all duration-300 shadow-md shadow-slate-200/40 dark:shadow-none group flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                                <Globe className="size-4 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform" />
                                HTTP Status
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${isStatusOk ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300' : 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'}`}>
                                {isStatusOk ? 'Healthy' : 'Error'}
                            </span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono mb-2">
                            {data.httpStatus}
                        </div>
                    </div>
                    <div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
                            <div className={`h-full rounded-full transition-all duration-500 ${isStatusOk ? 'bg-emerald-500 w-full' : 'bg-rose-500 w-1/4'}`} />
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 truncate">
                            {isStatusOk ? 'Responded 200 OK' : 'Non-200 Status Code'}
                        </p>
                    </div>
                </div>

                {/* 2. Response Time */}
                <div className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md hover:border-indigo-200 dark:hover:border-indigo-900 transition-all duration-300 shadow-md shadow-slate-200/40 dark:shadow-none group flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                                <Zap className="size-4 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform" />
                                Response Time
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${rt < 200 ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300' : rt <= 800 ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300' : rt <= 1500 ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300' : 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'}`}>
                                {rt < 200 ? 'Excellent' : rt <= 800 ? 'Good' : rt <= 1500 ? 'Average' : 'Slow'}
                            </span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono mb-2">
                            {rt} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">ms</span>
                        </div>
                    </div>
                    <div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
                            <div 
                                className={`h-full rounded-full transition-all duration-500 ${rt <= 500 ? 'bg-emerald-500' : rt <= 1000 ? 'bg-amber-500' : 'bg-rose-500'}`} 
                                style={{ width: `${Math.max(10, Math.min(100, (1 - rt / 2000) * 100))}%` }}
                            />
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 truncate">
                            {rt <= 200 ? '<200ms Fast response' : `${rt}ms total duration`}
                        </p>
                    </div>
                </div>

                {/* 3. SEO Score */}
                <div className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md hover:border-indigo-200 dark:hover:border-indigo-900 transition-all duration-300 shadow-md shadow-slate-200/40 dark:shadow-none group flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                                <Search className="size-4 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform" />
                                SEO Score
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${seoScore >= 80 ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300' : seoScore >= 50 ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300' : 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300'}`}>
                                {seoScore >= 80 ? 'Optimized' : seoScore >= 50 ? 'Needs Work' : 'Critical'}
                            </span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono mb-2">
                            {seoScore} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/ 100</span>
                        </div>
                    </div>
                    <div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
                            <div className="h-full bg-purple-600 dark:bg-purple-500 rounded-full transition-all duration-500" style={{ width: `${seoScore}%` }} />
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 truncate">
                            {hasTitle && hasMeta ? 'Title & Meta detected' : 'Missing essential tags'}
                        </p>
                    </div>
                </div>

                {/* 4. Accessibility Score */}
                <div className="p-5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 backdrop-blur-md hover:border-indigo-200 dark:hover:border-indigo-900 transition-all duration-300 shadow-md shadow-slate-200/40 dark:shadow-none group flex flex-col justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                                <ShieldCheck className="size-4 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform" />
                                Accessibility
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${accessScore >= 80 ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300' : 'bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300'}`}>
                                {accessScore >= 80 ? 'Passed' : 'Action Needed'}
                            </span>
                        </div>
                        <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono mb-2">
                            {accessScore} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/ 100</span>
                        </div>
                    </div>
                    <div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
                            <div className="h-full bg-cyan-500 rounded-full transition-all duration-500" style={{ width: `${accessScore}%` }} />
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2 truncate">
                            {altMissing === 0 ? '0 Images missing ALT' : `${altMissing} image(s) need ALT tags`}
                        </p>
                    </div>
                </div>

            </div>

            {/* ====================================================
                FOURTH ROW: WEBSITE STRUCTURE (STATUS GRID)
               ==================================================== */}
            <div className="p-6 rounded-3xl bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 backdrop-blur-xl shadow-xl shadow-slate-200/40 dark:shadow-none space-y-4 transition-colors duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                    <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                            <BarChart3 className="size-5 text-indigo-600 dark:text-indigo-400" />
                            Website Structure & Assignment Metrics
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Complete analysis breakdown for all 7 key metrics</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-mono">
                        7 Assignment Checks
                    </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {statusEvaluations.map((item, idx) => {
                        const IconComp = item.icon;
                        const isGreen = item.type === "passed";
                        const isYellow = item.type === "warning";

                        const badgeClass = isGreen
                            ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                            : isYellow
                            ? "bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800"
                            : "bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800";

                        const isFullWidth = item.key === "title" || item.key === "metaDescription" || item.key === "wordCount";

                        return (
                            <div 
                                key={idx} 
                                className={`p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 hover:border-indigo-200 dark:hover:border-indigo-800 transition duration-200 flex flex-col justify-between ${isFullWidth ? 'md:col-span-2' : ''}`}
                            >
                                <div>
                                    {/* Header: Metric Name & Colored Status */}
                                    <div className="flex items-center justify-between gap-2 mb-2">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <div className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/60 text-indigo-600 dark:text-indigo-400 shrink-0">
                                                <IconComp className="size-4" />
                                            </div>
                                            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
                                                {item.name}
                                            </span>
                                        </div>

                                        <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-bold shrink-0 ${badgeClass}`}>
                                            <span>{item.badge}</span>
                                        </div>
                                    </div>

                                    {/* Main Value Display */}
                                    <div className="mt-2 mb-1">
                                        <p className="text-sm md:text-base font-bold font-mono text-slate-900 dark:text-white break-all leading-snug">
                                            {item.value}
                                        </p>
                                    </div>
                                </div>

                                {/* Recommendation / Tip */}
                                <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-700/60">
                                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                                        {item.recommendation}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    );
}
