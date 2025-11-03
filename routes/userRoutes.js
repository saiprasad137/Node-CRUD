
const express = require('express');

const {User} = require('../models/User');


const router = express.Router();

// Add
// Delete
// Read
// Updatea


router.post("/", async (req, res) => {
    
    console.log('req', req.body)
});

router.get("/", async ( req, res) => {
    try {
        const users = await User.find({});
        res.json(users);
        console.log('users', users)
    } catch (err) {
        console.error("Error fetching users:", err);
        res.status(500).json({ message: "Server Error" });
    }
});


router.put("/:id", async ( req, res) => {

});

router.delete('/:id' , async ( req, res) => {

});


module.exports = router

