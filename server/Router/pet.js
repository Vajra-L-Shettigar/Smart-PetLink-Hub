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

const {    addPet,
        getAll,
        getPetById,
        Update,
        Delete,
    } = require('../controller/pet');
    

        router.post('/insert',imageUpload.single('image'), addPet);
        router.get('/get', getAll);
        router.delete('/delete/:id', Delete);
        router.get('/get/:id', getPetById);
      
        router.put('/update/:id',imageUpload.single('image'), Update);






module.exports  = router; 