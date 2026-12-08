var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');

// Imports session and authentication packages
var session = require('express-session');
var mongoStore = require('connect-mongo');
var MongoStore = mongoStore.default || mongoStore.MongoStore || mongoStore;
var passport = require('./config/passport');

// Load environment variables
require('dotenv').config();

// Import the MongoDB connection function
var connectDB = require('./config/db');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// Checks if the application is deployed
var isProduction = process.env.NODE_ENV === 'production';

if (isProduction) {
    app.set('trust proxy', 1);
}

// Allows Angular to communicate with the backend
app.use(cors({
    origin: [
        'https://shifttrack-frontend.onrender.com',
        'http://localhost:4200'
    ],
    credentials: true
}));

// Connect ShiftTrack to MongoDB Atlas
connectDB();

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Rejects requests from untrusted websites that modify data
app.use(function(req, res, next) {
    var origin = req.get('Origin');

    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
        if (origin &&
            origin !== 'https://shifttrack-frontend.onrender.com' &&
            origin !== 'https://shifttrack-backend.onrender.com' &&
            origin !== 'http://localhost:4200' &&
            origin !== 'http://localhost:3000') {
            return res.status(403).json({
                message: 'Origin not allowed'
            });
        }
    }

    next();
});

// Location of the compiled Angular website
var angularPath = path.join(__dirname, 'frontend', 'dist', 'frontend', 'browser');

app.use(express.static(angularPath));
app.use(express.static(path.join(__dirname, 'public')));

// Configures the user session
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    // Stores login sessions in MongoDB
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI,
        collectionName: 'sessions'
    }),

    cookie: {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'none' : 'lax',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Initializes Passport authentication
app.use(passport.initialize());
app.use(passport.session());

// User authentication routes
app.use('/users', usersRouter);

// Serves Angular website pages
app.get(['/', '/login', '/register', '/add-shift', '/shift-history'], function(req, res, next) {
    res.sendFile(path.join(angularPath, 'index.html'), function(err) {
        if (err) {
            next();
        }
    });
});

// Application routes
app.use('/', indexRouter);

// Catch 404 errors
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error = req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;