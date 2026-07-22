# Workflow Comparison: Vague vs. Precise Prompting

## Setup note
Round 1's vague prompt ("make a settings form with validation") and round 2's
precise prompt (explicit BudgetCategoryForm spec) ended up targeting different
features rather than the same one. This is itself a finding: an underspecified
prompt doesn't just risk lower quality — it risks the AI solving a different
problem than the one you actually needed solved.

## Correctness
Round 1 produced a broader settings form (name, email, currency, date format,
theme, API key) with real Zod validation — email format checks, string length
bounds, a conditional API key length rule. It looks correct on inspection, but
nothing verifies it. Round 2 targeted a narrower, exact spec (name, amount,
currency) and paired it with 7 unit tests covering empty name, zero amount,
negative amount, non-numeric amount, invalid currency, and missing currency —
all passing. Only round 2's correctness is actually confirmed rather than assumed.

## Accessibility
Round 1 is more accessible than expected for a "lazy" prompt: it uses a shared
`Field` component with `aria-describedby` wiring labels to hints and errors.
Round 2 uses `role="alert"` on error messages but doesn't link inputs to their
errors via `aria-describedby`. This is a specific case where the vague prompt
happened to produce a better default than the precise one — likely because
Cursor's model defaults to accessible patterns unless told otherwise, while my
precise prompt didn't explicitly request accessibility wiring. Lesson: being
precise about *validation* constraints doesn't automatically cover
*accessibility* constraints — they need to be specified separately.

## Edge cases
Round 1's schema handles email format and string bounds but was never asked
to think about numeric edge cases at all (no amount field existed in that
version). Round 2 explicitly enumerates and tests zero, negative, and
non-numeric amounts, plus invalid currency codes — because the prompt named
these edge cases directly. Without naming them, they don't reliably surface.

## Review effort
Round 1 took under a minute to prompt but left me with no way to know if the
validation logic actually worked short of manually testing in a browser.
Round 2 took longer to write (specifying fields, types, edge cases, and asking
for tests), but the tests mean I can trust the result without manual
re-verification — and any future change can be checked against the same suite
in seconds. Precise prompting had a slower start but a faster, more trustworthy
finish.

## AI mistake caught
Round 1's "vague" prompt wasn't actually lazy in outcome — Cursor produced
well-structured, accessible code by default even without being asked. This
undercuts the assumption that an unguided prompt necessarily produces worse
code; the real gap wasn't code quality, it was verification. Round 1 had zero
tests, so I had no way of confirming its Zod rules actually rejected bad input
until I read the source by hand — a review step I could skip entirely with
round 2 because the tests do that job automatically.