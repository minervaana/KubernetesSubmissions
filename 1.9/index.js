const http = require("http");
const PORT = process.env.PORT || 3000;

let pong = 0;

const server = http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/pingpong") {
        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Pong: " + pong);
        pong += 1;
    } else {
        res.writeHead(404);
        res.end("Not found");
    }
});

server.listen(PORT, () => {
    console.log(`Server started in port ${PORT}`);
});