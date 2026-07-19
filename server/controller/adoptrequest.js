 const adopt_requestSchema = require("../Model/adoptrequest");

const addAdoptRequest = async (req, res) => {
    try {
        const {  name,phone,address,petId, status, reason } = req.body;
        console.log(req.body)
        userId = req.user.id;
        console.log(req.user)
        const newAdoptRequest = new adopt_requestSchema({
            name,
            phone,
            petId,
            address,
            userId,
            status,
            reason
        });
        await newAdoptRequest.save();
        res.status(201).json({ message: "Adopt request added successfully", adoptRequest: newAdoptRequest });
    } catch (error) {
        res.status(500).json({ message: "Error adding adopt request", error });
    }
}


const getAll = async (req, res) => {
    try {
        const adoptRequests = await adopt_requestSchema.find()
        .populate('petId')
        res.status(200).json(adoptRequests);
    } catch (error) {
        res.status(500).json({ message: "Error fetching adopt requests", error });
    }
}

const UgetAll = async (req, res) => {
    try {
        uid = req.user.id;
        console.log(req.user,"..")
        const adoptRequests = await adopt_requestSchema.find({userId:uid})
        .populate('petId')
        res.status(200).json(adoptRequests);
    } catch (error) {
        res.status(500).json({ message: "Error fetching adopt requests", error });
    }
}

const getAdoptRequestById = async (req, res) => {
    try {
        const adoptRequest = await adopt_requestSchema.findById(req.params.id);
        if (!adoptRequest) {
            return res.status(404).json({ message: "Adopt request not found" });
        }
        res.status(200).json(adoptRequest);
    } catch (error) {
        res.status(500).json({ message: "Error fetching adopt request", error });
    }
}

const Update = async (req, res) => {
    try {
        let id = req.params.id;
        const { petId, userId, status, reason } = req.body;
        
        let Statusdata = await adopt_requestSchema.findById(id);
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
        await adopt_requestSchema.findByIdAndUpdate(id, newData);
        res.status(200).json({ message: "Adopt request updated successfully" });
    }
    catch (error) {
        res.status(500).json({ message: "Error updating adopt request", error });
    }
}
const Delete = async (req, res) => {
    try {
        let id = req.params.id;
        const deletedAdoptRequest = await adopt_requestSchema.findByIdAndDelete(id);
        if (!deletedAdoptRequest) {
            return res.status(404).json({ message: "Adopt request not found" });
        }
        res.status(200).json({ message: "Adopt request deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting adopt request", error });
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

      const updatedDelivery = await adopt_requestSchema.findByIdAndUpdate(id, newData, { new: true });
    res.json({ success: true, message: " updated successfully", product: updatedDelivery });


    } catch (error) {
         console.error("Error updating person:", error);
        res.status(500).json({ success: false, message: "Error updating person", error });
    
    }

}

module.exports = {
    addAdoptRequest,
    getAll,
    getAdoptRequestById,
    Update,
    Delete,
    UpdateStatus,
    UgetAll
}

        