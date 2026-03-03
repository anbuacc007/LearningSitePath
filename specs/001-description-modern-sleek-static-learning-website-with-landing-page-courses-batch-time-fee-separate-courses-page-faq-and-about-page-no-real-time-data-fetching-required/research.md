# Research: Modern Static Learning Website (React.js, No DB)

## Decision: React.js SPA/MPA with Static Export
- **Rationale**: React is widely adopted, supports static export (via frameworks like Next.js or Vite), and enables a modern, responsive, component-driven UI. No backend or database is needed; all data is embedded in the code as JSON/JS objects.
- **Alternatives considered**: Next.js static export, Gatsby, Hugo, plain HTML/CSS/JS. Chose React for flexibility, maintainability, and developer familiarity.

## Decision: Data Embedded in Content
- **Rationale**: No real-time data or backend required. Embedding data as JS/JSON objects in the codebase is simplest and most maintainable for a static site.
- **Alternatives considered**: External CMS, markdown files, headless CMS. Rejected for unnecessary complexity.

## Decision: Styling with Tailwind CSS or styled-components
- **Rationale**: Both enable rapid, responsive, and accessible UI development. Tailwind is preferred for utility-first workflow and mobile-first design.
- **Alternatives considered**: CSS modules, Sass, plain CSS. Tailwind chosen for speed and consistency.

## Decision: Accessibility and Performance
- **Rationale**: Constitution mandates WCAG 2.1 AA and Lighthouse ≥ 90. Use axe-core for accessibility tests, Lighthouse for performance, and optimize images/assets.
- **Alternatives considered**: Manual-only testing. Automated + manual is more robust.

## Decision: Testing with Jest & React Testing Library
- **Rationale**: Industry standard for React. Enables unit, integration, and accessibility tests.
- **Alternatives considered**: Cypress (for E2E), Mocha. Jest/RTL is sufficient for static site.

## Decision: Automated CI/CD (GitHub Actions, Netlify, or Vercel)
- **Rationale**: Required by constitution. Ensures reproducible, versioned, and reviewed deploys.
- **Alternatives considered**: Manual deploys (not allowed), other CI/CD tools.

## Decision: Project Structure
- **Rationale**: Use /src/components, /src/pages, /src/data for clarity. No backend or API folders needed.
- **Alternatives considered**: Monorepo, backend folders. Not needed for static site.

---

All "NEEDS CLARIFICATION" items resolved. No open unknowns remain for this phase.
