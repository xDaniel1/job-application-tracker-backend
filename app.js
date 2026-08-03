require("dotenv").config({ quiet: true });
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { db } = require("./models");
const applicationsRouter = require("./routes/applications");

const app = express();
const PORT = process.env.PORT || 3000;

// Read from CLIENT_URL instead of hardcoding it, so deployment is just an env
// variable change, not a code change.
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(morgan("dev"));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/applications", applicationsRouter);

// Anything that didn't match a route above lands here — JSON, not an HTML page.
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// 4 params is how Express knows this is an error handler.
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Internal server error" });
});

// db.sync() has to finish before the server starts accepting requests,
// or a request could arrive before the table exists.
async function startApp() {
  await db.sync();
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

startApp();
