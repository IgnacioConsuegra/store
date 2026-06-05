import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  ShoppingBag,
  Users,
  DollarSign,
  Package,
  Plus,
  Edit,
  Trash2,
} from "lucide-react";
import { useStore } from "../../contexts/StoreContext";
import { useUserStore } from "../../stores/useUserStore";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { products, orders, createProduct, updateProduct, deleteProduct } =
    useStore();
  const { user } = useUserStore();
  const [activeTab, setActiveTab] = useState("analytics");
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: "",
    sizes: [],
    colors: [],
    material: "",
    stock: "",
  });

  useEffect(() => {
    if (!user || user.role !== "admin") {
      navigate("/");
    }
  }, [user, navigate]);

  // Mock analytics data
  const salesData = [
    { month: "Jan", sales: 4200, orders: 42 },
    { month: "Feb", sales: 5100, orders: 51 },
    { month: "Mar", sales: 6800, orders: 68 },
    { month: "Apr", sales: 5900, orders: 59 },
    { month: "May", sales: 7200, orders: 72 },
    { month: "Jun", sales: 8100, orders: 81 },
  ];

  const categoryData = [
    { name: "Blazers", value: 22 },
    { name: "Shirts", value: 18 },
    { name: "Trousers", value: 15 },
    { name: "Sweaters", value: 20 },
    { name: "Accessories", value: 25 },
  ];

  const COLORS = ["#3A4D39", "#B8860B", "#2C2420", "#6B7F68", "#D4AF37"];

  const totalRevenue = salesData.reduce((sum, item) => sum + item.sales, 0);
  const totalOrders = salesData.reduce((sum, item) => sum + item.orders, 0);
  const totalProducts = products.length;
  const avgOrderValue = totalRevenue / totalOrders;

  const handleProductSubmit = async e => {
    e.preventDefault();

    const productData = {
      ...productForm,
      price: parseFloat(productForm.price),
      stock: parseInt(productForm.stock),
      sizes: productForm.sizes.split(",").map(s => s.trim()),
      colors: productForm.colors.split(",").map(c => c.trim()),
    };

    if (editingProduct) {
      await updateProduct(editingProduct.id, productData);
    } else {
      await createProduct(productData);
    }

    setShowProductForm(false);
    setEditingProduct(null);
    setProductForm({
      name: "",
      category: "",
      price: "",
      description: "",
      image: "",
      sizes: [],
      colors: [],
      material: "",
      stock: "",
    });
  };

  const handleEdit = product => {
    setEditingProduct(product);
    setProductForm({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      description: product.description,
      image: product.image,
      sizes: product.sizes.join(", "),
      colors: product.colors.join(", "),
      material: product.material,
      stock: product.stock.toString(),
    });
    setShowProductForm(true);
  };

  const handleDelete = async productId => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(productId);
    }
  };

  if (!user || user.role !== "admin") return null;

  return (
    <div className="min-h-screen bg-paper py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-2">
            Admin Dashboard
          </h1>
          <p className="text-ink/60">
            Manage your store and analyze performance
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 border-b border-academia/10">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("analytics")}
              className={`pb-4 px-2 font-medium transition-colors relative ${
                activeTab === "analytics"
                  ? "text-primary"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              Analytics
              {activeTab === "analytics" && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("products")}
              className={`pb-4 px-2 font-medium transition-colors relative ${
                activeTab === "products"
                  ? "text-primary"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              Products
              {activeTab === "products" && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />
              )}
            </button>
          </div>
        </div>

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-sm border border-academia/10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <DollarSign
                      className="w-6 h-6 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                  <TrendingUp
                    className="w-5 h-5 text-green-500"
                    strokeWidth={1.5}
                  />
                </div>
                <p className="text-ink/60 text-sm mb-1">Total Revenue</p>
                <p className="font-serif text-3xl font-bold text-ink">
                  ${totalRevenue.toLocaleString()}
                </p>
              </div>

              <div className="bg-white p-6 rounded-sm border border-academia/10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <ShoppingBag
                      className="w-6 h-6 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                  <TrendingUp
                    className="w-5 h-5 text-green-500"
                    strokeWidth={1.5}
                  />
                </div>
                <p className="text-ink/60 text-sm mb-1">Total Orders</p>
                <p className="font-serif text-3xl font-bold text-ink">
                  {totalOrders}
                </p>
              </div>

              <div className="bg-white p-6 rounded-sm border border-academia/10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Package
                      className="w-6 h-6 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <p className="text-ink/60 text-sm mb-1">Total Products</p>
                <p className="font-serif text-3xl font-bold text-ink">
                  {totalProducts}
                </p>
              </div>

              <div className="bg-white p-6 rounded-sm border border-academia/10">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  </div>
                </div>
                <p className="text-ink/60 text-sm mb-1">Avg Order Value</p>
                <p className="font-serif text-3xl font-bold text-ink">
                  ${avgOrderValue.toFixed(0)}
                </p>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Sales Chart */}
              <div className="bg-white p-6 rounded-sm border border-academia/10">
                <h3 className="font-serif text-xl font-bold text-ink mb-6">
                  Sales Trend
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="sales"
                      stroke="#3A4D39"
                      strokeWidth={2}
                      name="Sales ($)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Orders Chart */}
              <div className="bg-white p-6 rounded-sm border border-academia/10">
                <h3 className="font-serif text-xl font-bold text-ink mb-6">
                  Orders by Month
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                    <XAxis dataKey="month" stroke="#666" />
                    <YAxis stroke="#666" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="orders" fill="#3A4D39" name="Orders" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Category Distribution */}
            <div className="bg-white p-6 rounded-sm border border-academia/10">
              <h3 className="font-serif text-xl font-bold text-ink mb-6">
                Sales by Category
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Low Stock Alert */}
            <div className="bg-white p-6 rounded-sm border border-academia/10">
              <h3 className="font-serif text-xl font-bold text-ink mb-4">
                Low Stock Alert
              </h3>
              <div className="space-y-3">
                {products
                  .filter(p => p.stock < 10)
                  .map(product => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between p-3 bg-paper rounded-sm"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div>
                          <p className="font-medium text-ink">{product.name}</p>
                          <p className="text-sm text-ink/60">
                            {product.category}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-accent font-bold">
                          {product.stock} left
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-2xl font-bold text-ink">
                Product Management
              </h2>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setShowProductForm(!showProductForm);
                }}
                className="flex items-center gap-2 px-6 py-3 bg-primary text-paper rounded-sm hover:bg-primary-dark transition-colors"
              >
                <Plus className="w-5 h-5" strokeWidth={1.5} />
                Add Product
              </button>
            </div>

            {/* Product Form */}
            {showProductForm && (
              <div className="bg-white p-6 rounded-sm border border-academia/10">
                <h3 className="font-serif text-xl font-bold text-ink mb-6">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h3>
                <form
                  onSubmit={handleProductSubmit}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.name}
                      onChange={e =>
                        setProductForm({ ...productForm, name: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">
                      Category *
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.category}
                      onChange={e =>
                        setProductForm({
                          ...productForm,
                          category: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">
                      Price *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={productForm.price}
                      onChange={e =>
                        setProductForm({
                          ...productForm,
                          price: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">
                      Stock *
                    </label>
                    <input
                      type="number"
                      required
                      value={productForm.stock}
                      onChange={e =>
                        setProductForm({
                          ...productForm,
                          stock: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">
                      Material *
                    </label>
                    <input
                      type="text"
                      required
                      value={productForm.material}
                      onChange={e =>
                        setProductForm({
                          ...productForm,
                          material: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">
                      Image URL *
                    </label>
                    <input
                      type="url"
                      required
                      value={productForm.image}
                      onChange={e =>
                        setProductForm({
                          ...productForm,
                          image: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">
                      Sizes (comma separated) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="S, M, L, XL"
                      value={productForm.sizes}
                      onChange={e =>
                        setProductForm({
                          ...productForm,
                          sizes: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">
                      Colors (comma separated) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Black, Navy, Brown"
                      value={productForm.colors}
                      onChange={e =>
                        setProductForm({
                          ...productForm,
                          colors: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-ink mb-2">
                      Description *
                    </label>
                    <textarea
                      required
                      rows="3"
                      value={productForm.description}
                      onChange={e =>
                        setProductForm({
                          ...productForm,
                          description: e.target.value,
                        })
                      }
                      className="w-full px-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="md:col-span-2 flex gap-4">
                    <button
                      type="submit"
                      className="px-6 py-3 bg-primary text-paper rounded-sm hover:bg-primary-dark transition-colors"
                    >
                      {editingProduct ? "Update Product" : "Add Product"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowProductForm(false);
                        setEditingProduct(null);
                      }}
                      className="px-6 py-3 border border-academia/20 rounded-sm hover:bg-ink/5 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Products Table */}
            <div className="bg-white rounded-sm border border-academia/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-paper border-b border-academia/10">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-ink">
                        Product
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-ink">
                        Category
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-ink">
                        Price
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-ink">
                        Stock
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-ink">
                        Rating
                      </th>
                      <th className="px-6 py-4 text-right text-sm font-semibold text-ink">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-academia/10">
                    {products.map(product => (
                      <tr
                        key={product.id}
                        className="hover:bg-paper/50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded"
                            />
                            <div>
                              <p className="font-medium text-ink">
                                {product.name}
                              </p>
                              <p className="text-sm text-ink/60">
                                {product.material}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-ink/70">
                          {product.category}
                        </td>
                        <td className="px-6 py-4 font-medium text-ink">
                          ${product.price.toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`px-2 py-1 text-xs font-medium rounded ${
                              product.stock < 5
                                ? "bg-red-100 text-red-800"
                                : product.stock < 10
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-green-100 text-green-800"
                            }`}
                          >
                            {product.stock}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-ink/70">
                          ⭐ {product.rating} ({product.reviews})
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleEdit(product)}
                              className="p-2 text-primary hover:bg-primary/5 rounded transition-colors"
                            >
                              <Edit className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                            <button
                              onClick={() => handleDelete(product.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                            >
                              <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
