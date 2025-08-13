const express = require("express");
const router = express.Router();
const fixedDepositSummary = require('../data/FixedDepositSummary.json')

router.get("/", (req, res) => {
  res.json(fixedDepositSummary);
});

module.exports = router;
