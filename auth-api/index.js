require('dotenv').config();
const express = require('express');
const app = express();
const port = 5000;
app.use(express.json());
const bcrypt = require('bcryptjs');
const users = [];
let nextUserId = 1;

function validateRegister(body) { 
    if (!body) {
        return "request body is required";
    }

    const email = body.email;
    const password = body.password;

    if (typeof email !== "string" || email.trim() === "") {
        return "email must be a non empty string";
    }
    if (typeof password !== "string" || password.length < 6) {
        return "password must be at least 6 characters";
    }
    return null;
};

app.post('/register', async (req, res) => {
    const error = validateRegister(req.body);
    if (error) {
        return res.status(400).json({error : error});
    };

    const email = req.body.email.trim().toLowerCase();
    const exists = body.find((e) => e.email === email);
    if (exists) {
        return res.status(409).json({error: "Email already exists"});
    };
    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const user = {id: nextUserId, email: email, password: passwordHash};
    nextUserId++;
    register.push(user);
    res.status(201).json(user);
});

app.listen(port, () => {
    console.log(`My app listening on port ${port}`);
});

