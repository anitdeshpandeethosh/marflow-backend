import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ origin: "*", methods: ["GET"] }));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(3001, () => {
  console.log("✅ Backend running (health-only)");
});
