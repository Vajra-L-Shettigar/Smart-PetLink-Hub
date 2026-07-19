const appointSchema = require("../Model/appointment");

const addAppointment = async (req, res) => {
    try {
        const { vetId, name,phone,address,breed, status, reason, appointdate,time } = req.body;
        userId = req.user.id;
        console.log(userId,"aaaa")
        const newAppointment = new appointSchema({   
            vetId,
           name,
           phone,
           address,
           breed,
            status,
            appointdate,
            time,
            userId,
            reason
        });
        await newAppointment.save();
        res.status(201).json({ message: "Appointment added successfully", appointment: newAppointment });
    } catch (error) {
        res.status(500).json({ message: "Error adding appointment", error });
    }
}

const getAll = async (req, res) => {
    try {
        const appointments = await appointSchema.find();
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: "Error fetching appointments", error });
    }
}

const getAllV = async (req, res) => {
    try {
        const vetId = req.vet.id;
       
         console.log(req.vetid, "llll")
        const appointments = await appointSchema.find({vetId});
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: "Error fetching appointments", error });
    }
}


const getAllU = async (req, res) => {
    try {
        const userId = req.user.id;
        //  console.log(req.vetid, "llll")
        const appointments = await appointSchema.find({userId}).populate('vetId', 'name');
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: "Error fetching appointments", error });
    }
}

const getAppointmentById = async (req, res) => {
    try {
        const appointment = await appointSchema.findById(req.params.id);
        if (!appointment) {
            return res.status(404).json({ message: "Appointment not found" });
        }
        res.status(200).json(appointment);
    } catch (error) {
        res.status(500).json({ message: "Error fetching appointment", error });
    }
}

const  UpdateStatus = async (req,res)=>{

    try {
        const id = req.params.id;
        console.log(id, "....Pp")
        const {status} = req.body;
        let newData = { }
                  if (status) {
        newData.status = status;
    }

      const updatedDelivery = await appointSchema.findByIdAndUpdate(id, newData, { new: true });
    res.json({ success: true, message: " updated successfully", product: updatedDelivery });


    } catch (error) {
         console.error("Error updating person:", error);
        res.status(500).json({ success: false, message: "Error updating person", error });
    
    }

}

const Update = async (req, res) => {
    try {
        let id = req.params.id;
        const { petId, userId, status, reason } = req.body;
        
        let Statusdata = await appointSchema.findById(id);
        if (!Statusdata) {
            return res.json({ success: false, message: "Data is not found" });
        }
        let newData = { }
        if (petId) {
            newData.petId = petId;    
        }
        if (userId) {
            newData.userId = userId;  
        }
        if (status) {
            newData.status = status;
        }
        if (reason) {
            newData.reason = reason;
        }
        let updatedAppointment = await appointSchema.findByIdAndUpdate(id, { $set: newData }, { new: true });
        res.json({ success: true, message: "Appointment updated successfully", appointment: updatedAppointment });
    }
    catch (error) {
        res.status(500).json({ message: "Error updating appointment", error });
    }
}
const Delete = async (req, res) => {
    try {
        let id = req.params.id;
        let Statusdata = await appointSchema.findById(id);
        if (!Statusdata) {
            return res.json({ success: false, message: "Data is not found" });
        }
        await appointSchema.findByIdAndDelete(id);
        res.json({ success: true, message: "Appointment deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting appointment", error });
    }
}
module.exports = {
    addAppointment,
    getAll,
    getAppointmentById,
    Update,
    Delete,
    getAllV,
    getAllU,
    UpdateStatus
}