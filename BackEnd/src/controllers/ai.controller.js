const generateContent = require('../services/ai.service');

module.exports.getReview = async (req, res) => {
  const code = req.body.code;

  if (!code) {
    return res.status(400).send("Code is required");
  }

  try {
    const response = await generateContent(code);
    res.send(response);
  } catch (err) {
    console.error("Error generating content:", err);
    res.status(500).send("Failed to generate response");
  }
};
