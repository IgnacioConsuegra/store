import mongoose from "mongoose";

const DailyStatsSchema = new mongoose.Schema(
  {
    date: { type: String, required: true, unique: true, index: true },

    financials: {
      grossSales: { type: Number, default: 0 },
      netSales: { type: Number, default: 0 },
      shippingCost: { type: Number, default: 0 },
      refundedAmount: { type: Number, default: 0 },
    },

    volume: {
      totalOrders: { type: Number, default: 0 },
      totalUnits: { type: Number, default: 0 },
      aov: { type: Number, default: 0 },
    },

    orderStatus: {
      pending: { type: Number, default: 0 },
      shipped: { type: Number, default: 0 },
      returned: { type: Number, default: 0 },
      cancelled: { type: Number, default: 0 },
    },

    categoryBreakdown: {
      type: Map,
      of: new mongoose.Schema(
        {
          revenue: { type: Number, default: 0 },
          quantity: { type: Number, default: 0 },
        },
        { _id: false },
      ),
      default: {},
    },

    productsSold: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
        name: String,
        image: String,
        revenue: { type: Number, default: 0 },
        quantity: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true },
);

export default mongoose.models.DailyStats ||
  mongoose.model("DailyStats", DailyStatsSchema);
