const blogsSchema = require("../Model/blogs");

const addBlogs = async (req, res) => {
    try {
        const { title, content } = req.body;
       
        const image = req.file.filename;

        const newBlog = new blogsSchema({
        title,
        content,
        image
        });
        await newBlog.save();
        res.status(201).json({ message: "Blog added successfully", blog: newBlog });
    } catch (error) {
        res.status(500).json({ message: "Error adding blog", error });
    }
    }

const getAll = async (req, res) => {
    try {
        const blogs = await blogsSchema.find();
        res.status(200).json(blogs);
    } catch (error) {
        res.status(500).json({ message: "Error fetching blogs", error });
    }
}

const getBlogById = async (req, res) => {
    try {
        const blog = await blogsSchema.findById(req.params.id);
        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }
        res.status(200).json(blog);
    } catch (error) {
        res.status(500).json({ message: "Error fetching blog", error });
    }
}

const Update = async (req, res) => {
  try {
    let id = req.params.id;
    const { title, content, existingImage } = req.body;

    let image = existingImage; // default to existing image
    if (req.file && req.file.filename) {
      image = req.file.filename;
    }

    const blog = await blogsSchema.findById(id);
    if (!blog) {
      return res.json({ success: false, message: "Data not found" });
    }

    const newData = {};
    if (title) newData.title = title;
    if (content) newData.content = content;
    if (image) newData.image = image;

    await blogsSchema.findByIdAndUpdate(id, { $set: newData });
    res.json({ success: true, message: "Blog updated successfully" });

  } catch (error) {
    console.error("Update error:", error); // Add this for better logging
    res.status(500).json({ message: "Error updating blog", error });
  }
}


const Delete = async (req, res) => {
    try {
        let id = req.params.id;
        const blog = await blogsSchema.findByIdAndDelete(id);
        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }
        res.status(200).json({ message: "Blog deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting blog", error });
    }
}

module.exports = {
    addBlogs,
    getAll,
    getBlogById,
    Update,
    Delete
}