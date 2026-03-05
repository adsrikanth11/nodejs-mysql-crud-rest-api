import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("🚀 Server started successfully", {
    url: `http://localhost:${PORT}`,
    env: process.env.NODE_ENV || "development",
    pid: process.pid,
    node: process.version,
  });
});
