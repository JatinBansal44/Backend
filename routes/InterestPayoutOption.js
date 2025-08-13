const express = require("express");
const router = express.Router();
const intrestPayoutOption = require('../data/InterestPayoutOption.json')

router.get("/", (req, res) => {
  res.json(intrestPayoutOption);
});

module.exports = router;
