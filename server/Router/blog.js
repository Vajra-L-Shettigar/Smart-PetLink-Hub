const express = require("express");
const router = express.Router();
const multer = require("multer");
 const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now();
      cb(null, uniqueSuffix + "-" + file.originalname);
    },
  });
  const imageUpload = multer({ storage: storage });


  const {addBlogs, getAll, Delete,  getBlogById, Update} = require("../controller/blogs");

  router.post('/insert',imageUpload.single('image'), addBlogs);
  router.get('/get', getAll);
  router.get('/get/:id',  getBlogById);

  router.delete('/delete/:id', Delete);
  router.put('/update/:id',imageUpload.single('image'), Update);



 

  module.exports  = router; 