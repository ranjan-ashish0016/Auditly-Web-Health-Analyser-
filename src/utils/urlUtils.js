/**
 * Normalizes and validates user input for website URLs.
 * 
 * Rules:
 * 1. Trim leading and trailing spaces.
 * 2. Convert uppercase letters to lowercase.
 * 3. Handle domain or website names without protocol or TLD (e.g., "google" -> "https://google.com").
 * 4. Handle domains with TLD but no protocol (e.g., "github.com" -> "https://github.com").
 * 5. Handle www prefix (e.g., "www.openai.com" -> "https://www.openai.com").
 * 6. Reject invalid inputs that cannot reasonably be converted (e.g., "asdf@@@", "%%%###", "123 456").
 */
export function normalizeAndValidateUrl(input) {
    if (!input || typeof input !== "string") {
        return {
            valid: false,
            error: "MISSING_URL",
            message: "Please enter a website URL."
        };
    }

    // 1. Trim leading and trailing whitespace
    let str = input.trim();
    if (!str) {
        return {
            valid: false,
            error: "MISSING_URL",
            message: "Please enter a website URL."
        };
    }

    // 2. Convert to lowercase
    str = str.toLowerCase();

    // 3. Check for explicitly blocked or disallowed schemes
    if (
        str.startsWith("file:") ||
        str.startsWith("ftp:") ||
        str.startsWith("javascript:") ||
        str.startsWith("data:")
    ) {
        return {
            valid: false,
            error: "BLOCKED_URL",
            message: "This URL scheme is not allowed."
        };
    }

    // 4. Determine protocol and hostname candidate
    let urlString = str;

    if (!/^https?:\/\//i.test(str)) {
        // If there's another URI scheme (e.g. scheme:something), mark as invalid
        if (/^[a-z0-9+-.]+:/i.test(str)) {
            return {
                valid: false,
                error: "INVALID_URL",
                message: "Please enter a valid website address (e.g., google.com or chatgpt)."
            };
        }

        // Separate hostname candidate from port/path/query/hash
        let hostCandidate = str;
        let restCandidate = "";

        const firstSeparatorIndex = str.search(/[/?:#]/);
        if (firstSeparatorIndex !== -1) {
            hostCandidate = str.substring(0, firstSeparatorIndex);
            restCandidate = str.substring(firstSeparatorIndex);
        }

        // If hostCandidate has no dots (e.g., "chatgpt", "google"), check if it's a valid label and append .com
        if (!hostCandidate.includes(".")) {
            if (/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(hostCandidate)) {
                hostCandidate = `${hostCandidate}.com`;
            } else {
                return {
                    valid: false,
                    error: "INVALID_URL",
                    message: "Please enter a valid website address."
                };
            }
        }

        urlString = `https://${hostCandidate}${restCandidate}`;
    }

    // 5. Validate using standard URL parser and strict hostname checks
    try {
        const parsed = new URL(urlString);

        // Protocol must be http or https
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
            return {
                valid: false,
                error: "INVALID_URL",
                message: "Please enter a valid HTTP or HTTPS website URL."
            };
        }

        const hostname = parsed.hostname;

        // Hostname must exist, contain no spaces or invalid characters
        if (!hostname || hostname.includes(" ") || !/^[a-z0-9.-]+$/i.test(hostname)) {
            return {
                valid: false,
                error: "INVALID_URL",
                message: "Please enter a valid website address."
            };
        }

        // Validate each label in the hostname
        const labels = hostname.split(".");
        for (const label of labels) {
            if (!label || label.length > 63 || !/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i.test(label)) {
                return {
                    valid: false,
                    error: "INVALID_URL",
                    message: "Please enter a valid website address."
                };
            }
        }

        // Domain must have at least 2 labels (e.g., domain.com)
        if (labels.length < 2) {
            return {
                valid: false,
                error: "INVALID_URL",
                message: "Please enter a valid website address."
            };
        }

        // TLD (last label) must be at least 2 alpha characters
        const tld = labels[labels.length - 1];
        if (tld.length < 2 || !/^[a-z]+$/i.test(tld)) {
            return {
                valid: false,
                error: "INVALID_URL",
                message: "Please enter a valid website address."
            };
        }

        // Construct clean normalized URL string without unnecessary trailing slash for root paths
        let normalizedUrl = parsed.origin + parsed.pathname + parsed.search + parsed.hash;
        if (parsed.pathname === "/" && !parsed.search && !parsed.hash) {
            normalizedUrl = parsed.origin;
        }

        return {
            valid: true,
            normalizedUrl
        };
    } catch {
        return {
            valid: false,
            error: "INVALID_URL",
            message: "Please enter a valid website address."
        };
    }
}
