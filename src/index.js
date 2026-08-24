import { Functionals } from "./Functionals.js";
import { Finder } from "./function-finder.js";
import { CONFIG } from "./config.js";

export function initApp() {
  const finderInstance = new Finder(CONFIG.OMDB_API_KEY, CONFIG.BASE_URL);

  const app = new Functionals(finderInstance);
  app.init();
  return app;
}