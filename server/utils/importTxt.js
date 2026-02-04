require('dotenv').config();
const fs = require('fs');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Word = require('../models/Word');

// 1. Read the file
const importData = async () => {
    await connectDB();

    try {
        // Read file synchronously (simplest for scripts)
        const fileContent = fs.readFileSync(`${__dirname}/../data/guesses.txt`, 'utf-8');
        
        // 2. Process the text
        // Split by newline, trim whitespace, remove empty lines, force Uppercase
        const wordsArray = fileContent
            .split(/\r?\n/)             // Split by new line (handles Windows \r\n and Unix \n)
            .map(w => w.trim().toUpperCase()) 
            .filter(w => w.length === 5); // Ensure only 5-letter words get in

        // 3. Format for Mongoose
        // We add a flag 'isSolution: false' to distinguish these from the daily answers
        const wordDocuments = wordsArray.map(word => ({
            word: word,
            isSolution: false
        }));

        console.log(`Found ${wordDocuments.length} words. Uploading...`);

        // 4. Bulk Insert
        // 'ordered: false' prevents the script from stopping if it hits one duplicate
        await Word.insertMany(wordDocuments, { ordered: false });

        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        // If error is code 11000, it's just a duplicate key error, which we can often ignore in bulk imports
        if (error.code === 11000) {
            console.log('Import finished with some duplicates skipped.');
            process.exit();
        } else {
            console.error('Error importing data:', error);
            process.exit(1);
        }
    }
};

importData();