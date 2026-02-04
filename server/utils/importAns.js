require('dotenv').config();
const fs = require('fs');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Word = require('../models/Word');

const importAnswers = async () => {
    await connectDB();

    try {
        // 1. Read the answers file
        const fileContent = fs.readFileSync(`${__dirname}/../data/sol.txt`, 'utf-8');
        
        // 2. Process text
        const wordsArray = fileContent
            .split(/\r?\n/)
            .map(w => w.trim().toUpperCase())
            .filter(w => w.length === 5);

        console.log(`Found ${wordsArray.length} potential answers.`);

        // 3. Prepare Bulk Operations (Upsert)
        // We use 'bulkWrite' instead of 'insertMany' here.
        // WHY? If a word was already uploaded as a "guess", we don't want an error.
        // We want to UPDATE it to be a solution.
        const ops = wordsArray.map(word => ({
            updateOne: {
                filter: { word: word },
                update: { $set: { word: word, isSolution: true } },
                upsert: true // If it doesn't exist, create it. If it does, update it.
            }
        }));

        // 4. Execute
        await Word.bulkWrite(ops);

        console.log('Answers Imported & Marked Successfully!');
        process.exit();
    } catch (error) {
        console.error('Error importing answers:', error);
        process.exit(1);
    }
};

importAnswers();