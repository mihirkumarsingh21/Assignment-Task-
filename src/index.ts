import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { connectToDatabase } from "./db/db.js";
import cookieParser from "cookie-parser";

import authRoute from "./routes/auth.route.js";
import drawRoute from "./routes/draw.route.js";
import scoreRoute from "./routes/score.route.js";
import dashboardRoute from "./routes/dashboard.route.js";
import charityRoute from "./routes/charity.route.js";



const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/draw", drawRoute);
app.use("/api/v1/score", scoreRoute);
app.use("/api/v1/dashboard", dashboardRoute);
app.use("/api/v1/charity", charityRoute);






const port = process.env.PORT || 3000;

let server: ReturnType<typeof app.listen> | null = null;
const startServer = async () => {
  try {
    await connectToDatabase();
    server = app.listen(port, () => {
      console.log(`Server running at http://localhost:${port} `);
    });
  } catch (err) {
    console.error("Startup failed:", err);
    process.exit(1);
  }
};

startServer();