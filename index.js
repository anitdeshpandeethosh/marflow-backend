// server.js (COMPLETE BACKEND — FIXED)

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();

app.use(cors({ origin: "*", methods: ["GET", "POST"] }));
app.use(express.json());

const N8N_FORM_WEBHOOK =
  "https://marflowai.app.n8n.cloud/webhook/marflow-form-submission";

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/submit-form", async (req, res) => {
  try {
    // 🔑 USE let, NOT const
    let { name, email, company } = req.body;

    if (!name || !email || !company) {
      return res.status(400).json({ error: "Missing fields" });
    }

    // ✅ NORMALIZE ALL THREE (MATCHES VAPI PROMPT)
    name = name.trim().toUpperCase();
    company = company.trim().toUpperCase();
    email = email.trim().toUpperCase();

    await fetch(N8N_FORM_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, company })
    });

    res.json({ success: true });
  } catch (err) {
    console.error("Form submit error:", err);
    res.status(500).json({ error: "Form submission failed" });
  }
});

app.listen(3001, () => {
  console.log("✅ Backend running on http://localhost:3001");
});
