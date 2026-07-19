const express = require("express");
const router = express.Router();

  const { addenquiry, getAll} = require("../controller/enquiry");

    router.post('/insert', addenquiry);
      router.get('/get', getAll);


        module.exports  = router; 
    
  

