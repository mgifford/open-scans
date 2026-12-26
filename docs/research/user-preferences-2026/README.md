# User preference research reference package (2026-12-26)

This branch is an attachment-only archival reference for the linked user-preference implementation issues. It is not a scanner implementation, and is not intended to be merged into main as-is.

- [Download original example ZIP](user-preference-detector-2026.zip)
- SHA-256: `9dd81a21fd6728cd313ce734e1a55a06ef93793fc95ccfc72d2ac669748e23ef`
- Size: 32,849 bytes.
- ZIP contains the documented evidence-only registry, example detectors, Playwright probes, fixture server, test files and guide.
- Original prototype verification: 17 pure/HTTP tests passed; three browser integration tests skipped because Chromium was unavailable. The prototype was not integrated into Open Scans.
- AI assistance: ChatGPT, directed by Mike Gifford. Treat examples as starting points and verify against actual repository contracts before implementing. Do not copy the prototype dependency manifest into the repository.
- Scope: EN 301 549 v4.1.1 clause 9.7/C.9.7, with separate WCAG and WSG mappings and language/regional preferences explored as broader personalization. Evidence does not establish conformance.
