const express = require("express");
const router = express.Router();
const {addAppointment, getAllV, UpdateStatus, getAllU } = require('../controller/appointment')

const authUser = require('../Middleware/authuser')
const authVet = require('../Middleware/authveter')


  router.post('/insert',authUser, addAppointment);
  router.get('/get',authVet, getAllV);
  router.get('/uget',authUser, getAllU);

  router.put('/updatestatus/:id', UpdateStatus);




  module.exports  = router; 
