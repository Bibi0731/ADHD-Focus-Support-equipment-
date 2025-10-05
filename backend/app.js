import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { initDB } from "./config/db.js";

import sessionRoutes from "./routes/sessionRoutes.js";
import settingsRoutes from "./routes/settingsRoutes.js";
import { setDB as setSessionDB } from "./models/sessionModel.js";
import { setDB as setSettingsDB } from "./models/settingsModel.js";

import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "../frontend")));

let db;
initDB().then(database => {
    db = database;
    setSessionDB(db);
    setSettingsDB(db);
    console.log("✅ Database ready");
});

// 路由
app.use("/api/sessions", sessionRoutes);
app.use("/api/settings", settingsRoutes);

// 启动服务
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
