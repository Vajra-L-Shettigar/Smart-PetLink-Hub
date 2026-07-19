const express = require("express");
const router = express.Router();
const {     userController,
    getAll,
    getUserById,
    Delete,
    getVeterinary,
    Login,
    getAllu,
updateStatus, Update, Vget, Vidget} = require("../controller/user");
 const authVet = require('../Middleware/authveter')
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

router.post('/role', userController);
router.post('/login',Login);
router.get('/vget', authVet ,Vget);
router.get('/vget/:id',Vidget);

router.put('/update', imageUpload.single('image'),authVet, Update);


router.get('/getAll',getAll);
router.get('/getu',getAllu);
router.get('/veterinary',getVeterinary);
router.put('/updateStatus/:id', updateStatus);
router.delete('/delete/:id',Delete);



module.exports  = router; 