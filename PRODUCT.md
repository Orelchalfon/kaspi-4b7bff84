# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Israeli families, two audiences designed for equally:
- **Parents** assign tasks, review and approve submissions, set the automatic savings percentage and quiz settings, adjust balances, and approve gifts.
- **Children** complete tasks, see their wallet and savings pot, set and fund goals (manually or by auto-deposit), and take age-banded educational quizzes.
- **Relatives / other adults** (occasional) send a gift through a child's QR link; the parent approves it.

## Product Purpose
Kasp helps Israeli families teach children practical money habits through earning, saving, goals, quizzes, and guided conversations with parents. Success is a child who understands earning, saving, and goal-setting, and a parent who has natural prompts to talk about money. Tasks and rewards are tools for learning, not the point.

## Positioning
A family financial-education experience, not a payments product. Financial education and habit-building are the primary value; Hebrew-first RTL design and local relevance (shekels, Israeli school-year age bands) support that value. Do not claim exclusivity, and do not promise payment features that are not currently available.

## Operating Context
- Coins are IOUs (1 coin = ₪1); the parent settles real money off-app (cash/Bit). Every inbound money move goes through a pending → parent-approval funnel.
- Supabase is the only backend; the mobile app (kasp-mobile) shares the same project, so the web app must not change schema, RLS, or RPCs.
- Deployed to Cloudflare Workers (TanStack Start). Used on phones and desktops.

## Capabilities and Constraints
- Roles: parent, child. Task flow assigned → submitted → approved/rejected. No proof-image upload.
- Wallet and savings pots derived from a single transaction ledger; savings split on approval; goals with optional auto-deposit.
- Quizzes in English, math, Torah, finance, leveled client-side by age band.
- QR-code gifts with pending parent approval; children never see sender details.
- All UI copy in Hebrew; layouts RTL-safe (logical start/end only).
- Not built: real-money mode, withdrawals from savings, notifications.

## Brand Commitments
- Public product name is **Kasp**. Use "Kasp" consistently in visible branding and marketing copy.
- "Kaspi" and "KidCoin" are legacy/internal names. Do not rename code, files, routes, or database objects as part of branding work.

## Evidence on Hand
- A working product with real flows (see `CLAUDE.md`) and e2e tests.
- No testimonials, customer counts, press, or benchmarks exist; do not fabricate them.

## Product Principles
1. Education over transactions: every screen should help a child understand a money concept or give a parent a reason to talk about it.
2. Honest about money: never imply real payment capability the product lacks; confirm before any money move.
3. Equal citizens: parent and child experiences are both first-class.
4. Hebrew and RTL are the native condition, not a translation layer.
5. Safe by default for children: no stranger-supplied text reaches a child.

## Accessibility & Inclusion
- Target WCAG 2.2 AA: readable contrast, keyboard access, visible focus states, accessible labels.
- Touch targets at least 44×44 CSS px where practical.
- Hebrew and RTL supported throughout.
