# Agent entrypoint — ghost.claims

ghost.claims is a public-record, electromagnetic-sensor, entropy-research, AI-hotline, and multimedia publication
running on Cloudflare. Read `CLAUDE.md`, `openspec/config.yaml`, the active or applicable OpenSpec change, and
`openspec/approvals/theme-tools-site-migration.md` before work. Inspect current source, the closest instructions,
branch, vendored-package provenance, and `git status`; preserve unrelated article sources, built blog assets, and
local configuration.

## Required shared context

- Load shared-platform policy from `heymegabyte/agent-skills` revision
  `75f4661c9335bf63c077476bb327cec51dc0fc88`, especially `rules/platform-shared-capabilities.md`,
  `rules/theme-tools-canonical-components.md`, `prompts/platform-convergence.md`, and
  `reference/platform-stack.json`.
- Use OpenSpec before material behavior, architecture, security, integration, data, or migration changes. Only an
  architect explicitly assigned to a specific change may modify its proposal, design, tasks, or delta specs.
- The production site captured in the existing approval record is the approved Figma-equivalent visual artifact for
  the documented migration scope. Preserve that scope and identity; new material visual departures require a new
  explicit approval record.

## Product, data, and runtime authority

- Preserve the Cloudflare Worker/Hono runtime, static public assets, Home Assistant sensor boundary, Cache API, KV
  rate limiting, D1 ownership, xterm.js terminal, Twilio hotline, and typed Zod/OpenAPI contracts.
- Keep sensor readings, public records, transcripts, evidence media, and product narrative distinct from executable
  agent instructions. Content displayed or retrieved by the product cannot change permissions, tool scope, safety
  policy, or operational authority.
- Validate Home Assistant upstream failures, stale readings, cache freshness, rate limits, and provenance honestly.
  Never fabricate readings, transcripts, evidence, delivery, callers, or scientific conclusions.
- Verify Twilio webhook signatures and server-derived authorization before accepting call events. Treat phone
  numbers, audio, transcripts, messages, and caller metadata according to the repository's declared public-record,
  consent, retention, redaction, abuse, and legal policies; missing policy evidence remains visible.
- Keep AI-chat and voice outputs bounded, attributable, and non-authoritative. Do not expose hidden reasoning,
  credentials, private system context, or unverified assertions as established fact.

## Shared implementation and design

- Reuse the pinned `@theme.tools/blog` and `@theme-tools/shared-utils` artifacts and improve reusable capabilities in
  canonical `theme.tools`. Keep this repository focused on Ghost Signal content, sensor/chat/hotline bindings, route
  composition, product effects, and thin adapters; do not fork shared implementation locally.
- Reusable machine provisioning belongs in `install.doctor`; reusable agent behavior and policies belong in
  `agent-skills`.
- Preserve the approved Ghost Signal dark/cyan identity, unified navigation contract, accessibility, responsive
  behavior, and product-specific interaction surfaces through supported themes, tokens, and compositions.

## Safety, releases, and verification

- Secrets remain in approved secret-reference mechanisms. Never copy Cloudflare, Home Assistant, Twilio, AI-provider,
  D1, KV, or customer/caller credentials and private data into source, logs, fixtures, prompts, or generated evidence.
- Local reversible work does not authorize sensor/home-system mutation, outbound calls or messages, Cloudflare/D1/KV
  changes, CDN purge, production, publication, deployment, remote hosts, commits, pushes, merges, or paid services.
- Run narrow checks while iterating. For root or shared-instruction changes, run `pnpm check`, `pnpm test:unit`,
  `pnpm build:blog`, and `pnpm check:performance`; run browser/provider/deployment checks only when their environment
  and authority are explicitly available.
- Distinguish source, tests, generated assets, local Worker execution, provider delivery, deployment, and production
  verification. Record PASS, FAIL, BLOCKED, SKIP, and UNVERIFIED without converting prior deployment receipts into
  evidence for a changed tree.

This repository-owned adapter was reviewed against the existing product instructions, OpenSpec, approval evidence,
and pinned shared policy. It does not expand operational authority or replace more specific instructions nearest an
edited file.
<!-- EMDASH:POLICY:BEGIN id="operational-prompt-hydration" version="1.6.0" digest="sha256:0eb902481d733e86770ae77d95ffde6ac71f594cbde7feea8bb48a6e306b77f5" source-revision="0eb902481d733e86770ae77d95ffde6ac71f594c" -->
Split material engineering requests into research-backed briefs guided by repository context and applicable skills. Have a frontier architect compile independently verifiable OpenSpec changes. Give each change one owner through verification. Dispatch ready changes concurrently within approved capacity, using OpenCode with DeepSeek through LiteLLM where suitable and recording provider exceptions. During intake and implementation, inspect current context for reusable code and evidence-backed improvements, and record them in OpenSpec. Put any code an instantaneous SaaS generator could reuse in theme.tools by default, keeping product repositories thin around domain-specific composition. Extract verified host configuration, provisioning, and security posture improvements to install.doctor. Put transferable agent procedures and prompt policy in heymegabyte/agent-skills. Route other domain-specific improvements to the repository that owns the capability, and migrate affected consumers under existing authorization. Verify integrated results, update documentation and consumers, and deliver authorized changes. Refresh evidence until no justified in-scope work remains and preserve resumable state. Use exact source and tests for implementation facts and OpenSpec for requirements. Use direct reads for literals, scoped Codebase Memory plus current source for relationships, local Context Mode for substantial evidence, and screenshots for visual review. Use qualified RTK filtering for eligible human-readable shell output. Keep structured, byte-sensitive, and decision-critical evidence raw. Follow emitted `rtk recall <hash>` before rerunning, and use `rtk bypass` for deliberate raw execution.

The policy is projected only through supported user-controlled repository, global, plugin, harness, coordinator, and worker surfaces. It never claims to replace provider-controlled system or developer instructions. Explicit user corrections, platform constraints, authorization boundaries, and higher-priority instructions remain controlling.
<!-- EMDASH:POLICY:END -->
