const express = require("express");
const router = express.Router();

// TEST AI route
router.post("/ask-ai", async (req, res) => {
  try {
    const { prompt } = req.body;

    console.log("Prompt:", prompt);

    // Fake response (for testing)
    const answer = "You said: " + prompt;

    res.json({ answer });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "AI error" });
  }
});

// SAVE route
router.post("/save", async (req, res) => {
  try {
    const { prompt, response } = req.body;

    console.log(prompt, response);

    res.json({ message: "Saved successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Save error" });
  }
});

module.exports = router;