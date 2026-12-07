var express = require('express');
var router = express.Router();
var bcrypt = require('bcryptjs');
var User = require('../models/user');
var passport = require('passport');

// Registers a new user
router.post('/register', async function(req, res) {
    try {
        var username = req.body.username;
        var password = req.body.password;

        // Checks if the information is valid
        if (typeof username !== 'string' ||
            typeof password !== 'string' ||
            !username.trim() || password.length < 8 ||
            bcrypt.truncates(password)) {
            return res.status(400).json({
                message: 'Invalid username or password'
            });
        }

        username = username.trim();

        // Checks if the username already exists
        var existingUser = await User.findOne({
            username: username
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'Username already exists'
            });
        }

        // Hashes the user's password
        var hashedPassword = await bcrypt.hash(password, 10);

        // Creates a new user
        var newUser = new User({
            username: username,
            password: hashedPassword
        });

        // Saves the user to MongoDB
        await newUser.save();

        res.status(201).json({
            message: 'Registration successful'
        });

    } catch (err) {
        if (err.code === 11000) {
            return res.status(400).json({
                message: 'Username already exists'
            });
        }

        res.status(500).json({
            message: 'Registration failed'
        });
    }
});

// Logs the user into ShiftTrack
router.post('/login', function(req, res, next) {
    passport.authenticate('local', function(err, user) {
        if (err) {
            return next(err);
        }

        if (!user) {
            return res.status(401).json({
                message: 'Invalid username or password'
            });
        }

        req.logIn(user, function(err) {
            if (err) {
                return next(err);
            }

            res.json({
                message: 'Login successful',
                username: user.username
            });
        });
    })(req, res, next);
});

// Logs the user out of ShiftTrack
router.post('/logout', function(req, res, next) {
    req.logout(function(err) {
        if (err) {
            return next(err);
        }

        res.json({
            message: 'Logout successful'
        });
    });
});

// Checks if the user is logged in
router.get('/status', function(req, res) {
    if (req.isAuthenticated()) {
        res.json({
            loggedIn: true,
            username: req.user.username
        });
    } else {
        res.json({
            loggedIn: false
        });
    }
});

module.exports = router;
