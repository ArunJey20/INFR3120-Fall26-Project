var passport = require('passport');
var LocalStrategy = require('passport-local').Strategy;
var bcrypt = require('bcryptjs');
var User = require('../models/user');

// Checks the username and password when logging in
passport.use(new LocalStrategy(
    async function(username, password, done) {
        try {
            // Finds the user in MongoDB
            var user = await User.findOne({
                username: username.trim()
            });

            if (!user) {
                return done(null, false);
            }

            // Compares the password with the hashed password
            var match = await bcrypt.compare(password, user.password);

            if (!match) {
                return done(null, false);
            }

            return done(null, user);

        } catch (err) {
            return done(err);
        }
    }
));

// Stores the user ID in the session
passport.serializeUser(function(user, done) {
    done(null, user.id);
});

// Finds the logged-in user using their ID
passport.deserializeUser(async function(id, done) {
    try {
        var user = await User.findById(id);
        done(null, user);
    } catch (err) {
        done(err);
    }
});

module.exports = passport;
