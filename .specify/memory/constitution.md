# Static Web App Constitution


## Core Principles

### I. Static-First
All content must be served as static files (HTML, CSS, JS, images, assets). No server-side code at runtime. Use static site generators or hand-authored files.

### II. Automated CI/CD
Every change must be deployed via automated CI/CD pipelines. Manual deployments are not allowed. All builds must be reproducible and versioned.

### III. Accessibility (NON-NEGOTIABLE)
All pages must meet WCAG 2.1 AA accessibility standards. Automated and manual accessibility testing is required before release.

### IV. Performance
Pages must load in under 2 seconds on a 3G connection. Use asset minification, image optimization, and lazy loading. Lighthouse score ≥ 90 for Performance.

### V. Security
No secrets or credentials in the codebase. Use HTTPS everywhere. Set proper Content Security Policy (CSP) headers. All dependencies must be regularly audited for vulnerabilities.

### VI. Simplicity & Maintainability
Favor simple, readable code and minimal dependencies. Documentation is required for all custom scripts and build steps.


## Technology Stack & Deployment
- Use a static site generator (e.g., Next.js static export, Hugo, Jekyll, or plain HTML/CSS/JS)
- Source code must be version controlled (Git)
- Automated deployment to a static host (e.g., GitHub Pages, Netlify, Vercel, Azure Static Web Apps)
- All environment-specific configuration must be handled via build-time variables or static config files


## Development Workflow
- All changes must be made via pull requests with code review
- Automated tests (unit, accessibility, performance) must pass before merge
- Main branch is always deployable
- Issues and feature requests tracked in project management tool (e.g., GitHub Issues)
<!-- Example: Code review requirements, testing gates, deployment approval process, etc. -->

## Governance

All PRs and reviews must verify compliance with this constitution. Complexity or exceptions must be justified in pull request descriptions. Refer to development guidance files (if created) for runtime implementation details.

When amending this constitution:
1. Document the change and rationale
2. Obtain team approval
3. Create a migration plan if existing projects are affected
4. Update version and amendment date below

**Version**: 1.0.0 | **Ratified**: February 18, 2026 | **Last Amended**: February 18, 2026
