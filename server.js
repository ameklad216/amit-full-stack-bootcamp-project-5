require("dotenv").config();
const express = require("express");
const axios = require("axios");
const newsRoutes = require("./routes/news");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/favicon.ico", (req, res) => res.redirect("/favicon.svg"));

app.get("/proxy-image", async (req, res) => {
  try {
    const response = await axios.get(req.query.url, {
      responseType: "stream",
    });
    response.data.pipe(res);
  } catch {
    res.status(204).end();
  }
});

app.use("/", newsRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
