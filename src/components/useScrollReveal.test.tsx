import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { useScrollReveal } from './useScrollReveal';

function Example({ pathname = '/' }: { pathname?: string }) {
  useScrollReveal(pathname);
  return (
    <main id="main">
      <article data-scroll-reveal>Konten fitur</article>
    </main>
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function mockMotion(reducedMotion: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({
      matches: reducedMotion,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
  );
}

it('keeps content visible without IntersectionObserver', () => {
  mockMotion(false);
  vi.stubGlobal('IntersectionObserver', undefined);
  render(<Example />);
  expect(screen.getByText('Konten fitur')).toBeVisible();
  expect(screen.getByText('Konten fitur')).not.toHaveClass('scroll-revealed');
});

it('shows content without animation when reduced motion is requested', () => {
  mockMotion(true);
  const observer = vi.fn();
  vi.stubGlobal('IntersectionObserver', observer);
  render(<Example />);
  expect(screen.getByText('Konten fitur')).toBeVisible();
  expect(observer).not.toHaveBeenCalled();
});

it('reveals on entry and stops observing revealed items across route changes', () => {
  mockMotion(false);
  let notify: IntersectionObserverCallback;
  const observe = vi.fn();
  const unobserve = vi.fn();
  const disconnect = vi.fn();
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: IntersectionObserverCallback) {
        notify = callback;
      }
      observe = observe;
      unobserve = unobserve;
      disconnect = disconnect;
    }
  );
  const { rerender, unmount } = render(<Example />);
  const item = screen.getByText('Konten fitur');
  const entry: IntersectionObserverEntry = {
    target: item,
    isIntersecting: false,
    boundingClientRect: item.getBoundingClientRect(),
    intersectionRect: item.getBoundingClientRect(),
    intersectionRatio: 0,
    rootBounds: null,
    time: 0,
  };
  expect(item).toBeVisible();
  notify!([entry], {} as IntersectionObserver);
  expect(item).not.toHaveClass('scroll-revealed');
  notify!([{ ...entry, isIntersecting: true, intersectionRatio: 1 }], {} as IntersectionObserver);
  expect(item).toHaveClass('scroll-revealed');
  expect(unobserve).toHaveBeenCalledWith(item);
  observe.mockClear();
  rerender(<Example pathname="/fitur" />);
  expect(observe).not.toHaveBeenCalled();
  unmount();
  expect(disconnect).toHaveBeenCalled();
});
