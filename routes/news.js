const express = require("express");
const axios = require("axios");
const router = express.Router();

const API_URL = "https://newsapi.org/v2/top-headlines";
const API_KEY = process.env.API_KEY;

router.get("/", async (req, res) => {
  const query = req.query.q;

  try {
    const params = {
      apiKey: API_KEY,
      pageSize: 30,
      country: "us",
      language: "en"
    };

    if (query) {
      params.q = query;
    }

    const response = await axios.get(API_URL, { params });
    const articles = response.data.articles;

    res.render("index", { articles, query: query || "" });
  } catch (err) {
    const errorMsg =
      err.response?.data?.message ||
      err.message ||
      "Failed to fetch news. Please try again later.";

    if (err.response?.status === 401) {
      errorMsg =
        'Invalid API key. Copy <code>.env.example</code> to <code>.env</code> and add a valid key from <a href="https://newsapi.org/register" target="_blank">NewsAPI.org</a>.';
    }

    res.render("error", { message: errorMsg });
  }
});

module.exports = router;
