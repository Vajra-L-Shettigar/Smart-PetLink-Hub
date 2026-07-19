const userSchema = require("../Model/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const SECRETE_KEY = "ADOPTION";

const userController = async (req, res) => {
    try {
      // console.log(req.body,"........")
        const { name, phone, email, password,role } = req.body;

        // Check if the email already exists
        const checkEmail = await userSchema.findOne({ email: email });

        if (checkEmail) {
            console.log("Email already exists!");
            return res.json({ success: false, message: "Email already exists" });
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create a new user
        const newUser = new userSchema({
            name,
            email,
            password: hashedPassword,
            phone,
            role,
            
        }); 

        const savedUser = await newUser.save();

        console.log("New user registered successfully");

        res.json({
            success: true,
            message: "New user registered successfully",
            user: savedUser, // changed from "admin"
        });

    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).json({ message: "Error registering user", error });
    }
};



const Login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Check if user with matching email and role exists
    let user = await userSchema.findOne({ email: email, role: role });

    if (!user) {
      return res.json({ success: false, message: "Invalid credentials or role mismatch!" });
    }

    // Compare password
    let checkpass = await bcrypt.compare(password, user.password);
    if (!checkpass) {
      return res.json({ success: false, message: "Invalid credentials!" });
    }

      if (role === 'veterinari') {
      if (user.status === 'pending') {
        return res.json({ success: false, message: "Your account is pending approval." });
      } else if (user.status === 'reject') {
        return res.json({ success: false, message: "Your account has been rejected." });
      }
    }

    // Generate JWT token
    let userid = user.id;
    let token = jwt.sign({ id: userid }, SECRETE_KEY);

    res.json({
      message: "Login Successfully",
      success: true,
      loggedInUser: user,
      userToken: token,
    });

  } catch (error) {
    console.error("Error occurred during login:", error);
    res.status(500).json({ success: false, message: "Internal server error", error });
  }
};

const getAllu = async (req, res) => {
    try {
        const users = await userSchema.find({role: 'user'});
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error });
    }
}


const getAll = async (req, res) => {
    try {
        const users = await userSchema.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error });
    }
}

const getVeterinary = async (req, res) => {
  try {
    const users = await userSchema.find({ role: 'veterinari' });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error });
  }
}


const Vget = async (req, res) => {
  try {
    const id = req.vet.id; // Assumes 'vet' was set in middleware (like JWT auth)
    // console.log(id, ".....");

    const user = await userSchema.findById(id); // Correct method to find by ID

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log(user, "....");
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error });
  }
};


const Vidget = async (req, res) => {
  try {
    const id = req.params.id; // Assumes 'vet' was set in middleware (like JWT auth)
    // console.log(id, ".....");

    const user = await userSchema.findById(id); // Correct method to find by ID

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log(user, "....");
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user", error });
  }
};


const Update = async (req, res) => {
  try {
    console.log("Vet ID:", req.vet.id);
    console.log("Body:", req.body);
    console.log("File:", req.file);
    const id = req.vet.id; // ✅ comes from authVet
    console.log(req.params.id,"kdkdkd");
    console.log(req.body)
    const { name, phone, email, about, YoE, location, latitude, longitude } = req.body;
    const image = req.file ? req.file.filename : undefined;

    // Prepare the fields to update
    const newData = {};
    if (name) newData.name = name;
    if (phone) newData.phone = phone;
    if (email) newData.email = email;
    if (about) newData.about = about;
    if (YoE) newData.YoE = YoE;
    if (location) newData.location = location;
    if (latitude) newData.latitude = latitude;
    if (longitude) newData.longitude = longitude;
    if (image) newData.image = image;

    const updatedUser = await userSchema.findByIdAndUpdate(id, newData, {
      new: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      updatedUser,
    });
    console.log("ssuu")
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({
      message: "Error updating profile",
      error: error.message,
    });
  }
};


const getUserById = async (req, res) => {
    try {
        const user = await userSchema.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "Error fetching user", error });
    }
}

const Delete = async (req,res)=>{
  try {
          let id = req.params.id;
          const user = await userSchema.findByIdAndDelete(id);
          if (!user) {
              return res.status(404).json({ message: "User not found" });
          }
          res.status(200).json({ message: "User deleted successfully" });
      } catch (error) {
          res.status(500).json({ message: "Error deleting user", error });
      }
}

    const updateStatus = async (req,res)=>{

  try {
    const { status} = req.body;
    let data  = await userSchema.findById(req.params.id);
     if(!data){
            console.log("Data not found with this ID");
            return res.status(404).send("Data does not exists with this ID!")
        }else{
            data = await userSchema.findByIdAndUpdate(req.params.id, {
                status
            });
            console.log("Data updated successfully...");
            res.json({"Success":true, "Updated Data":data})
        }
    
  } catch (error) {

     console.error("Some error Occured"+error);
        res.status(500).json("Some internal error!!!")
    
  }

}

module.exports = {
    userController,
    getAll,
    getUserById,
    Delete,
    Login,
    getVeterinary,
    updateStatus,
    getAllu,
    Vget,
    Update,
    Vidget
}


