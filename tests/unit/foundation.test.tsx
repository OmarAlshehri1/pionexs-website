import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { SkipLink } from '@/components/layout/SkipLink';
import { ExternalLink } from '@/components/ui/ExternalLink';

it('provides a keyboard-reachable skip link to the actual main landmark target', () => {
  render(
    <>
      <SkipLink />
      <main id="main-content" tabIndex={-1}>
        محتوى المعاينة
      </main>
    </>,
  );
  const link = screen.getByRole('link', { name: 'انتقل إلى المحتوى' });
  expect(link).toHaveAttribute('href', `#${screen.getByRole('main').id}`);
  link.focus();
  expect(link).toHaveFocus();
});

it('renders a safe external link with explicit relationship protections', () => {
  render(<ExternalLink href="https://pionexs.com">الموقع الحالي</ExternalLink>);
  expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer');
  expect(screen.getByRole('link')).toHaveAttribute('href', 'https://pionexs.com/');
});

it('opens explicitly requested external credits in a protected new tab', () => {
  render(
    <ExternalLink href="https://velonweb.com/" newTab>
      VelonWeb
    </ExternalLink>,
  );
  const credit = screen.getByRole('link', { name: 'VelonWeb' });
  expect(credit).toHaveAttribute('target', '_blank');
  expect(credit).toHaveAttribute('rel', 'noopener noreferrer');
});
