const express = require("express");
const app = express();

const PORT = 5000;

app.use((req, res, next) => {
  console.log(`Request: ${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
  res.send("<h1>🚀 Hello Server Running!</h1>");
});

app.get("/about", (req, res) => {
  res.send("<h2>About Page</h2><p>This is my Node server.</p>");
});

app.get("/contact", (req, res) => {
  res.send("<h2>Contact Page</h2><p>Email: deepthi@example.com</p>");
});

app.get("/time", (req, res) => {
  res.send(`<h2>Time: ${new Date().toLocaleString()}</h2>`);
});

app.get("/api", (req, res) => {
  res.json({ message: "Hello API", status: "Success" });
});

app.use((req, res) => {
  res.status(404).send("<h2>404 - Not Found</h2>");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});