const express = require("express");
const router = express.Router();
const fixedDepositSchemes = require('../data/FixedDepositSchemes.json')

router.get("/", (req, res) => {
  res.json(fixedDepositSchemes);
});

module.exports = router;
