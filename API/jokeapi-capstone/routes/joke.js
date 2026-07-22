import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/joke", async (req, res) => {
  // Treat a whitespace-only name the same as an empty one — .trim() catches both.
  const name = (req.body.name || "").trim();

  if (!name) {
    return res.render("index", { error: "Please enter your name so we know who the joke's for!" });
  }

  try {
    // "safe-mode" is a bare flag (no value) that tells JokeAPI to filter out
    // nsfw/racist/sexist/religious/political/explicit jokes for us server-side.
    const response = await axios.get("https://v2.jokeapi.dev/joke/Any?safe-mode");
    const jokeData = response.data;

    // JokeAPI signals its own failures (e.g. bad params) with `error: true` on a
    // 200 response rather than an HTTP error status, so we check for it explicitly
    // and let the catch block below handle it the same way as a network failure.
    if (jokeData.error) {
      throw new Error(jokeData.message || "JokeAPI returned an error");
    }

    res.render("result", { name, jokeData });
  } catch (error) {
    // Catches both network failures (JokeAPI unreachable) and non-2xx responses,
    // so one request failing here never crashes the server for other requests.
    console.error("Joke fetch failed:", error.message || error);
    // 500 = the failure is on the server side (couldn't reach/parse JokeAPI),
    // not the client's fault, so it's distinct from a 4xx validation error.
    res.status(500).render("error", { message: "Unable to fetch joke from JokeAPI." });
  }
});

export default router;
