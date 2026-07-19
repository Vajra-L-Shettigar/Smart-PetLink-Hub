const scheduleSchema = require("../Model/schedules");
const addSchedule = async (req, res) => {
    try {
       
        const { availableDays, timeSlots, status } = req.body;
         const vetId = req.vet.id;
        const newSchedule = new scheduleSchema({
            vetId,
            availableDays,
            timeSlots,
            status
        });
        await newSchedule.save();
        res.status(201).json({ message: "Schedule added successfully", schedule: newSchedule });
    } catch (error) {
        res.status(500).json({ message: "Error adding schedule", error });
    }
}


const getAll = async (req, res) => {
  try {
    const vetId = req.vet.id;
    const schedules = await scheduleSchema.find({ vetId });

    if (!schedules.length) {
      return res.status(404).json({ message: "No schedules found" });
    }

    res.status(200).json(schedules);
  } catch (error) {
    res.status(500).json({ message: "Error fetching schedules", error: error.message });
  }
};


const getScheduleById = async (req, res) => {
    try {
        const schedule = await scheduleSchema.findById(req.params.id);
        if (!schedule) {
            return res.status(404).json({ message: "Schedule not found" });
        }
        res.status(200).json(schedule);
    } catch (error) {
        res.status(500).json({ message: "Error fetching schedule", error });
    }
}

const getScheduleByIdV = async (req, res) => {
  try {
    const schedule = await scheduleSchema.find({ vetId: req.params.id });

    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    res.status(200).json(schedule);
  } catch (error) {
    res.status(500).json({ message: "Error fetching schedule", error });
  }
};


const Update = async (req, res) => {
    try {
        let id = req.params.id;
         
          const { availableDays, timeSlots, status } = req.body;
        
        let Statusdata = await scheduleSchema.findById(id);
        if (!Statusdata) {
            return res.json({ success: false, message: "Data is not found" });
        }
        let newData = { }
        
        if (availableDays) {
            newData.availableDays = availableDays;  
        }
        if (timeSlots) {
            newData.timeSlots = timeSlots;
        }
        if (status) {
            newData.status = status;
        }
        await scheduleSchema.findByIdAndUpdate(id, newData);        
        res.status(200).json({ message: "Schedule updated successfully" });
    }
    catch (error) {
        res.status(500).json({ message: "Error updating schedule", error });
    }       
}
const Delete = async (req, res) => {
    try {
        let id = req.params.id;
        const schedule = await scheduleSchema.findByIdAndDelete(id);
        if (!schedule) {
            return res.status(404).json({ message: "Schedule not found" });
        }
        res.status(200).json({ message: "Schedule deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting schedule", error });
    }
}

module.exports = {
    addSchedule,
    getAll,
    getScheduleById,
    Update,
    Delete,
    getScheduleByIdV
}