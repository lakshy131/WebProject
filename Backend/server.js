const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb+srv://lakshy24cse_db_user:0MkFqVLWbpraBACI@cluster0.r1vzqrg.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Simple Schema
const UserSchema = new mongoose.Schema({
    name: String,
    email: String
});

const User = mongoose.model("User", UserSchema);

// Insert Data Route
app.post("/add", async (req, res) => {
    const { name, email } = req.body;
    const newUser = new User({ name, email });
    await newUser.save();
    res.json({ message: "Data saved successfully" });
});

// Fetch Data Route
app.get("/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
