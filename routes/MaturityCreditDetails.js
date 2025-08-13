const express = require("express");
const router = express.Router();
const maturityCreditDetails = require('../data/MaturityCreditDetails.json')

router.get("/", (req, res) => {
  res.json(maturityCreditDetails);
});

module.exports = router;
