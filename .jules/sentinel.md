# Sentinel Journal

## 2024-05-21 - Initial Security Review
**Vulnerability:** Lack of input sanitization utility.
**Learning:** React handles most XSS, but manual DOM manipulation or `dangerouslySetInnerHTML` needs care.
**Prevention:** Created `src/utils/security.ts` with `sanitizeUrl` and `escapeHtml`.
