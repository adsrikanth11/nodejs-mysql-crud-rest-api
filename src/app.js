import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json()); // Middleware to parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded bodies
// CORS Configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || false,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  }),
);

// Serve static files from the public directory directly to /products route
app.use(
  "/products",
  express.static(path.join(__dirname, "../public/products")),
);

// Basic route
app.get("/", (req, res) => {
  res
    .status(200)
    .json(new ApiResponse(200, "Simple CRUD API is running", null));
});

// App routes
app.use("/api/products", productRoutes);

// Error Handling Middleware
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
