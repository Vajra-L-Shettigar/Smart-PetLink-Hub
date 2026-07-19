const adopt_requestSchema = require("../Model/adoptrequest");
const blogsSchema = require("../Model/blogs");
const feedbackSchema = require("../Model/feedback");
const petSchema = require('../Model/pet');
const userSchema = require("../Model/user");
const appointSchema = require("../Model/appointment");

async function getDashboardCounts(req, res) {
  try {
    const [
      adoptionRequestCount,
      blogsCount,
      feedbackCount,
      petCount,
      veterinariCount,
      userCount
    ] = await Promise.all([
      adopt_requestSchema.countDocuments(),
      blogsSchema.countDocuments(),
      feedbackSchema.countDocuments(),
      petSchema.countDocuments(),
      userSchema.countDocuments({ role: "veterinari" }),
      userSchema.countDocuments({ role: "user" }),
    ]);

    res.status(200).json({
      adoptionRequestCount,
      blogsCount,
      feedbackCount,
      petCount,
      veterinariCount,
      userCount
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching counts", error });
  }
}

const getDashboardCounts2 = async (req, res) => {
  try {
    const vetId = req.vet.id;
    console.log(req.vet.id)

    // Count all appointments for this veterinarian
    const appointmentCount = await appointSchema.countDocuments({ vetId: vetId });
    const feedbackCount = await feedbackSchema.countDocuments({ targetId: vetId });

    res.status(200).json({ appointmentCount , feedbackCount });
  } catch (error) {
    console.error("Error fetching appointment count:", error);
    res.status(500).json({ message: "Server error" });
  }
};


module.exports= {
    getDashboardCounts,
     getDashboardCounts2 
}