import http from "node:http";
import { sendResponse } from "./utils/sendResponse.js";
import { countLCM } from "./utils/countLCM.js";

const PORT = process.env.PORT || 8000;

const server = http.createServer((req, res) => {
  try {
    const urlObj = new URL(req.url, `http://${req.headers.host}`);
    const queryObj = Object.fromEntries(urlObj.searchParams);

    if (urlObj.pathname === "/api/fedor_trishkin_gmail_com") {
      if (req.method === "GET") {
        const x = queryObj.x;
        const y = queryObj.y;

        const naturalNumRegExp = /^[1-9]\d*$/;

        if (naturalNumRegExp.test(x) && naturalNumRegExp.test(y)) {
          const convertedX = BigInt(x);
          const convertedY = BigInt(y);
          const LCM = countLCM(convertedX, convertedY).toString();
          sendResponse(res, 200, "text/plain", LCM);
        } else {
          sendResponse(res, 200, "text/plain", "NaN");
        }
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
  } catch (err) {
    console.log(err);
    sendResponse(
      res,
      500,
      "text/plain",
      `Error: Something went wrong. Please try again.`,
    );
  }
});

server.listen(PORT, () => console.log(`Server is running at ${PORT}`));
