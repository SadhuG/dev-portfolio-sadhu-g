import "@testing-library/jest-dom/vitest";

// jsdom has no IntersectionObserver; the legal contents list uses it to mark the current section.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
globalThis.IntersectionObserver ??=
  NoopObserver as unknown as typeof IntersectionObserver;
// The country-code list (cmdk) measures itself and scrolls the active row into view.
globalThis.ResizeObserver ??= NoopObserver as unknown as typeof ResizeObserver;
Element.prototype.scrollIntoView ??= function () {};
