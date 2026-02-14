import { stripe } from "../lib/stripe.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";

export const createCheckoutSession = async (req, res) => {
  try {
    const { products } = req.body;

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ error: "No products in cart" });
    }

    let totalAmount = 0;

    const lineItems = await Promise.all(
      products.map(async productItem => {
        // CORRECCIÓN 1: Usamos productItem._id porque así viene del endpoint /api/cart
        const product = await Product.findById(productItem._id).populate(
          "category",
        );

        if (!product) {
          // Manejo de seguridad por si un producto del carrito fue borrado de la DB
          return null;
        }

        const discount = product.category?.discount || 0;
        const finalPrice = product.price * (1 - discount / 100);

        const unitAmount = Math.round(finalPrice * 100);

        totalAmount += unitAmount * productItem.quantity;

        return {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.name,
              images: [product.images[0]],
              metadata: {
                size: productItem.size,
              },
            },
            unit_amount: unitAmount,
          },
          quantity: productItem.quantity,
        };
      }),
    );

    const validLineItems = lineItems.filter(item => item !== null);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: validLineItems,
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/purchase-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/purchase-cancel`,
      discounts: [],
      metadata: {
        userId: req.user._id.toString(),
        products: JSON.stringify(
          products.map(p => ({
            product: p._id,
            quantity: p.quantity,
            size: p.size,
            price: p.price,
          })),
        ),
      },
    });

    res.status(200).json({
      id: session.id,
      totalAmount: totalAmount / 100,
      url: session.url,
    });
  } catch (error) {
    console.error("Error processing checkout:", error);
    res
      .status(500)
      .json({ message: "Error processing checkout", error: error.message });
  }
};
export const stripeWebhook = async (req, res) => {
  const signature = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (error) {
    console.error(`Webhook signature verification failed: ${error.message}`);
    return res.status(400).send(`Webhook Error: ${error.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    try {
      const order = new Order({
        user: session.metadata.userId,
        products: JSON.parse(session.metadata.products),
        totalAmount: session.amount_total / 100,
        stripeSessionId: session.id,
        address: session.customer_details.address,
        status: "paid",
      });

      await order.save();

      const userId = session.metadata.userId;
      await User.findByIdAndUpdate(userId, { cartItems: [] });

      console.log("Order created and cart cleared via Webhook!");
    } catch (error) {
      console.error("Error processing webhook order:", error);
      return res.status(500).json({ error: "Error processing order" });
    }
  }

  res.status(200).send();
};
export const checkoutSuccess = async (req, res) => {
  try {
    const { sessionId } = req.body;
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status === "paid") {
      const existingOrder = await Order.findOne({ stripeSessionId: sessionId });
      if (existingOrder) {
        return res.status(200).json({
          success: true,
          message: "Order already confirmed",
          orderId: existingOrder._id,
        });
      }

      const userId = session.metadata.userId;
      const user = await User.findById(userId);

      if (!user) return res.status(404).json({ message: "User not found" });
      const newOrder = new Order({
        user: userId,
        products: user.cartItems.map(item => ({
          product: item.product,
          quantity: item.quantity,
          size: item.size,
          price: item.price,
        })),
        totalAmount: session.amount_total / 100,
        stripeSessionId: sessionId,
        address: user.address,
        status: "processing",
      });

      await newOrder.save();

      user.cartItems = [];
      await user.save();

      res.status(200).json({
        success: true,
        message: "Payment successful, order created, and cart cleared",
        orderId: newOrder._id,
      });
    } else {
      res.status(400).json({ message: "Payment not completed" });
    }
  } catch (error) {
    console.error("Error in checkout success:", error);
    res.status(500).json({ message: "Error processing successful checkout" });
  }
};
