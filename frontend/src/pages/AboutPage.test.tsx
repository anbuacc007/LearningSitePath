import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import AboutPage from './AboutPage';

describe('AboutPage Component', () => {
  test('renders about page with title', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    );
    expect(screen.getByText('Learning Hub Academy')).toBeInTheDocument();
  });

  test('displays organization mission', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    );
    
    expect(screen.getByText('Our Mission')).toBeInTheDocument();
    expect(screen.getByText(/Empower developers/i)).toBeInTheDocument();
  });

  test('displays instructor profiles', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    );
    
    // Check for instructor names
    expect(screen.getByText('Dr. Sarah Johnson')).toBeInTheDocument();
    expect(screen.getByText('Mark Chen')).toBeInTheDocument();
    expect(screen.getByText('Emily Rodriguez')).toBeInTheDocument();
  });

  test('displays core values section', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    );
    
    expect(screen.getByText('Our Values')).toBeInTheDocument();
    expect(screen.getByText(/Excellence|Innovation|Community|Accessibility/i)).toBeInTheDocument();
  });

  test('displays contact section', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    );
    
    expect(screen.getByText('Get In Touch')).toBeInTheDocument();
  });

  test('displays contact information', () => {
    render(
      <BrowserRouter>
        <AboutPage />
      </BrowserRouter>
    );
    
    expect(screen.getByText(/info@learninghub/i)).toBeInTheDocument();
  });
});
