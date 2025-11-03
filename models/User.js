const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName : String,
    lname : String,
    city : String
}, {collection : 'User'})

const dummyUser = new mongoose.Schema({
    dummyfname : String,
    dummylname : String,
    dummyCity : String,
})

module.exports = {
    User : mongoose.model('User', userSchema),
    DummyUser : mongoose.model('DummyUser', dummyUser)
}