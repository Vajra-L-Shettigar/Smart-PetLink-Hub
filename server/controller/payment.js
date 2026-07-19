const PaymentSchema = require("../Model/payment");
const adopt_requestSchema = require("../Model/adoptrequest");

const addPayment = async (req, res) => {
  try {
    const id = req.params.id;
    const userId = req.user.id;
    const { price, transactionId } = req.body;
    const status = "Paid";

    // Basic validation
    if (!transactionId || !price) {
      return res.status(400).json({ success: false, message: "Transaction ID and price are required." });
    }

    // Create payment entry
    const newPayment = new PaymentSchema({
      userId,
      amount: price,
      transactionId,
      status,
    });

    await newPayment.save();

    // Update adoption request status
    const request = await adopt_requestSchema.findById(id);
    if (!request) {
      return res.status(404).json({ success: false, message: "Adoption request not found." });
    }

    const updatedRequest = await adopt_requestSchema.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.status(201).json({
      success: true,
      message: "Payment added successfully",
      payment: newPayment,
      updatedRequest,
    });

  } catch (error) {
    console.error("Error in addPayment:", error);
    res.status(500).json({ message: "Error adding payment", error });
  }
};



const getAll = async (req, res) => {
    try {
        const payments = await PaymentSchema.find();
        res.status(200).json(payments);
    } catch (error) {
        res.status(500).json({ message: "Error fetching payments", error });
    }
}

const getPaymentById = async (req, res) => {
    try {
        const payment = await PaymentSchema.findById(req.params.id);
        if (!payment) {
            return res.status(404).json({ message: "Payment not found" });
        }
        res.status(200).json(payment);
    } catch (error) {
        res.status(500).json({ message: "Error fetching payment", error });
    }
}

 const Delete = async (req,res)=>{
    try {
     let id = req.params.id;
            const payment = await PaymentSchema.findByIdAndDelete(id);
            if (!payment) {
                return res.status(404).json({ message: "payment not found" });
            }
            res.status(200).json({ message: "payment deleted successfully" });
        } catch (error) {
            res.status(500).json({ message: "Error deleting payment", error });
        }

 }

  

 module.exports = {
    addPayment,
    getAll,
    getPaymentById,
    Delete
 }