# Airbnb
Property Listing Web App 🏡

A full-stack web application for managing property listings. Users can create, view, update, and delete property listings. The app features authentication, input validation, and a clean, user-friendly interface.

Features

User Authentication: Login system using Passport.js to protect routes.

CRUD Operations: Users can create, read, update, and delete property listings.

Input Validation: All property data is validated with Joi to ensure correctness.

Flash Messages: Friendly success and error messages for better UX.

EJS Templating: Server-side rendered views with EJS.

Middleware Protection: Routes are protected to ensure only logged-in users can add or modify listings.

Tech Stack

Backend: Node.js, Express.js

Database: MongoDB with Mongoose

Templating: EJS

Authentication: Passport.js (local strategy)

Validation: Joi

Session Management: Express-session & connect-flash
