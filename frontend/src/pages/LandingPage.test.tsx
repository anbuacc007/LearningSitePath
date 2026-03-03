import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import LandingPage from './LandingPage';

describe('LandingPage Component', () => {
  test('renders hero section with main heading', () => {
    render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
    expect(screen.getByText('Master Modern Web Development')).toBeInTheDocument();
  });

  test('renders featured courses section', () => {
    render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
    expect(screen.getByText('Featured Courses')).toBeInTheDocument();
  });

  test('displays course cards with information', () => {
    render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
    expect(screen.getByText('React Fundamentals')).toBeInTheDocument();
  });

  test('has call-to-action buttons', () => {
    render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
    const ctaButtons = screen.getAllByText(/Explore Courses|View All Courses|Browse Courses Now/i);
    expect(ctaButtons.length).toBeGreaterThan(0);
  });

  test('displays stats section', () => {
    render(
      <BrowserRouter>
        <LandingPage />
      </BrowserRouter>
    );
    expect(screen.getByText('Why Choose Us?')).toBeInTheDocument();
  });
});
