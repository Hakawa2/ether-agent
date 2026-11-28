import { loadInitialDecks } from "./decks.js";
import { createSessionServer } from "./web-session.js";

const port = 4174;
const [delirio, necrolock] = await loadInitialDecks();
const server = createSessionServer([necrolock, delirio]);
server.listen(port, "127.0.0.1", () => {
  console.log(`API da Arena em http://127.0.0.1:${port}`);
});
