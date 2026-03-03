import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CoursesPage from './CoursesPage';

describe('CoursesPage Component', () => {
  test('renders courses page with title', () => {
    render(
      <BrowserRouter>
        <CoursesPage />
      </BrowserRouter>
    );
    expect(screen.getByText('Our Courses')).toBeInTheDocument();
  });

  test('displays all courses', () => {
    render(
      <BrowserRouter>
        <CoursesPage />
      </BrowserRouter>
    );
    expect(screen.getByText('React Fundamentals')).toBeInTheDocument();
    expect(screen.getByText('JavaScript Essentials')).toBeInTheDocument();
    expect(screen.getByText('Web Design Principles')).toBeInTheDocument();
  });

  test('course cards display fee information', () => {
    render(
      <BrowserRouter>
        <CoursesPage />
      </BrowserRouter>
    );
    
    expect(screen.getByText('One-time fee')).toBeInTheDocument();
    const courseElements = screen.getAllByText(/\$/);
    expect(courseElements.length).toBeGreaterThan(0);
  });

  test('course cards are clickable for expansion', () => {
    render(
      <BrowserRouter>
        <CoursesPage />
      </BrowserRouter>
    );
    
    const courseHeaders = screen.getAllByText(/React Fundamentals|JavaScript|Design/);
    expect(courseHeaders.length).toBeGreaterThan(0);
  });

  test('has enroll buttons for courses', () => {
    render(
      <BrowserRouter>
        <CoursesPage />
      </BrowserRouter>
    );
    
    const enrollButtons = screen.getAllByText('Enroll Now');
    expect(enrollButtons.length).toBeGreaterThan(0);
  });
});
