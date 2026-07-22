# Project: AI Finance Visualizer

## Stack
- Frontend: React / Next.js
- Language: TypeScript
- (add backend/API details once decided)

## Conventions
- Commit format: Conventional Commits (feat:, fix:, chore:, docs:, etc.)
- Code style: (e.g. Prettier, ESLint — fill in once set up)


## Project rules learned from the round1/round2 drill

- Forms must use react-hook-form + zod, and every validation rule needs a
  paired unit test — no schema ships without a test file confirming it
  rejects the specific bad inputs it claims to reject (empty, zero/negative,
  non-numeric, invalid enum values).
- Prompts must name accessibility requirements explicitly (e.g. "link inputs
  to error messages via aria-describedby") — precise prompts that only
  specify validation logic do not reliably produce accessible markup by
  default.
- Prompts must name the exact fields, types, and edge cases up front (e.g.
  "amount: required, positive number, reject zero/negative/non-numeric") —
  a vague prompt risks solving a different feature entirely, not just a
  worse version of the same one.