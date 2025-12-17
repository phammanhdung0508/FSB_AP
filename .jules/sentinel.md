# Sentinel's Journal

## 2024-05-22 - [Project Start]
**Vulnerability:** Initial scan.
**Learning:** Establishing security baseline.
**Prevention:** N/A

## 2024-05-22 - [Reflected XSS in Chart Component]
**Vulnerability:** Found a Cross-Site Scripting (XSS) vulnerability in `src/components/ui/chart.tsx` where user-supplied `id` was injected into a `<style>` block via `dangerouslySetInnerHTML` without sufficient escaping.
**Learning:** Libraries using `dangerouslySetInnerHTML` to generate styles must strictly sanitize inputs, especially when constructing selectors or values. React's built-in protections do not apply here.
**Prevention:** Always quote CSS attribute values in selectors (e.g., `[attr="value"]`) and escape the value properly. Additionally, ensure the generated string does not contain `</style>` to prevent breaking out of the style block.
