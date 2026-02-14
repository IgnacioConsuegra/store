import Product from "../models/Product.js";
import cloudinary from "../lib/cloudinary.js";
import Category from "../models/Category.js";
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({ products });
  } catch (error) {
    console.log("Error in getAllProducts controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getFeaturedProducts = async (req, res) => {
  try {
    const featuredProducts = await Product.find({ isFeatured: true }).lean();

    if (!featuredProducts) {
      return res.status(404).json({ message: "No featured products found" });
    }

    res.json(featuredProducts);
  } catch (error) {
    console.log("Error in getFeaturedProducts controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, images, category, sizes } = req.body;

    let imageUrls = images;

    // let imageUrls = [];

    // if (images && images.length > 0) {
    //   const uploadPromises = images.map(image => {
    //     return cloudinary.uploader.upload(image, {
    //       folder: "products",
    //     });
    //   });

    //   const uploadResponses = await Promise.all(uploadPromises);

    //   imageUrls = uploadResponses.map(res => res.secure_url);
    // }
    let categoryId = category;
    if (!categoryId) {
      let defaultCategory = await Category.findOne({ name: "All" });
      if (!defaultCategory) {
        defaultCategory = await Category.create({ name: "All" });
      }
      categoryId = defaultCategory._id;
    }
    const product = await Product.create({
      name,
      description,
      price,
      images: imageUrls,
      category: categoryId,
      sizes,
    });
    res.status(201).json(product);
  } catch (error) {
    console.log("Error in createProduct controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
export const updateProduct = async (req, res) => {
  try {
    const { name, description, price, category, images, sizes } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (name) product.name = name;
    if (description) product.description = description;
    if (price) product.price = price;
    if (sizes) product.sizes = sizes;
    if (images && images.length > 0) {
      const imagesPromises = images.map(async image => {
        if (image.startsWith("http")) {
          return image;
        }

        const uploadResponse = await cloudinary.uploader.upload(image, {
          folder: "products",
        });
        return uploadResponse.secure_url;
      });

      const updatedImages = await Promise.all(imagesPromises);
      product.images = updatedImages;
    }
    let categoryId = category;
    if (!categoryId) {
      let defaultCategory = await Category.findOne({ name: "All" });
      if (!defaultCategory) {
        defaultCategory = await Category.create({ name: "All" });
      }
      categoryId = defaultCategory._id;
    }
    product.category = categoryId;
    const updatedProduct = await product.save();

    res.json(updatedProduct);
  } catch (error) {
    console.log("Error in updateProduct controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.images && product.images.length > 0) {
      const deletePromises = product.images.map(imageUrl => {
        const publicId = imageUrl.split("/").pop().split(".")[0];
        return cloudinary.uploader.destroy(`products/${publicId}`);
      });

      await Promise.all(deletePromises);
      console.log("Deleted images from Cloudinary");
    }

    await Product.findByIdAndDelete(req.params.id);

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.log("Error in deleteProduct controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getRecommendedProducts = async (req, res) => {
  try {
    const products = await Product.aggregate([
      {
        $sample: { size: 4 },
      },
      {
        $project: {
          _id: 1,
          name: 1,
          description: 1,
          image: 1,
          price: 1,
        },
      },
    ]);

    res.json(products);
  } catch (error) {
    console.log("Error in getRecommendedProducts controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getProductsByCategory = async (req, res) => {
  const { category } = req.params;
  try {
    const products = await Product.find({ category });
    res.json({ products });
  } catch (error) {
    console.log("Error in getProductsByCategory controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const toggleFeaturedProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      product.isFeatured = !product.isFeatured;
      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    console.log("Error in toggleFeaturedProduct controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
