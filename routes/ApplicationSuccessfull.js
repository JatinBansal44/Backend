const express = require("express");
const router = express.Router();
const applcationSuccessfull = require('../data/ApplicationSuccessfull.json')

router.get("/", (req, res) => {
  res.json(applcationSuccessfull);
});

module.exports = router;
