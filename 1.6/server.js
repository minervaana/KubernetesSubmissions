const http = require("http");
const fs = require("fs");
const path = require("path")
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/") {
      const filePath = path.join(__dirname, "public", "server.html");

      fs.readFile(filePath, (err, data) => {
        if (err) {
          res.writeHead(500)
          res.end("Internal server error")
          return;
        }

        res.writeHead(200, {
          "Content-Type": "text/html"
        });

        res.end(data);
      });
 
    } else {
      res.writeHead(404);
      res.end("Not found");
    }
  });

server.listen(PORT, () => {
  console.log(`Server started in port ${PORT}`);
});