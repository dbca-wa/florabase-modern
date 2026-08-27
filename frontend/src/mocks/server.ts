import { setupServer } from "msw/node";
import { handlers } from "./handlers";

// MSW server for the test environment; shares the same handlers as the browser
// worker so tests exercise the real request contract.
export const server = setupServer(...handlers);
