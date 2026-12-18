import http from "node:http";

const PORT = 8000;

const server = http.createServer(async (req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host}`);

  const queryObj = Object.fromEntries(urlObj.searchParams);

  console.log(queryObj);

  if (req.url.startsWith("/api/fedor_trishkin_gmail_com")) {
    if (req.method === "GET") {
      try {
        // Здесь будет код с логикий подсчёта НОК
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/plain");
        res.end("123");
      } catch (err) {
        console.log(err);
      }
    } else {
      console.error("Error: wrong endpoint");
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/plain");
      res.end("Error: page not found");
    }
  } else {
    console.error("Error: wrong endpoint"); /* Повтор надо оптимизировать */
    res.statusCode = 404;
    res.setHeader("Content-Type", "text/plain");
    res.end("Error: page not found");
  }
});

server.listen(PORT, () => console.log(`Server is running at ${PORT}`));
