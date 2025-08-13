const express = require("express");
const router = express.Router();
const openTermDeposit = require('../data/OpenTermDeposit.json')

router.get("/", (req, res) => {
  res.json(openTermDeposit);
});

module.exports = router;
