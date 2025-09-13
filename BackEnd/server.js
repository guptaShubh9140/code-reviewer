require("dotenv").config();
const express = require("express");
const cors = require("cors");
const aiRoutes = require("./src/routes/ai.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/ai", aiRoutes);

app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).send("Internal Server Error");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
