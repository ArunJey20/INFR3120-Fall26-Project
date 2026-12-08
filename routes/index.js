var express = require('express');
var router = express.Router();

var mongoose = require('mongoose');

// Gets the Shift model to save work shifts
var Shift = mongoose.model('Shift');

// Checks if the user is logged in
function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }

    res.status(401).json({
        message: 'Please log in first'
    });
}

// Checks if the shift information is valid
function validShift(body) {
    return typeof body.shiftDate === 'string' &&
        body.shiftDate.trim() !== '' &&
        typeof body.startTime === 'string' &&
        body.startTime.trim() !== '' &&
        typeof body.endTime === 'string' &&
        body.endTime.trim() !== '' &&
        body.hourlyWage !== '' &&
        body.hourlyWage != null &&
        Number.isFinite(Number(body.hourlyWage)) &&
        Number(body.hourlyWage) >= 0;
}

/* GET home page. */
router.get('/', function(req, res, next) {
    res.render('index', { title: 'Express' });
});

/* GET add shift page. */
router.get('/add-shift', isLoggedIn, function(req, res, next) {
    res.render('add-shift', { title: 'Add Shift' });
});

/* Handles the submitted add shift form */
router.post('/add-shift', isLoggedIn, function(req, res, next) {

    if (!validShift(req.body)) {
        return res.status(400).json({
            message: 'Invalid shift information'
        });
    }

    // Creates a new shift using the form information
    var newShift = new Shift({
        shiftDate: req.body.shiftDate,
        startTime: req.body.startTime,
        endTime: req.body.endTime,
        hourlyWage: req.body.hourlyWage,
        user: req.user._id
    });

    // Saves the shift to MongoDB
    newShift.save()
        .then(function() {
            console.log('Shift saved successfully');
            res.redirect('/add-shift');
        })
        .catch(function(err) {
            next(err);
        });
});

/* GET shift history page. */
router.get('/shift-history', isLoggedIn, function(req, res, next) {

    // Retrieves shifts belonging to the logged-in user
    Shift.find({ user: req.user._id })
        .then(function(shifts) {
            res.render('shift-history', {
                title: 'Shift History',
                shifts: shifts
            });
        })
        .catch(function(err) {
            next(err);
        });
});

// Gets saved shifts for Angular
router.get('/api/shifts', isLoggedIn, async function(req, res) {
    try {
        var shifts = await Shift.find({
            user: req.user._id
        });

        res.json(shifts);

    } catch (err) {
        res.status(500).json({
            message: 'Error retrieving shifts'
        });
    }
});

// Adds a new shift from Angular
router.post('/api/shifts', isLoggedIn, async function(req, res) {
    try {
        if (!validShift(req.body)) {
            return res.status(400).json({
                message: 'Invalid shift information'
            });
        }

        var newShift = new Shift({
            shiftDate: req.body.shiftDate,
            startTime: req.body.startTime,
            endTime: req.body.endTime,
            hourlyWage: req.body.hourlyWage,
            user: req.user._id
        });

        await newShift.save();

        res.status(201).json({
            message: 'Shift added successfully',
            shift: newShift
        });

    } catch (err) {
        res.status(500).json({
            message: 'Error adding shift'
        });
    }
});

// Updates an existing shift
router.put('/api/shifts/:id', isLoggedIn, async function(req, res) {
    try {
        if (!mongoose.isValidObjectId(req.params.id) ||
            !validShift(req.body)) {
            return res.status(400).json({
                message: 'Invalid shift information'
            });
        }

        var shift = await Shift.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                shiftDate: req.body.shiftDate,
                startTime: req.body.startTime,
                endTime: req.body.endTime,
                hourlyWage: req.body.hourlyWage
            },
            { new: true, runValidators: true }
        );

        if (!shift) {
            return res.status(404).json({
                message: 'Shift not found'
            });
        }

        res.json({
            message: 'Shift updated successfully',
            shift: shift
        });

    } catch (err) {
        res.status(500).json({
            message: 'Error updating shift'
        });
    }
});

// Deletes an existing shift
router.delete('/api/shifts/:id', isLoggedIn, async function(req, res) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: 'Invalid shift ID'
            });
        }

        var shift = await Shift.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!shift) {
            return res.status(404).json({
                message: 'Shift not found'
            });
        }

        res.json({
            message: 'Shift deleted successfully'
        });

    } catch (err) {
        res.status(500).json({
            message: 'Error deleting shift'
        });
    }
});

module.exports = router;
