import http from "node:http";
import { sendResponse } from "./utils/sendResponse.js";
import { countLCM } from "./utils/countLCM.js";

const PORT = process.env.PORT || 8000;

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host}`);

  const queryObj = Object.fromEntries(urlObj.searchParams);

  if (urlObj.pathname === "/api/fedor_trishkin_gmail_com") {
    if (req.method === "GET") {
      const x = queryObj.x;
      const y = queryObj.y;
      const LCM = JSON.stringify(countLCM(x, y));
      sendResponse(res, 200, "text/plain", LCM);
    } else if (req.method !== "GET") {
      sendResponse(res, 405, "text/plain", "Error: Method not allowed");
    } else {
      sendResponse(
        res,
        404,
        "text/plain",
        "Error: Page not found, wrong endpoint is used",
      );
    }
  } else {
    sendResponse(res, 404, "text/plain", "Error: page not found");
  }
});

server.listen(PORT, () => console.log(`Server is running at ${PORT}`));
