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
