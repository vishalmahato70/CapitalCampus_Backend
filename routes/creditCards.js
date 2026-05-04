const express = require('express');
const router = express.Router();
const CreditCard = require("../models/CreditCard");
const { getAllCards, getCardById, getCardsForCompare } = require('../controllers/creditCardController');

router.get('/', getAllCards);
router.get('/:cardId', getCardById);
router.post('/compare', getCardsForCompare);

router.get("/:id", async (req, res) => {
  try {
    const card = await CreditCard.findOne({ _id: req.params.id }); 
    if (!card) return res.status(404).json({ message: "Card not found" });
    res.json(card);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;