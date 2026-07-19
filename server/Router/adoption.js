const express = require("express");
const router = express.Router();
const multer = require("multer");
const {addAdoptRequest,  getAll,  UpdateStatus, UgetAll} = require('../controller/adoptrequest')
const authUser = require('../Middleware/authuser')
const {addPayment} = require('../controller/payment')


  
  router.post('/insert',authUser, addAdoptRequest);
  router.get('/get',  getAll);
  router.get('/uget', authUser, UgetAll);
  router.put('/update/:id',  UpdateStatus);
  router.post('/payment/:id',authUser, addPayment );



  

  module.exports  = router; 

