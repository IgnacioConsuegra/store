import DailyStats from "@/models/DailyStats";

export async function updateAnalyticsOnOrder(order) {
  const today = new Date().toISOString().split("T")[0];

  const categoryUpdates = {};
  const productsList = [];

  order.items.forEach(item => {
    const revKey = `categoryBreakdown.${item.category}.revenue`;
    const qtyKey = `categoryBreakdown.${item.category}.quantity`;

    categoryUpdates[revKey] = item.price * item.quantity;
    categoryUpdates[qtyKey] = item.quantity;

    productsList.push({
      productId: item.productId,
      name: item.name,
      image: item.image,
      revenue: item.price * item.quantity,
      quantity: item.quantity,
    });
  });

  await DailyStats.findOneAndUpdate(
    { date: today },
    {
      $inc: {
        "financials.grossSales": order.totalAmount,
        "financials.netSales": order.totalAmount - (order.discount || 0),
        "financials.shippingCost": order.shippingCost || 0,
        "volume.totalOrders": 1,
        "volume.totalUnits": order.items.reduce(
          (acc, i) => acc + i.quantity,
          0,
        ),
        "orderStatus.pending": 1,
        ...categoryUpdates,
      },
      $push: { productsSold: { $each: productsList } },
    },
    { upsert: true, new: true },
  );
}

export async function updateAnalyticsOnStatusChange(status) {
  const today = new Date().toISOString().split("T")[0];
  const update = {};

  if (status === "shipped") update["orderStatus.shipped"] = 1;
  if (status === "returned") update["orderStatus.returned"] = 1;
  if (status === "cancelled") update["orderStatus.cancelled"] = 1;

  if (Object.keys(update).length > 0) {
    await DailyStats.findOneAndUpdate(
      { date: today },
      { $inc: update },
      { upsert: true },
    );
  }
}
