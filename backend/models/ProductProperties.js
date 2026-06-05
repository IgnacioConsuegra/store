import mongoose from "mongoose";

const productPropertiesSchema = new mongoose.Schema({
  allProperties: {
    type: Map,
    of: {
      type: Map,
      of: Object,
    },
  },
});

const ProductProperties = mongoose.model("Product", productPropertiesSchema);
export default ProductProperties;
