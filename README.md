MediConnect – Doctor Availability & Teleconsultation Platform
Project Overview

MediConnect is a full stack web application that allows patients to check doctor availability, book appointments, and provide feedback. The system includes patient registration, login, appointment booking, doctor management, and feedback system using a Node.js backend and MySQL database.

This platform helps patients connect with doctors easily and manage appointments online.
netlify - https://69c26e90badf044ba1945978--exquisite-meringue-d90e5c.netlify.app/#doctors
Tech Stack Used
Frontend
HTML
CSS
JavaScript
Fetch API
Responsive UI
Backend
Node.js
Express.js
REST API
Database
MySQL (MySQL Workbench)
Tools
VS Code
MySQL Workbench
Node.js
Browser (Chrome/Edge)
Project Features
Patient Module
User Registration
User Login
View Doctors
Check Doctor Availability
Book Appointment
Submit Feedback
Doctor Module
View Appointments
Set Availability (can be extended)
Admin Module (Future Scope)
Add/Edit/Delete Doctors
View All Appointments
View Feedback
Manage Users
Project Folder Structure
Medi-connect1/
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── node_modules/
│
└── README.md
Database Setup (MySQL)
Create Database
CREATE DATABASE medi_connect;
USE medi_connect;
Create Tables
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100),
    password VARCHAR(100)
);

CREATE TABLE doctors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    specialization VARCHAR(100),
    available_days VARCHAR(100),
    available_time VARCHAR(100)
);

CREATE TABLE appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_name VARCHAR(100),
    doctor_name VARCHAR(100),
    appointment_date DATE,
    appointment_time VARCHAR(50),
    status VARCHAR(50)
);

CREATE TABLE feedback (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_name VARCHAR(100),
    message TEXT
);
Backend Setup (Node.js)
Install Dependencies

Open terminal inside backend folder:

npm install express mysql2 cors
Run Server
node server.js

Server runs on:

http://localhost:3000
API Endpoints
Method	Endpoint	Description
GET	/	Test server
POST	/register	Register user
POST	/login	Login user
GET	/doctors	Get doctor list
POST	/appointment	Book appointment
POST	/feedback	Submit feedback
How to Run the Project
Step 1 – Start MySQL

Open MySQL Workbench and start database.

Step 2 – Run Backend
cd backend
node server.js
Step 3 – Open Frontend

Open:

index.html
Step 4 – Use the System
Register user
Login
View doctors
Book appointment
Submit feedback
System Architecture
Frontend (HTML, CSS, JS)
        ↓
Fetch API Requests
        ↓
Node.js Express Backend
        ↓
MySQL Database
Future Enhancements
Video consultation using WebRTC
Online payment integration
Email/SMS notifications
Prescription upload/download
Admin dashboard
Chat system between doctor and patient
AI chatbot for basic medical queries
