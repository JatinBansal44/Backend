const express = require("express");
const router = express.Router();
const maturityAction = require('../data/MaturityAction.json')

router.get("/", (req, res) => {
  res.json(maturityAction);
});

module.exports = router;
