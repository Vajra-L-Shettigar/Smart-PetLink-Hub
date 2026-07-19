const express = require("express");
const router = express.Router();

const {    addSchedule,
    getAll,
    getScheduleById,
    Update,
    Delete,
    getScheduleByIdV
    } = require('../controller/schedules');

    const authVet = require('../Middleware/authveter')

router.post('/insert', authVet, addSchedule);
router.get('/get', authVet, getAll);
router.get('/get/:id',  getScheduleById);
router.get('/vget/:id',  getScheduleByIdV);


router.delete('/delete/:id', Delete);
router.put('/update/:id', Update);






    


module.exports  = router; 