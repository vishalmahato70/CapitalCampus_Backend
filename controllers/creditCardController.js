const CreditCard = require('../models/CreditCard');

exports.getAllCards = async (req, res) => {
  try {
    const cards = await CreditCard.find();
    res.json(cards);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};


exports.getCardById = async (req, res) => {
  try {
    // URL se cardId nikalein
    const cardId = req.params.cardId;
    const card = await CreditCard.findOne({ id: cardId });

    if (!card) {
      return res.status(404).json({ message: 'Card not found' });
    }

    res.json(card);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getCardsForCompare = async (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids)) {
      return res.status(400).json({ message: 'Card IDs must be an array.' });
    }

    // Use the $in operator to find all documents where the 'id' is in the provided array
    const cards = await CreditCard.find({ id: { $in: ids } });

    res.json(cards);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};