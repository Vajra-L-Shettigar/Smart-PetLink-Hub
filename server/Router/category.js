const express = require('express')
const router = express.Router();
const {Insert,View,SingleView,Delete,Update} =  require('../controller/category')


router.post('/catinsert',Insert)
router.get('/getcat',View)
router.get('/single/:id',SingleView)
router.delete('/deletedata/:id',Delete)
router.put('/update/:id',Update)

module.exports= router;