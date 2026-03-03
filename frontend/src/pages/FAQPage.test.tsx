import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import FAQPage from './FAQPage';

describe('FAQPage Component', () => {
  test('renders FAQ page with title', () => {
    render(
      <BrowserRouter>
        <FAQPage />
      </BrowserRouter>
    );
    expect(screen.getByText('Frequently Asked Questions')).toBeInTheDocument();
  });

  test('displays all FAQ items', () => {
    render(
      <BrowserRouter>
        <FAQPage />
      </BrowserRouter>
    );
    
    // Check for some common FAQ questions
    const faqItems = screen.getAllByRole('button');
    expect(faqItems.length).toBeGreaterThan(0);
  });

  test('FAQ accordion items are expandable', async () => {
    const user = userEvent.setup();
    render(
      <BrowserRouter>
        <FAQPage />
      </BrowserRouter>
    );
    
    const faqButtons = screen.getAllByRole('button');
    if (faqButtons.length > 0) {
      await user.click(faqButtons[0]);
      // After expansion, we should see FAQ content
      const faqAnswers = screen.getAllByText(/No, most of our courses|Yes, you can|We offer|Our classes|programming experience/i);
      expect(faqAnswers.length).toBeGreaterThan(0);
    }
  });

  test('displays support contact section', () => {
    render(
      <BrowserRouter>
        <FAQPage />
      </BrowserRouter>
    );
    
    expect(screen.getByText(/Didn't find your answer\?/i)).toBeInTheDocument();
  });

  test('has email link for support', () => {
    render(
      <BrowserRouter>
        <FAQPage />
      </BrowserRouter>
    );
    
    const emailLink = screen.getByRole('link', { name: /Contact Support/i });
    expect(emailLink).toBeInTheDocument();
    expect(emailLink).toHaveAttribute('href', expect.stringContaining('mailto'));
  });
});
