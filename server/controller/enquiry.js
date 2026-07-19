const enquirySchema = require("../Model/enquiry");

const addenquiry = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
 

        const newenquiry= new enquirySchema({
        name,
        email,
        subject,
        message
        });
        await newenquiry.save();
        res.status(201).json({ message: "enquiry added successfully", enquiry: newenquiry });
    } catch (error) {
        res.status(500).json({ message: "Error adding enquiry", error });
    }
    }


    const getAll = async (req, res) => {
        try {
            const enquiry = await enquirySchema.find();
            res.status(200).json(enquiry );
        } catch (error) {
            res.status(500).json({ message: "Error fetching enquiry", error });
        }
    }


    module.exports = {
        addenquiry, 
    getAll}