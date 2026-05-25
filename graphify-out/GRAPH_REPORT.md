# Graph Report - .  (2026-05-24)

## Corpus Check
- Corpus is ~301 words - fits in a single context window. You may not need a graph.

## Summary
- 7 nodes · 10 edges · 2 communities
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.95)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Project Setup & Context|Project Setup & Context]]
- [[_COMMUNITY_Next.js Version Guidance|Next.js Version Guidance]]

## God Nodes (most connected - your core abstractions)
1. `CLAUDE.md - Project Guidance File` - 6 edges
2. `AGENTS.md - Agent Rules File` - 3 edges
3. `Next.js Breaking Changes Warning` - 3 edges
4. `Next.js Docs in node_modules` - 3 edges
5. `Micho Dev Landing Page (Next.js Project)` - 2 edges
6. `personal-documents Git Repository` - 2 edges
7. `Graphify Knowledge Graph (graphify-out/)` - 1 edges

## Surprising Connections (you probably didn't know these)
- `AGENTS.md - Agent Rules File` --semantically_similar_to--> `CLAUDE.md - Project Guidance File`  [INFERRED] [semantically similar]
  AGENTS.md → CLAUDE.md
- `AGENTS.md - Agent Rules File` --references--> `Next.js Breaking Changes Warning`  [EXTRACTED]
  AGENTS.md → CLAUDE.md
- `AGENTS.md - Agent Rules File` --references--> `Next.js Docs in node_modules`  [EXTRACTED]
  AGENTS.md → CLAUDE.md

## Hyperedges (group relationships)
- **Next.js Breaking Changes Guidance (CLAUDE.md + AGENTS.md + docs)** — claude_md_guidance, agents_md_rules, nextjs_docs_reference [EXTRACTED 1.00]

## Communities (2 total, 0 thin omitted)

### Community 0 - "Project Setup & Context"
Cohesion: 0.67
Nodes (4): CLAUDE.md - Project Guidance File, Graphify Knowledge Graph (graphify-out/), Micho Dev Landing Page (Next.js Project), personal-documents Git Repository

### Community 1 - "Next.js Version Guidance"
Cohesion: 1.0
Nodes (3): AGENTS.md - Agent Rules File, Next.js Docs in node_modules, Next.js Breaking Changes Warning

## Knowledge Gaps
- **1 isolated node(s):** `Graphify Knowledge Graph (graphify-out/)`
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `CLAUDE.md - Project Guidance File` connect `Project Setup & Context` to `Next.js Version Guidance`?**
  _High betweenness centrality (0.733) - this node is a cross-community bridge._
- **What connects `Graphify Knowledge Graph (graphify-out/)` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._