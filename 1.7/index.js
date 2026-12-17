const http = require("http");
const PORT = process.env.PORT || 3000;

const generateString = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let randomString = ''
    const length = 30

    for (let i = 0; i < length; i++) {
    randomString += chars.charAt(Math.floor(Math.random() * chars.length))
    }

    return randomString;

};

const randomString = generateString();
let timestamp = new Date().toISOString();

const logStatus = () => {
    timestamp = new Date().toISOString();
    console.log(timestamp + ": " + randomString);

};

logStatus();
setInterval(logStatus, 5000);

const server = http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/status") {
        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            timestamp,
            randomString
        }));
    } else {
        res.writeHead(404);
        res.end("Not found");
    }
});

server.listen(PORT, () => {
    console.log(`Server started in port ${PORT}`);
});