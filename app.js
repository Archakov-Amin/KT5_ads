import express from "express";
import path from "path";
import fileUpload from "express-fileupload";
import { fileURLToPath } from "url";

import userRoutes from "./src/routes/userRoutes.js";
import adsRoutes from "./src/routes/adsRoutes.js";
import categoryRoutes from "./src/routes/categoryRoutes.js";
import connectDB from "./src/config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 7000;

const app = express();
app.use(express.json());
app.use(fileUpload({}));
app.use("/uploads", express.static(path.resolve(__dirname, "uploads")));

connectDB()

app.use("/api", userRoutes);
app.use("/api", adsRoutes);
app.use("/api", categoryRoutes);

app.listen(PORT, () => {
    console.log("Сервер успешно запущен на порту: " + PORT);
});