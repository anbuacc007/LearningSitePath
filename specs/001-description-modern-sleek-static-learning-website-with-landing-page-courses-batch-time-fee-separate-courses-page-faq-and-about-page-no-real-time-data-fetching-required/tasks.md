---

description: "Task list for Modern Static Learning Website (React.js, static, mobile-ready)"
---

# Tasks: Modern Static Learning Website

**Input**: Design docs from `/specs/001-description-modern-sleek-static-learning-website-with-landing-page-courses-batch-time-fee-separate-courses-page-faq-and-about-page-no-real-time-data-fetching-required/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Only if explicitly requested (not required for MVP)

**Organization**: Tasks are grouped by user story for independent implementation and testing.

## Phase 1: Setup (Shared Infrastructure)

- [X] T001 Create `frontend/` project structure per plan.md
- [X] T002 Initialize React project in `frontend/` with Vite or Create React App
- [X] T003 [P] Configure Tailwind CSS or styled-components in `frontend/`
- [X] T004 [P] Setup ESLint, Prettier, and basic formatting in `frontend/`
- [X] T005 [P] Add npm scripts for build, dev, test, lint in `frontend/package.json`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [X] T006 Create `frontend/src/data/` and add mock data files for courses, batches, instructors, FAQ
- [X] T007 [P] Create base entity types in `frontend/src/types/`
- [X] T008 [P] Setup React Router in `frontend/src/`
- [X] T009 [P] Create global layout and theme provider in `frontend/src/components/Layout.tsx`
- [X] T010 [P] Add accessibility testing setup (axe-core) in `frontend/`
- [X] T011 [P] Add Lighthouse performance test instructions to docs/

---

## Phase 3: User Story 1 - View Landing Page (Priority: P1) 🎯 MVP

**Goal**: Modern, visually appealing landing page listing courses, batch timings, fees, and key info.

**Independent Test**: Load landing page and verify all required info is visible and styled attractively.

- [X] T012 [P] [US1] Create `frontend/src/pages/LandingPage.tsx` with responsive layout
- [X] T013 [P] [US1] Display courses, batch, time, fee from mock data in landing page
- [X] T014 [P] [US1] Add modern hero section and call-to-action in landing page
- [X] T015 [P] [US1] Style landing page for mobile and desktop (Tailwind or styled-components)
- [X] T016 [US1] Add accessibility checks for landing page

---

## Phase 4: User Story 2 - Browse Courses Page (Priority: P2)

**Goal**: Dedicated courses page with detailed info for each course.

**Independent Test**: Navigate to courses page and verify each course has its own section with details.

- [X] T017 [P] [US2] Create `frontend/src/pages/CoursesPage.tsx`
- [X] T018 [P] [US2] Display all courses with description, schedule, fee, instructor
- [X] T019 [P] [US2] Add course detail modal or expandable section
- [X] T020 [US2] Style courses page for mobile and desktop
- [X] T021 [US2] Add accessibility checks for courses page

---

## Phase 5: User Story 3 - Access FAQ Page (Priority: P3)

**Goal**: FAQ page with common questions and answers.

**Independent Test**: Navigate to FAQ page and verify all questions/answers are present.

- [X] T022 [P] [US3] Create `frontend/src/pages/FAQPage.tsx`
- [X] T023 [P] [US3] Display FAQ items from mock data
- [X] T024 [US3] Style FAQ page for mobile and desktop
- [X] T025 [US3] Add accessibility checks for FAQ page

---

## Phase 6: User Story 4 - View About Page (Priority: P4)

**Goal**: About page with info about organization/instructors.

**Independent Test**: Visit about page and verify org/instructor info is present.

- [X] T026 [P] [US4] Create `frontend/src/pages/AboutPage.tsx`
- [X] T027 [P] [US4] Display organization and instructor info from mock data
- [X] T028 [US4] Style about page for mobile and desktop
- [X] T029 [US4] Add accessibility checks for about page

---

## Phase 7: Cross-Cutting Concerns (Constitution & Error Handling)

**Purpose**: Implement error handling and constitution-mandated infrastructure

- [X] T030 [US?] Create `frontend/src/pages/ErrorPage.tsx` for 404 and error states
- [X] T031 [P] [US?] Setup GitHub Actions workflow for automated CI/CD pipeline
- [X] T032 [P] [US?] Configure HTTPS, CSP headers, and security headers in deployment config
- [X] T033 [P] [US?] Setup npm audit and dependency scanning in CI/CD pipeline
- [X] T034 [P] [US1-US4] Add unit tests for all React components using React Testing Library
- [X] T035 [P] [US?] Verify navigation links functional across all pages (landing, courses, FAQ, about)
- [X] T036 [US?] Setup PR templates and code review guidelines in .github/
- [X] T037 [P] [US?] Handle empty states: no courses, no FAQ items, no instructors (UI and messaging)

---

## Final Phase: Polish & Finalization

**Purpose**: Final refinements before release

- [X] T038 [P] Add README and usage docs in `frontend/`
- [X] T039 [P] Code cleanup and refactoring in `frontend/src/`
- [X] T040 [P] Performance optimization (image, bundle, lazy loading)
- [X] T041 [P] Run full accessibility and Lighthouse checks on all pages
- [X] T042 [P] Final review: ensure all constitution gates are met
- [X] T043 [P] Validate quickstart.md against actual setup process

---

## Dependencies & Execution Order

- **Setup (Phase 1)**: No dependencies
- **Foundational (Phase 2)**: Blocks all user stories
- **User Stories (Phase 3–6)**: Can proceed in parallel after foundational
- **Cross-Cutting (Phase 7)**: Can proceed in parallel with user stories (error handling, CI/CD, security)
- **Polish & Finalization (Phase 8)**: After all user stories and cross-cutting concerns

### User Story Completion Order
- US1 (Landing) → US2 (Courses) → US3 (FAQ) → US4 (About)

### Parallel Execution Examples
- T003, T004, T005 can run in parallel (after T002)
- T007, T008, T009, T010, T011 can run in parallel
- T012–T016 (US1) can run in parallel with T017–T021 (US2), T022–T025 (US3), T026–T029 (US4)
- T031, T032, T033, T034, T035, T037 can run in parallel (after T029)

### MVP Scope
- Complete all tasks for User Story 1 (T012–T016)
- Include T030 (404 page) and T031 (CI/CD) for production readiness

### Constitution Compliance
- T031 (CI/CD): Required by Constitution II
- T032 (HTTPS/CSP): Required by Constitution V
- T033 (Dependency audit): Required by Constitution V
- T034 (Unit tests): Required by Constitution (Development Workflow)

**Total tasks:** 43  
**All tasks follow strict checklist format. Each task is independently actionable and testable.**

### Key Constitutional Requirements Embedded
- **CI/CD Pipeline** (T031): Required by Constitution II
- **Security Configuration** (T032): CSP headers, HTTPS (Constitution V)
- **Dependency Auditing** (T033): Ongoing vulnerability scanning (Constitution V)
- **Automated Testing** (T034): Unit tests for all components (Constitution Development Workflow)
- **Code Review Process** (T036): PR templates and guidelines (Constitution Development Workflow)
