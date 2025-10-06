const express = require("express");
const axios = require("axios");
const app = express();
const port = 3000;

const functionURL = "https://noisy-shape-876a.ehedgepe.workers.dev";

app.get("/say", async (req, res) => {
  const keyword = req.query.keyword;
  if (!keyword) return res.status(400).send("Missing query parameter: keyword");
  try {
    const r = await axios.get(functionURL, { params: { keyword } });
    const out = typeof r.data === "string" ? r.data : JSON.stringify(r.data);
    res.send(out);
  } catch (e) {
    console.error("Function call failed:", e.message);
    if (e.response) return res.status(e.response.status).send(e.response.data);
    res.status(500).send("Failed to reach function");
  }
});

app.get("/", (_req, res) => res.send("OK. Try /say?keyword=hello"));

app.listen(port, "0.0.0.0", () =>
  console.log(`Server running at http://0.0.0.0:${port}`)
);
