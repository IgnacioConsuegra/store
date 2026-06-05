import mongoose from "mongoose";

const nodeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      default: "All",
    },
    imgUrl: {
      type: [String],
      default: [],
    },
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    sold: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { _id: false },
);

nodeSchema.add({
  children: [nodeSchema],
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      min: 0,
      required: true,
    },
    images: {
      type: [String],
      required: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    properties: {
      type: nodeSchema,
      default: () => ({ name: "All", children: [] }),
    },
  },
  {
    timestamps: true,
  },
);

const findNodeDFS = (node, targetName) => {
  if (node.name === targetName) {
    return node;
  }
  if (node.children && node.children.length > 0) {
    for (let child of node.children) {
      const found = findNodeDFS(child, targetName);
      if (found) return found;
    }
  }
  return null;
};
const removeNodeDFS = (parentNode, targetName) => {
  const index = parentNode.children.findIndex(
    child => child.name === targetName,
  );

  if (index !== -1) {
    parentNode.children.splice(index, 1);
    return true;
  }

  for (let child of parentNode.children) {
    const deleted = removeNodeDFS(child, targetName);
    if (deleted) return true;
  }

  return false;
};

const findNodeByPath = (rootNode, path) => {
  if (!path || path.length === 0) return null;
  if (path[0] !== rootNode.name) return null;
  if (path.length === 1) return rootNode;

  let currentNode = rootNode;

  for (let i = 1; i < path.length; i++) {
    const targetName = path[i];
    const childNode = currentNode.children.find(c => c.name === targetName);

    if (!childNode) return null;
    currentNode = childNode;
  }

  return currentNode;
};
productSchema.methods.addVariant = function (pathArray, nodeData) {
  const parentNode = findNodeByPath(this.properties, pathArray);

  if (parentNode) {
    const exists = parentNode.children.some(
      child => child.name === nodeData.name,
    );

    if (exists) {
      throw new Error(
        `Variant "${nodeData.name}" already exists in path "${pathArray.join("->")}".`,
      );
    }

    parentNode.children.push(nodeData);
    this.markModified("properties");
    return true;
  } else {
    console.error(`[ERROR] Path not found: "${pathArray.join(" -> ")}"`);
    return false;
  }
};

productSchema.methods.getVariants = function (pathArray) {
  const root = this.properties;

  if (!pathArray || pathArray.length === 0) {
    return root.children;
  }

  const node = findNodeByPath(root, pathArray);
  return node ? node.children : null;
};

productSchema.methods.deleteVariant = function (targetPath) {
  if (!targetPath || targetPath.length <= 1) {
    throw new Error("Cannot delete root or empty path");
  }

  const parentPath = targetPath.slice(0, -1);
  const targetName = targetPath[targetPath.length - 1];

  const parentNode = findNodeByPath(this.properties, parentPath);

  if (parentNode) {
    const index = parentNode.children.findIndex(
      child => child.name === targetName,
    );
    if (index !== -1) {
      parentNode.children.splice(index, 1);
      this.markModified("properties");
      return true;
    }
  }
  return false;
};

productSchema.methods.updateVariant = function (targetPath, updateData) {
  const node = findNodeByPath(this.properties, targetPath);

  if (!node) {
    return false;
  }

  if (updateData.stock !== undefined) node.stock = updateData.stock;
  if (updateData.sold !== undefined) node.sold = updateData.sold;
  if (updateData.imgUrl !== undefined) node.imgUrl = updateData.imgUrl;

  if (updateData.name && updateData.name !== node.name) {
    if (targetPath.length > 1) {
      const parentPath = targetPath.slice(0, -1);
      const parentNode = findNodeByPath(this.properties, parentPath);

      if (parentNode) {
        const siblingExists = parentNode.children.some(
          child => child.name === updateData.name && child !== node,
        );

        if (siblingExists) {
          throw new Error(
            `Cannot rename to "${updateData.name}", it already exists in this level.`,
          );
        }
      }
    }
    node.name = updateData.name;
  }

  this.markModified("properties");
  return true;
};
const Product = mongoose.model("Product", productSchema);

export default Product;
