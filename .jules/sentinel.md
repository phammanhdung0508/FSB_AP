## 2025-02-14 - CSS Injection in UI Components
**Vulnerability:** Found a potential CSS injection vector in `src/components/ui/chart.tsx` where user-controlled `id` is injected into a `<style>` block without escaping.
**Learning:** Even in "safe" modern frameworks like React, `dangerouslySetInnerHTML` combined with template literals can lead to injection if inputs aren't sanitized. CSS attribute selectors `[attr=value]` are vulnerable if `value` contains `]`.
**Prevention:** Always use `CSS.escape()` when injecting dynamic values into CSS selectors or values, especially within `dangerouslySetInnerHTML`.
