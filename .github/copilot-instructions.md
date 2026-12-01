# CarePillRx Copilot Instructions

## Project conventions

- Use the existing React 19, Vite, Tailwind CSS 4, and JavaScript ES module patterns.
- Keep changes focused and preserve existing component interfaces and behavior unless the task requires a change.
- Keep FDA API access in `src/services/openfda/` behind the repository in `src/services/repositories/`; UI components should use the existing hooks and repository methods.
- Preserve existing mock datasets unless a request explicitly asks to replace them. Do not add a database or FDA synchronization jobs unless requested.

## Healthcare and privacy

- Do not claim that the application or Firebase setup is HIPAA-compliant. Authentication alone does not establish compliance.
- Do not put protected health information, credentials, or secrets in source code, logs, tests, or documentation. Vite `VITE_` variables are exposed to browser code and must not contain secrets.
- Treat FDA adverse-event reports as unverified reports. Do not imply that a report establishes causation, incidence, or clinical advice; preserve relevant user-facing cautions.
- Derive severity labels only from available FDA report flags. A reported death takes precedence over other serious flags, and severity styling must not imply independent medical verification.
- Distinguish an FDA `safetyreportid` from other source report identifiers. Only use an actual safety report ID where that identifier is required.

## Authentication and authorization

- Keep public marketing pages accessible without authentication and protect patient dashboard routes with the existing Firebase auth flow.
- Do not use client-controlled profile roles as authorization credentials. Future elevated permissions must be enforced by trusted server-managed claims and appropriately scoped backend or Firestore rules.
- SQL Connect records must require authenticated operations and enforce ownership with `auth.uid` on the server. Never trust a client-supplied owner ID.
- Keep account profiles in Firestore and medication records in SQL Connect unless a task explicitly changes that boundary.
- Do not expose PostgreSQL credentials in Vite environment variables or browser code. SQL Connect manages database connections and pooling.

## Validation

- Add focused tests for new behavior using the existing `node --test` suite.
- Run targeted ESLint checks and `npm run build` for code changes; avoid unrelated formatting or cleanup.
- Use JavaScript ES modules and follow the existing JSX conventions; do not introduce TypeScript without an explicit request.
