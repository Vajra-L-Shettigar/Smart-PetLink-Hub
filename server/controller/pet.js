const petSchema = require('../Model/pet');

const addPet =  async (req, res) => {
        try {
            console.log(req.body,".......")
            const { name, age, breed, gender,adoptstatus, price, description,DOB,vaccination,category } = req.body;
             const image = req.file.filename;
            const newPet = new petSchema({
                name,
                age,
                breed,
                price,
                description,
                image,
                gender,
                adoptstatus,
                DOB,
                vaccination,
                category
            });
            await newPet.save();
            res.status(201).json({ message: "Pet added successfully", pet: newPet });
        } catch (error) {
            res.status(500).json({ message: "Error adding pet", error });
        }
    }

    const getAll = async (req, res) => {
        try {
            const pets = await petSchema.find().populate('category');
            res.status(200).json(pets);
        } catch (error) {
            res.status(500).json({ message: "Error fetching pets", error });
        }
    }

    const getPetById = async (req, res) => {
        try {
            const pet = await petSchema.findById(req.params.id).populate('category');
            if (!pet) {
                return res.status(404).json({ message: "Pet not found" });
            }
            res.status(200).json(pet);
        } catch (error) {
            res.status(500).json({ message: "Error fetching pet", error });
        }
    }

 const Update = async (req, res) => {
  try {
    console.log(req.body);

    const id = req.params.id;
    const { name, age, breed, gender, adoptstatus, price, description, DOB,vaccination ,category} = req.body;
    const image = req.file ? req.file.filename : undefined;

    const Statusdata = await petSchema.findById(id);
    if (!Statusdata) {
      return res.json({ success: false, message: "Data is not found" });
    }

    let newData = {};
    if (name) newData.name = name;
    if (age) newData.age = age;
    if (breed) newData.breed = breed;
    if (price) newData.price = price;
    if (gender) newData.gender = gender;
    if (adoptstatus) newData.adoptstatus = adoptstatus;
    if (DOB) newData.DOB = DOB;
    if (description) newData.description = description;
    if (vaccination) newData.vaccination = vaccination;
    if (category) newData.category = category;

    if (image) newData.image = image;

    const updatedPet = await petSchema.findByIdAndUpdate(id, newData, { new: true });

    if (!updatedPet) {
      return res.status(404).json({ message: "Pet not found" });
    }

    res.status(200).json({ message: "Pet updated successfully", pet: updatedPet });

  } catch (error) {
    res.status(500).json({ message: "Error updating pet", error });
  }
};


    const Delete = async (req, res) => {
        try {
            const pet = await petSchema.findByIdAndDelete(req.params.id);
            if (!pet) {
                return res.status(404).json({ message: "Pet not found" });
            }
            res.status(200).json({ message: "Pet deleted successfully" });
        } catch (error) {
            res.status(500).json({ message: "Error deleting pet", error });
        }
    }



    module.exports = {
        addPet,
        getAll,
        getPetById,
        Update,
        Delete
    }