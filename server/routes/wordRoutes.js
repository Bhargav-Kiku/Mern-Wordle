const express = require('express');
const router = express.Router();
const Word = require('../models/Word.js')

router.post('/check', async (req, res) => {
    try {
        const { guess } = req.body;
        if (!guess) return res.status(400).json({ message: 'No guess provided' });
        const foundWord = await Word.findOne({ word: guess.toUpperCase() });
        res.json({ isValid: !!foundWord });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/random', async (req, res) => {
    try {
        const randomWord = await Word.aggregate([
            { $match: { isSolution: true } },
            { $sample: { size: 1 } }
        ])
        if (!randomWord.length) {
            return res.status(404).json({ message: 'No solution words found' });
        }
        res.json({ word: randomWord[0].word });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;