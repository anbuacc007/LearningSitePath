import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Layout from './Layout';

describe('Layout Component', () => {
  test('renders header with navigation', () => {
    render(
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    );
    const header = screen.getByRole('banner');
    expect(header).toBeInTheDocument();
  });

  test('renders footer', () => {
    render(
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    );
    const footer = screen.getByRole('contentinfo');
    expect(footer).toBeInTheDocument();
  });

  test('renders main content area', () => {
    render(
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    );
    const main = screen.getByRole('main');
    expect(main).toBeInTheDocument();
  });

  test('navigation links are accessible', () => {
    render(
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    );
    expect(screen.getByText('Home')).toHaveAttribute('href', '/');
    expect(screen.getByText('Courses')).toHaveAttribute('href', '/courses');
    expect(screen.getByText('FAQ')).toHaveAttribute('href', '/faq');
    expect(screen.getByText('About')).toHaveAttribute('href', '/about');
  });
});
