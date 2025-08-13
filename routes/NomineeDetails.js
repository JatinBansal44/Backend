const express = require("express");
const router = express.Router();
const nomineeDetails = require('../data/NomineeDetails.json')

router.get("/", (req, res) => {
  res.json(nomineeDetails);
});

module.exports = router;
