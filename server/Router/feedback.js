const express = require("express");
const router = express.Router();
const authUser = require('../Middleware/authuser')
const authVet  = require('../Middleware/authveter')


const {addFeedback,  getAll, getVetFeedback } = require('../controller/feedback')

  router.post('/insert',authUser, addFeedback);
  router.get('/get',  getAll );
  router.get('/getvetfeedback', authVet, getVetFeedback );




  module.exports  = router; 