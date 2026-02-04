const mongoose = require('mongoose');

const wordSchema = mongoose.Schema({
    word: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        minlength: 5,
        maxlength: 5
    },
    isSolution: {
        type: Boolean,
        default: false
    }
});

module.exports = mongoose.model('Word', wordSchema);