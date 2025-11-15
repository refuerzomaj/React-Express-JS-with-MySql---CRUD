const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "students"
});

db.connect(err => {
    if (err) throw err;
    console.log("MySQL Connected...");
});

// ----- CRUD API -----

// READ
app.get("/student_details", (req, res) => {
    db.query("SELECT * FROM student_details", (err, result) => {
        if (err) return res.json(err);
        return res.json(result);
    });
});

// CREATE
app.post("/student_details", (req, res) => {
    const { name, email } = req.body;
    db.query(
        "INSERT INTO student_details (name, email) VALUES (?, ?)",
        [name, email],
        (err, result) => {
            if (err) return res.json(err);
            return res.json("User added successfully!");
        }
    );
});

// UPDATE
app.put("/student_details/:id", (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;

    db.query(
        "UPDATE student_details SET name = ?, email = ? WHERE id = ?",
        [name, email, id],
        (err, result) => {
            if (err) return res.json(err);
            return res.json("User updated successfully!");
        }
    );
});

// DELETE
app.delete("/student_details/:id", (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM student_details WHERE id = ?", [id], (err, result) => {
        if (err) return res.json(err);
        return res.json("User deleted successfully!");
    });
});

// ✔ FIXED HERE
app.listen(8080, () => {
    console.log("Server running on port 8080");
});
