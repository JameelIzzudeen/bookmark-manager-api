import app from "./app.js";
import { checkDbConnection } from "./db/config.js";

const serverPort = process.env.SERVER_LISTENING_PORT;

app.listen(serverPort, async () => {
  console.log(`[APP SERVER] Listen on port ${serverPort}`);
  console.log((await checkDbConnection()) && "[APP SERVER] Database Connected");
});
