const express = require("express");
const router = express.Router();

// GET /api/notifications - abhi ke liye khaali list
router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Notifications API working",
    data: []
  });
});

module.exports = router;



