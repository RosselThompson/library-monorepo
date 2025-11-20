import http from "http";
import dotenv from "dotenv";
import { router } from "./router";

dotenv.config();

const PORT = process.env.PORT || 5000;
const server = http.createServer(router);

server.listen(PORT, () => {
  console.log(`Library API running on http://localhost:${PORT}`);
});
