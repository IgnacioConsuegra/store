import Product from "../models/Product.js";

export const getCartProducts = async (req, res) => {
  try {
    const productIds = req.user.cartItems.map(item => item.product);

    const products = await Product.find({ _id: { $in: productIds } });

    const cartItems = products.map(product => {
      const item = req.user.cartItems.find(
        cartItem => cartItem.product.toString() === product._id.toString(),
      );

      return {
        ...product.toJSON(),
        quantity: item.quantity,
        size: item.size,
      };
    });

    res.json(cartItems);
  } catch (error) {
    console.log("Error in getCartProducts controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { productId, size } = req.body;
    const user = req.user;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const existingItemIndex = user.cartItems.findIndex(
      item => item.product.toString() === productId && item.size === size,
    );

    if (existingItemIndex !== -1) {
      user.cartItems[existingItemIndex].quantity += 1;
    } else {
      user.cartItems.push({
        product: productId,
        size: size,
        image: product.images[0],
        price: product.price,
        quantity: 1,
      });
    }

    await user.save();
    res.json(user.cartItems);
  } catch (error) {
    console.log("Error in addToCart controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const removeAllFromCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = req.user;

    if (!productId) {
      user.cartItems = [];
    } else {
      user.cartItems = user.cartItems.filter(
        item => item.product.toString() !== productId,
      );
    }

    await user.save();
    res.json(user.cartItems);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const updateQuantity = async (req, res) => {
  try {
    const { id: productId } = req.params;
    const { quantity, size } = req.body;
    const user = req.user;

    const existingItemIndex = user.cartItems.findIndex(
      item => item.product.toString() === productId && item.size === size,
    );

    if (existingItemIndex !== -1) {
      if (quantity === 0) {
        user.cartItems.splice(existingItemIndex, 1);
      } else {
        user.cartItems[existingItemIndex].quantity = quantity;
      }
      await user.save();
      res.json(user.cartItems);
    } else {
      res.status(404).json({ message: "Product not found in cart" });
    }
  } catch (error) {
    console.log("Error in updateQuantity controller", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
