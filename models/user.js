// Imports Mongoose
var mongoose = require('mongoose');

// Defines the information stored for each user
var userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
});

// Creates the User model
module.exports = mongoose.model('User', userSchema);
