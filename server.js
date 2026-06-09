const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT=process.env.SERVER_PORT;

mongoose.connect(process.env.DB_URL)
.then(() => {
    console.log('Database connected');
})
.catch((err) => {
    console.log(err);
});

// Schema
const userSchema = new mongoose.Schema({
    email: String,
    password: String,
    name: String
});

// Model
const User = mongoose.model('User', userSchema);

app.use(bodyParser.urlencoded({ extended: true }));

app.get('/register', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.post('/', async (req, res) => {
    try {
        const userName = req.body.Name;
        const userEmail = req.body.email;
        const userPassword = req.body.password;

        console.log(req.body);

        const user = new User({
            email: userEmail,
            password: userPassword,
            name: userName
        });

        await user.save();

        res.send('User saved successfully');
    } catch (err) {
        console.log(err);
        res.status(500).send('Error saving user');
    }
});

app.listen(PORT, () => {
    console.log('Server is running on port 3000');
});
