import { setupWorker } from "msw/browser";
import { h as handlers } from "./handlers.js";
const worker = setupWorker(...handlers);
export {
  worker
};
