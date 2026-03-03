# Learning Hub - Modern Static Learning Website

A modern, responsive static learning website built with React 18, Vite, Tailwind CSS, and TypeScript.

## Project Overview

Learning Hub is a sleek, modern platform for online education featuring:
- **Landing Page** - Modern hero section with featured courses and call-to-action
- **Courses Page** - Comprehensive course listings with batch information
- **FAQ Page** - Interactive FAQ with expandable answers
- **About Page** - Organization info and instructor profiles
- **Responsive Design** - Mobile-first approach optimized for all devices
- **Accessibility** - WCAG 2.1 AA compliant

## Tech Stack

- **Frontend Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.3.6
- **Language**: TypeScript 5.3.3
- **Routing**: React Router DOM 6.20.0
- **Testing**: Vitest, React Testing Library, Jest
- **Code Quality**: ESLint, Prettier
- **Accessibility**: axe-core

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── Layout.tsx          # Main app layout with header/footer/navigation
│   ├── pages/
│   │   ├── LandingPage.tsx     # Hero and featured courses
│   │   ├── CoursesPage.tsx     # Full course listings with details
│   │   ├── FAQPage.tsx         # Interactive FAQ
│   │   ├── AboutPage.tsx       # Organization and instructor info
│   │   └── ErrorPage.tsx       # 404 error page
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   ├── data/
│   │   └── index.ts            # Mock data (courses, instructors, FAQ)
│   ├── App.tsx                 # Main app component with routing
│   ├── index.tsx               # React DOM render entry point
│   └── index.css               # Global styles with Tailwind
├── public/                     # Static assets
├── tests/                      # Test files
├── index.html                  # HTML entry point
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── .eslintrc.cjs               # ESLint configuration
├── .prettierrc                 # Prettier configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- npm 9.0.0 or higher (or yarn/pnpm)

### Installation

```bash
# Navigate to the frontend directory
cd frontend

# Install all dependencies
npm install
```

### Development

```bash
# Start the development server (opens browser at http://localhost:3000)
npm run dev

# Run in production mode
npm run preview
```

### Build

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

## Available Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Check code quality with ESLint |
| `npm run lint:fix` | Auto-fix linting issues |
| `npm run format` | Format code with Prettier |
| `npm test` | Run unit tests with Vitest |
| `npm run test:ui` | Run tests with UI |
| `npm run test:coverage` | Generate test coverage report |
| `npm run test:a11y` | Setup accessibility testing |
| `npm run lighthouse` | Run Lighthouse performance audit |

## Features

### Landing Page
- Modern hero section with gradient background
- Featured courses carousel
- Statistics section (course count, instructors, batches, lifetime access)
- Call-to-action buttons for course discovery

### Courses Page
- Expandable course cards with full details
- Batch information and enrollment buttons
- Instructor profiles for each course
- Course scheduling, fees, and descriptions
- Empty state handling

### FAQ Page
- Interactive accordion-style Q&A
- 10+ common questions answered
- Email contact section for additional support
- Mobile-responsive layout

### About Page
- Organization mission and values
- Instructor profiles with bio
- Company values visualization
- Contact information

### Layout & Navigation
- Sticky header with navigation menu
- Footer with quick links and contact info
- Responsive hamburger menu (mobile)
- Breadcrumb or active page indication (future enhancement)

## Responsive Design

- **Mobile First**: Designed for mobile devices first
- **Breakpoints**: 
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px
- **Touch-Friendly**: Buttons and interactive elements sized for touch

## Accessibility

- **WCAG 2.1 AA Compliant**
- Semantic HTML5 elements
- ARIA labels where appropriate
- Keyboard navigation support
- Color contrast meets WCAG standards
- Focus indicators for all interactive elements

Testing accessibility:
```bash
npm run test:a11y
```

## Performance

- **Lighthouse Target**: Score ≥ 90
- **Load Time**: < 2 seconds on 3G
- **Bundle Size**: Optimized with code splitting
- **Image Optimization**: Lazy loading ready
- **CSS**: Utility-first with Tailwind (minimal unused CSS)

Performance audit:
```bash
npm run build  # Build production files
npm run lighthouse  # Run audit
```

## Mock Data Integration

The application uses embedded mock data in `src/data/index.ts`:

- **Courses**: 6 sample courses with detailed information
- **Instructors**: 3 instructor profiles
- **Batches**: Multiple batches per course with dates
- **FAQ**: 10 frequently asked questions and answers
- **Organization**: About us information

Data can be easily replaced with API calls once a backend is ready.

## Deployment

### Static Hosting Options
- **Netlify**: `npm run build` → Deploy `dist/` folder
- **Vercel**: Connected GitHub repo, auto-deploys
- **GitHub Pages**: Configure vite.config.ts with base path
- **Azure Static Web Apps**: Automatic CI/CD pipeline

### Environment Variables

Create a `.env.local` file at frontend root:
```
VITE_API_URL=https://api.example.com
VITE_APP_NAME=Learning Hub
```

## Code Quality

### Linting

```bash
npm run lint        # Check code
npm run lint:fix    # Auto-fix issues
```

### Formatting

```bash
npm run format      # Format with Prettier
```

### Testing

```bash
npm test            # Run tests
npm run test:coverage  # Coverage report
```

## Constitutional Compliance

This project adheres to the Static Web App Constitution:

- ✅ **Static-First**: All content is static (HTML, CSS, JS, assets)
- ✅ **CI/CD**: Automated deployment (GitHub Actions ready)
- ✅ **Accessibility**: WCAG 2.1 AA compliant
- ✅ **Performance**: Lighthouse ≥ 90
- ✅ **Security**: No secrets in code, prepared for HTTPS & CSP
- ✅ **Simplicity**: Minimal dependencies, clean code
- ✅ **Maintainability**: Well-documented, organized structure

## Future Enhancements

- API integration for dynamic course data
- User authentication and enrollment tracking
- Payment integration for course enrollment
- Email notification system
- Analytics and user tracking
- CMS integration for content management
- Multi-language support (i18n)
- Dark mode toggle
- Search and filtering on courses page
- User dashboards and progress tracking

## Contributing

1. Create a feature branch (`git checkout -b feature/feature-name`)
2. Commit your changes (`git commit -m 'Add feature'`)
3. Push to the branch (`git push origin feature/feature-name`)
4. Open a Pull Request

Ensure all tests pass and code quality checks succeed before submitting PR.

## License

MIT License - see LICENSE file for details

## Support

For questions or issues:
- Email: hello@learninghub.com
- GitHub Issues: [Project Issues](https://github.com/yourrepo/issues)

---

**Made with ❤️ by Learning Hub Academy**
