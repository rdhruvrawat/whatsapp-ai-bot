require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("WhatsApp AI Bot Running");
});

app.post("/webhook", async (req, res) => {
  try {
    console.log("Incoming Message:", req.body);

    res.status(200).json({
      success: true,
      message: "Webhook received"
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});