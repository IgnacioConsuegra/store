import DailyStats from "../models/DailyStats";
import Order from "../models/Order";
import Product from "../models/Product";

export async function getDashboardData(startDate, endDate) {
  const analytics = await DailyStats.aggregate([
    {
      $match: {
        date: { $gte: startDate, $lte: endDate },
      },
    },
    {
      $group: {
        _id: null,

        totalGrossSales: { $sum: "$financials.grossSales" },
        totalNetSales: { $sum: "$financials.netSales" },
        totalShippingCost: { $sum: "$financials.shippingCost" },
        totalOrders: { $sum: "$volume.totalOrders" },
        totalUnits: { $sum: "$volume.totalUnits" },

        statusBreakdown: {
          $sum: {
            pending: { $sum: "$orderStatus.pending" },
            shipped: { $sum: "$orderStatus.shipped" },
            returned: { $sum: "$orderStatus.returned" },
            cancelled: { $sum: "$orderStatus.cancelled" },
          },
        },

        dailyTrend: {
          $push: {
            date: "$date",
            sales: "$financials.grossSales",
            orders: "$volume.totalOrders",
            shipping: "$financials.shippingCost",
            status: "$orderStatus",
          },
        },

        allProducts: { $push: "$productsSold" },
        allCategories: { $push: { $objectToArray: "$categoryBreakdown" } },
      },
    },
    {
      $project: {
        _id: 0,
        totalGrossSales: 1,
        totalNetSales: 1,
        totalShippingCost: 1,
        totalOrders: 1,
        totalUnits: 1,
        statusBreakdown: 1,
        dailyTrend: 1,
        avgOrderValue: {
          $cond: [
            { $eq: ["$totalOrders", 0] },
            0,
            { $divide: ["$totalGrossSales", "$totalOrders"] },
          ],
        },
        allProducts: 1,
        allCategories: 1,
      },
    },
  ]);

  const stats = analytics[0] || {};

  const productMap = {};
  const categoryMap = {};

  if (stats.allProducts) {
    stats.allProducts.flat().forEach(p => {
      if (!productMap[p.productId]) {
        productMap[p.productId] = { ...p, revenue: 0, quantity: 0 };
      }
      productMap[p.productId].revenue += p.revenue;
      productMap[p.productId].quantity += p.quantity;
    });
  }

  if (stats.allCategories) {
    stats.allCategories.flat().forEach(c => {
      if (!categoryMap[c.k]) categoryMap[c.k] = 0;
      categoryMap[c.k] += c.v.revenue;
    });
  }

  const topProductsBySales = Object.values(productMap)
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 10);
  const topProductsByRevenue = Object.values(productMap)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 10);

  const pendingOrdersList = await Order.find({ status: "pending" })
    .select("orderId customerName totalAmount createdAt status items")
    .sort({ createdAt: 1 })
    .limit(50);

  const lowStockProducts = await Product.find({ stock: { $lte: 10 } }).select(
    "name stock image price",
  );

  return {
    analytics: {
      financials: {
        gross: stats.totalGrossSales || 0,
        net: stats.totalNetSales || 0,
        shipping: stats.totalShippingCost || 0,
        aov: stats.avgOrderValue || 0,
      },
      volume: {
        orders: stats.totalOrders || 0,
        units: stats.totalUnits || 0,
      },
      statusActivity: stats.statusBreakdown || {},
      trends: stats.dailyTrend || [],
      topProducts: {
        byQuantity: topProductsBySales,
        byRevenue: topProductsByRevenue,
      },
      categories: categoryMap,
    },
    operations: {
      pendingOrders: pendingOrdersList,
      lowStock: lowStockProducts,
    },
  };
}
