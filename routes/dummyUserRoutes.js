const express = require('express');

const { DummyUser} = require('../models/User');

const dummyUserRouter = express.Router();


router.post('/', (req,res) => {
    console.log('req,body',req.body);

})


mmodule.export = dummyUserRouter;


