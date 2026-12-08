# ShiftTrack

## Project Description

Our project is a web application called ShiftTrack, created for our INFR3120 Web and Scripting Programming group project at Ontario Tech University. The website was designed to help employees keep track of their work shifts and verify their work hours and pay.

The website allows users to enter their shift date, start time, end time and hourly wage. The information is stored in a MongoDB database and can be viewed on the shift history page.

For our second release, we added user registration, login, logout, protected routes and the ability to update and delete shifts. Users can manage their own shifts without accessing another user's records.

## Website Pages

1. Home

The home page provides an introduction to ShiftTrack and allows users to navigate through the website.

2. Register

The registration page allows new users to create an account. User information is stored in MongoDB, and passwords are hashed before being saved.

3. Login

The login page allows registered users to access their accounts using their username and password.

4. Add Shift

The add shift page allows users to enter their shift date, start time, end time and hourly wage.

5. Shift History

The shift history page displays the user's saved shifts and allows them to update or delete their records.

## Technologies Used

- HTML and CSS
- JavaScript
- TypeScript
- Angular
- Node.js
- Express
- EJS
- MongoDB Atlas
- Mongoose
- Passport.js
- Passport Local
- bcryptjs
- Express Session
- Connect Mongo
- Visual Studio Code
- Git and GitHub
- Render

## Authentication and Security

Passport is used to authenticate users when they log in. Passwords are hashed using bcryptjs before being stored in MongoDB.

Express Session and Connect Mongo are used to manage and store login sessions.

Protected routes prevent users who are not logged in from accessing or modifying shift records. Each shift is connected to its owner's account to prevent other users from modifying it.

Environment variables are used to keep database credentials and session secrets private.

## Backend API Routes

- POST /users/register - Registers a new user
- POST /users/login - Logs a user in
- POST /users/logout - Logs a user out
- GET /users/status - Checks login status
- GET /api/shifts - Retrieves saved shifts
- POST /api/shifts - Creates a new shift
- PUT /api/shifts/:id - Updates a shift
- DELETE /api/shifts/:id - Deletes a shift

## Database and Cloud Deployment

MongoDB Atlas is used to store user accounts, shift records and login sessions.

The frontend is developed using Angular, and the backend is developed using Node.js and Express.

Render is the selected cloud hosting platform for the final release. Final deployment and integration testing are in progress.

## Website Testing

The backend was tested locally to confirm that:

- Users can register successfully.
- Duplicate usernames are rejected.
- Passwords are hashed before being saved.
- Registered users can log in and log out.
- Incorrect passwords are rejected.
- Users can create and retrieve shifts.
- Users can update and delete shifts.
- Unauthenticated users cannot modify shifts.
- Users cannot modify another user's shifts.
- Login sessions are stored in MongoDB.

Final frontend integration and cloud deployment testing will be completed before submission.

## Group Member Contributions

### Moh Chowdhury

- MongoDB database configuration
- User registration backend
- Password hashing
- Passport authentication
- Login and logout functionality
- Protected backend routes
- Shift CRUD API development
- User ownership protection
- MongoDB session storage
- Backend dependency security updates
- Backend testing
- Backend deployment preparation

### Arunjan Jeyapalan

- Angular frontend development
- Angular routing
- Homepage and website navigation
- Login and registration interfaces
- Website design and styling
- Frontend authentication integration
- Shift management interfaces
- Frontend integration and deployment

Both members contribute to testing, GitHub updates, documentation and the final video demonstration.

## Code References

### Course Materials

- INFR3120 MEAN Stack Development lecture materials
- INFR3120 MongoDB lecture materials
- INFR3120 MongoDB Cloud Deployment lecture materials
- INFR3120 CRUD Part 1 lecture example
- INFR3120 HTML, CSS and JavaScript lecture materials

### External References

- Express documentation
  https://expressjs.com/

- Mongoose documentation
  https://mongoosejs.com/docs/

- Passport documentation
  https://www.passportjs.org/

- bcryptjs
  https://github.com/dcodeIO/bcrypt.js

- Express Session
  https://github.com/expressjs/session

- Connect Mongo
  https://github.com/jdesboeufs/connect-mongo

- Angular documentation
  https://angular.dev/

- OpenAI ChatGPT
  https://chatgpt.com/

ChatGPT was used to assist with code development,
authentication implementation, debugging, testing
and documentation.


## Live Website

Part 1:
https://shifttrack.onrender.com

Part 2 - Final Release:
https://shifttrack-backend.onrender.com

The Angular frontend and Express backend are hosted
together on Render and connected to MongoDB Atlas.

## GitHub Repository

https://github.com/ArunJey20/INFR3120-Fall26-Project

## Group Members

- Arunjan Jeyapalan
- Moh Chowdhury
