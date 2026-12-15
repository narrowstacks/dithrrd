import type {} from '@testing-library/jest-dom/vitest'
import * as matchers from '@testing-library/jest-dom/matchers'
import { expect } from 'vitest'

// Register the matchers here rather than via the side-effect import of
// '@testing-library/jest-dom/vitest': that entry imports 'vitest' without
// declaring it, which bun's isolated global store cannot resolve.
expect.extend(matchers)

// jsdom does not implement ResizeObserver, which react-resizable-panels
// (used by shadcn's `resizable` component) requires at mount time.
class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = globalThis.ResizeObserver ?? (ResizeObserver as any)

// jsdom does not implement Element.getAnimations, which @base-ui/react's
// `scroll-area` component (used by shadcn's `scroll-area`) calls on mount.
if (!Element.prototype.getAnimations) {
  Element.prototype.getAnimations = () => []
}

// jsdom does not implement window.matchMedia, which next-themes' ThemeProvider
// (system-theme detection) calls at mount time.
if (!window.matchMedia) {
  window.matchMedia = (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }) as MediaQueryList
}
