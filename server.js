const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// GET → Load login page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views/login.html"));
});

// POST → Process login
app.post("/login", (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "admin123") {
        res.send("Login Successful!");
    } else {
        res.send("Invalid Username or Password!");
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
