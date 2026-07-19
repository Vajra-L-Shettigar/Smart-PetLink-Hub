const express = require("express");
const router = express.Router();

const {getDashboardCounts,getDashboardCounts2  } = require('../controller/Report')
const authVet = require('../Middleware/authveter')


  router.get('/get',getDashboardCounts);
  router.get('/vget', authVet , getDashboardCounts2);




  module.exports  = router; 