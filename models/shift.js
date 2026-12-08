var mongoose = require('mongoose');
var Schema = mongoose.Schema;

// Defines the information stored for each work shift
var ShiftSchema = new Schema({
    shiftDate: String,
    startTime: String,
    endTime: String,
    hourlyWage: Number,

    // Identifies the user who owns the shift
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
});

// Creates the Shift model for MongoDB
mongoose.model('Shift', ShiftSchema);
