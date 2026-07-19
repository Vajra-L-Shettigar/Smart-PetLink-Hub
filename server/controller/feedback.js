const feedbackSchema = require("../Model/feedback");
const addFeedback = async (req, res) => {
    try {
        const {   subject,  rating, comment } = req.body;
        const userId = req.user.id;
        const newFeedback = new feedbackSchema({
            userId,
            targetId: req.body.targetId, 
            subject,
            rating,
            comment
        });
        await newFeedback.save();
        res.status(201).json({ message: "Feedback added successfully", feedback: newFeedback });
    } catch (error) {
        res.status(500).json({ message: "Error adding feedback", error });
    }
}


const getAll = async (req, res) => {
    try {
        const feedbacks = await feedbackSchema.find().populate('targetId', 'name');
        res.status(200).json(feedbacks);
    } catch (error) {
        res.status(500).json({ message: "Error fetching feedbacks", error });
    }
}

const getFeedbackById = async (req, res) => {
    try {
        const feedback = await feedbackSchema.findById(req.params.id);
        if (!feedback) {
            return res.status(404).json({ message: "Feedback not found" });
        }
        res.status(200).json(feedback);
    } catch (error) {
        res.status(500).json({ message: "Error fetching feedback", error });
    }
}

const Update = async (req, res) => {
    try {
        let id = req.params.id;
        const { targetId, userId, status, service, rating, comment } = req.body;
        
        let Statusdata = await feedbackSchema.findById(id);
        if (!Statusdata) {
            return res.json({ success: false, message: "Data is not found" });
        }
        let newData = { }
        if (targetId) {
            newData.targetId = targetId;    
        }
        if (userId) {
            newData.userId = userId;  
        }
        if (status) {
            newData.status = status;
        }
        if (service) {
            newData.service = service;
        }
        if (rating) {
            newData.rating = rating;
        }
        if (comment) {
            newData.comment = comment;
        }
        await feedbackSchema.findByIdAndUpdate(id, newData);
        res.status(200).json({ message: "Feedback updated successfully" });
    }
    catch (error) {
        res.status(500).json({ message: "Error updating feedback", error });
    }
}
const Delete = async (req, res) => {
    try {
        let id = req.params.id;
        const deletedFeedback = await feedbackSchema.findByIdAndDelete(id);
        if (!deletedFeedback) {
            return res.status(404).json({ message: "Feedback not found" });
        }
        res.status(200).json({ message: "Feedback deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting feedback", error });
    }
}

const getVetFeedback = async (req, res) => {
    try {
        const vetId = req.vet.id; // login veterinary ID
        
        const feedbacks = await feedbackSchema.find({ targetId: vetId });
        
        res.status(200).json(feedbacks);
    } catch (error) {
        res.status(500).json({ message: "Error fetching feedback", error });
    }
};


module.exports = {
    addFeedback,
    getAll,
    getFeedbackById,
    Update,
    Delete,
    getVetFeedback
}