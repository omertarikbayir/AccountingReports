import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders dashboard title', () => {
  render(<App />);
  expect(screen.getByText(/Accounting Reports/i)).toBeInTheDocument();
});

test('shows currency selector', () => {
  render(<App />);
  expect(screen.getByDisplayValue('USD')).toBeInTheDocument();
});
