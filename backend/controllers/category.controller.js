import Category from "../models/Category.js";
import Product from "../models/Product.js";
import cloudinary from "../lib/cloudinary.js";

export const createCategory = async (req, res) => {
  try {
    const { name, description, discount, image } = req.body;

    let imageUrl = "";
    if (image) {
      const uploadResponse = await cloudinary.uploader.upload(image, {
        folder: "categories",
      });
      imageUrl = uploadResponse.secure_url;
    }

    const category = await Category.create({
      name,
      description,
      discount: discount || 0,
      image: imageUrl,
    });

    res.status(201).json(category);
  } catch (error) {
    console.error("Error creating category:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({});
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { name, description, discount, image } = req.body;
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    if (name) category.name = name;
    if (description) category.description = description;
    if (discount !== undefined) category.discount = discount;

    if (image) {
      const uploadResponse = await cloudinary.uploader.upload(image, {
        folder: "categories",
      });
      category.image = uploadResponse.secure_url;
    }

    const updatedCategory = await category.save();
    res.json(updatedCategory);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { confirmation } = req.body;

    const category = await Category.findById(id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    if (confirmation === "delete all the category with it's products") {
      await Product.deleteMany({ category: id });
      await Category.findByIdAndDelete(id);

      return res.json({
        message: "Category and all associated products deleted successfully",
      });
    }
    let defaultCategory = await Category.findOne({ name: "All" });

    if (!defaultCategory) {
      defaultCategory = await Category.create({
        name: "All",
        description: "Default category",
      });
    }

    if (defaultCategory._id.toString() === id) {
      return res.status(400).json({
        message:
          "Cannot delete the default 'All' category without deleting products",
      });
    }

    await Product.updateMany(
      { category: id },
      { category: defaultCategory._id },
    );

    await Category.findByIdAndDelete(id);

    res.json({ message: "Category deleted, products moved to 'All'" });
  } catch (error) {
    console.error("Error deleting category:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
