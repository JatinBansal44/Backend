const express = require("express");
const router = express.Router();
const fixedDepositApplication = require('../data/FixedDepositApplication.json')

router.get("/", (req, res) => {
  res.json(fixedDepositApplication);
});

module.exports = router;
