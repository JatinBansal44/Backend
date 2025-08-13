const express = require("express");
const router = express.Router();
const paymentSentLink = require('../data/PaymentSentLink.json')

router.get("/", (req, res) => {
  res.json(paymentSentLink);
});

module.exports = router;
