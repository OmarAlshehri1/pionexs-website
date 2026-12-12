import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import ErrorPage from '@/app/error';
it('offers native Arabic recovery without exposing exception details', () => {
  const retry = vi.fn();
  render(<ErrorPage error={new Error('secret internal failure')} retry={retry} />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('تعذّر عرض الصفحة');
  expect(screen.queryByText(/secret/)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'المحاولة مرة أخرى' }));
  expect(retry).toHaveBeenCalledOnce();
  expect(screen.getByRole('link', { name: 'تواصل معنا' })).toHaveAttribute('href', '/contact/');
});
