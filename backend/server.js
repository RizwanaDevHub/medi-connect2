const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "rizmu@0424",
  database: "mediconnect"
});

// Register
app.post("/register", (req, res) => {
  const { name, email, password, role } = req.body;
  db.query("INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
    [name,email,password,role],
    (err,result)=>{
      if(err) res.send(err);
      else res.send("User Registered Successfully");
    });
});

// Login
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email=? AND password=?",
    [email,password],
    (err,result)=>{
      if(err) res.send(err);
      else res.json(result);
    });
});

// Appointment
app.post("/appointment", (req, res) => {
  const { patient_name, doctor_name, date, time } = req.body;
  db.query("INSERT INTO appointments (patient_name,doctor_name,date,time) VALUES (?,?,?,?)",
    [patient_name,doctor_name,date,time],
    (err,result)=>{
      if(err) res.send(err);
      else res.send("Appointment Booked");
    });
});

// Feedback
app.post("/feedback", (req, res) => {
  const { patient_name, doctor_name, rating, comment } = req.body;
  db.query("INSERT INTO feedback (patient_name,doctor_name,rating,comment) VALUES (?,?,?,?)",
    [patient_name,doctor_name,rating,comment],
    (err,result)=>{
      if(err) res.send(err);
      else res.send("Feedback Submitted");
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));