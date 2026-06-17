import "@testing-library/jest-dom";

class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

global.ResizeObserver = ResizeObserver;

const originalConsoleError = console.error;

console.error = (...args) => {
  const message = args[0];
  if (
    typeof message === "string" &&
    (message.includes("The tag <g> is unrecognized in this browser") ||
      message.includes("not wrapped in act"))
  ) {
    return;
  }
  originalConsoleError(...args);
};
