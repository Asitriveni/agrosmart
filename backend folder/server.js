// const express = require("express");
// const cors = require("cors");

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Contact Route
// app.post("/contact", (req, res) => {
//     const { name, email, message } = req.body;

//     console.log("New Contact Received:");
//     console.log("Name:", name);
//     console.log("Email:", email);
//     console.log("Message:", message);
//     console.log("---------------------------");

//     res.json({ message: "Thanks! Message Received ✅" });
// });

// // Start Server
// app.listen(5000, () => {
//     console.log("Server running on port 5000 🚀");
// });
// // Feedback Route
// app.post("/feedback", (req, res) => {
//     const { name, experience, rating } = req.body;

//     console.log("New Feedback Received:");
//     console.log("Name:", name);
//     console.log("Experience:", experience);
//     console.log("Rating:", rating);
//     console.log("============================");

//     res.json({ message: "Feedback Submitted Successfully ⭐" });
// });


const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

/* ---------------- DATABASE CONNECTION ---------------- */

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "sirisha@37372006", // XAMPP lo default empty
    database: "agrosmartDB"
});

db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed ❌", err);
    } else {
        console.log("MySQL Connected ✅");
    }
});

/* ---------------- CONTACT ROUTE ---------------- */

app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

    db.query(sql, [name, email, message], (err, result) => {
        if (err) {
            console.log("Contact Insert Error ❌", err);
            res.status(500).json({ message: "Database Error ❌" });
        } else {
            res.json({ message: "Message Stored in SQL Database ✅" });
        }
    });
});

/* ---------------- FEEDBACK ROUTE ---------------- */

app.post("/feedback", (req, res) => {
    const { name, experience, rating } = req.body;

    const sql = "INSERT INTO feedback (name, experience, rating) VALUES (?, ?, ?)";

    db.query(sql, [name, experience, rating], (err, result) => {
        if (err) {
            console.log("Feedback Insert Error ❌", err);
            res.status(500).json({ message: "Database Error ❌" });
        } else {
            
            res.json({ message: "Feedback Stored Successfully ⭐" });
        }
    });
});

/* ---------------- SERVER ---------------- */

app.listen(5000, () => {
    console.log("Server running on port 5000 🚀");
});