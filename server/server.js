import "dotenv/config";
import http from "http";
import app from "./app.js";
import mongoConnect from "./dal/mongoConnect.js";

async function start() {
    await mongoConnect();

    const server = http.createServer(app);
    const port = process.env.PORT;

    server.listen(port, () => {
        console.log(`Server running on port ${port}`);

    });
}

start().catch((err) => {
    console.error(err);
    process.exit(1);
});