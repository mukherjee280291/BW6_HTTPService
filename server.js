const express = require("express");
const app = express();

app.use(express.json()); // lets Express read JSON POST bodies

app.get("/", (req, res) => {
  res.send("Hello from my HTTP service!");
});

app.post("/", (req, res) => {
  console.log("Received POST body:", req.body);
  res.json({
    message: "Reply for Requestor",
    received: req.body
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});