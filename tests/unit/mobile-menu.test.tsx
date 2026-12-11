import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, afterEach, expect, it, vi } from 'vitest';
import { MobileMenu } from '@/components/navigation/MobileMenu';

const addListener = vi.fn();
const removeListener = vi.fn();
const media = {
  matches: false,
  addEventListener: addListener,
  removeEventListener: removeListener,
};

beforeEach(() => {
  media.matches = false;
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => media),
  );
});

it('restores visible header focus even if the browser clears activeElement before a resize callback', () => {
  const { container } = render(
    <header>
      <a className="header-brand" href="/">
        الشعار
      </a>
      <MobileMenu>
        <a href="#target">الرئيسية</a>
      </MobileMenu>
    </header>,
  );
  const details = container.querySelector('details')!;
  const summary = container.querySelector('summary')!;
  details.open = true;
  summary.focus();
  summary.blur();
  expect(document.activeElement).toBe(document.body);
  media.matches = true;
  const resize = addListener.mock.calls[0]?.[1] as () => void;
  act(resize);
  expect(details.open).toBe(false);
  expect(screen.getByRole('link', { name: 'الشعار' })).toHaveFocus();
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it('uses a native disclosure, closes on Escape and restores focus', () => {
  const { container } = render(
    <MobileMenu>
      <a href="/">الرئيسية</a>
    </MobileMenu>,
  );
  const summary = screen.getByText('القائمة').closest('summary')!;
  const details = container.querySelector('details')!;
  fireEvent.click(summary);
  expect(details.open).toBe(true);
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(details.open).toBe(false);
  expect(summary).toHaveFocus();
});

it('closes on outside pointer input and removes its media listener on unmount', () => {
  const { container, unmount } = render(
    <MobileMenu>
      <a href="/">الرئيسية</a>
    </MobileMenu>,
  );
  const details = container.querySelector('details')!;
  details.open = true;
  fireEvent.pointerDown(document.body);
  expect(details.open).toBe(false);
  expect(addListener).toHaveBeenCalledWith('change', expect.any(Function));
  unmount();
  expect(removeListener).toHaveBeenCalledWith('change', expect.any(Function));
});

it('closes when keyboard focus leaves the nonmodal disclosure', () => {
  const { container } = render(
    <>
      <MobileMenu>
        <a href="#target">الرئيسية</a>
      </MobileMenu>
      <button>المحتوى</button>
    </>,
  );
  const details = container.querySelector('details')!;
  details.open = true;
  fireEvent.blur(details, { relatedTarget: screen.getByRole('button', { name: 'المحتوى' }) });
  expect(details.open).toBe(false);
});
