const patient_historySchema = require("../Model/patient_history");

const addPatientHistory = async (req, res) => {
    try {
        const { appointmentId, vetId, diagnosis, prescription, followUp, notes, status } = req.body;
        const newPatientHistory = new patient_historySchema({
            appointmentId,
            vetId,
            diagnosis,
            prescription,
            followUp,
            notes,
            status
        });
        await newPatientHistory.save();
        res.status(201).json({ message: "Patient history added successfully", patientHistory: newPatientHistory });
    } catch (error) {
        res.status(500).json({ message: "Error adding patient history", error });
    }
}



const getAll = async (req, res) => {
    try {
        const patientHistories = await patient_historySchema.find();
        res.status(200).json(patientHistories);
    } catch (error) {
        res.status(500).json({ message: "Error fetching patient histories", error });
    }
}

const getPatientHistoryById = async (req, res) => {
    try {
        const patientHistory = await patient_historySchema.findById(req.params.id);
        if (!patientHistory) {
            return res.status(404).json({ message: "Patient history not found" });
        }
        res.status(200).json(patientHistory);
    } catch (error) {
        res.status(500).json({ message: "Error fetching patient history", error });
    }
}

const Update = async (req, res) => {
    try {
        let id = req.params.id;
        const { appointmentId, vetId, diagnosis, prescription, followUp, notes, status } = req.body;
        
        let Statusdata = await patient_historySchema.findById(id);
        if (!Statusdata) {
            return res.json({ success: false, message: "Data is not found" });
        }
        let newData = { }
        if (appointmentId) {
            newData.appointmentId = appointmentId;    
        }
        if (vetId) {
            newData.vetId = vetId;  
        }
        if (diagnosis) {
            newData.diagnosis = diagnosis;
        }
        if (prescription) {
            newData.prescription = prescription;
        }
        if (followUp) {
            newData.followUp = followUp;
        }
        if (notes) {
            newData.notes = notes;
        }
        if (status) {
            newData.status = status;
        }
        await patient_historySchema.findByIdAndUpdate(id, newData); 
        res.status(200).json({ message: "Patient history updated successfully" });
    }
    catch (error) {
        res.status(500).json({ message: "Error updating patient history", error });
    }
}

const Delete = async (req, res) => {
    try {
        let id = req.params.id;
        const patientHistory = await patient_historySchema.findByIdAndDelete(id);
        if (!patientHistory) {
            return res.status(404).json({ message: "Patient history not found" });
        }
        res.status(200).json({ message: "Patient history deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting patient history", error });
    }
}
module.exports = {
    addPatientHistory,
    getAll,
    getPatientHistoryById,
    Update,
    Delete
}

