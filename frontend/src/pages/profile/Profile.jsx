import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Edit2,
  Save,
  X,
} from "lucide-react";
import { useUserStore } from "../../stores/useUserStore";

const Profile = () => {
  const navigate = useNavigate();
  const { user, orders, updateProfile, getMyOrders, logout } = useUserStore();
  const [isEditing, setIsEditing] = useState(false);

  // Modificación 1: Inicializar address como objeto
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
    },
  });

  const [activeTab, setActiveTab] = useState("profile");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    // Modificación 2: Cargar los datos del usuario asegurando que address sea un objeto
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      address: user.address || {
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
      },
    });
    getMyOrders();
  }, [user, navigate, getMyOrders]);

  // Modificación 3: HandleChange inteligente para detectar campos de dirección
  const handleChange = e => {
    const { name, value } = e.target;
    const addressFields = ["street", "city", "state", "zipCode", "country"];

    if (addressFields.includes(name)) {
      setFormData({
        ...formData,
        address: {
          ...formData.address,
          [name]: value,
        },
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSave = async () => {
    const result = await updateProfile(formData);
    if (result.success) {
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    // Restaurar los datos originales del store
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone || "",
      address: user.address || {
        street: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
      },
    });
    setIsEditing(false);
  };

  const getStatusColor = status => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800";
      case "shipped":
        return "bg-blue-100 text-blue-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-ink/10 text-ink";
    }
  };

  // Clases CSS reutilizables
  const inputBaseClasses =
    "w-full py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary bg-white disabled:bg-paper disabled:text-ink/60";
  const iconInputClasses = `${inputBaseClasses} pl-11 pr-4`;
  const simpleInputClasses = `${inputBaseClasses} pl-4 pr-4`;

  if (!user) return null;

  return (
    <div className="min-h-screen bg-paper py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-2">
            My Account
          </h1>
          <p className="text-ink/60">
            Manage your profile and view your orders
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-8 border-b border-academia/10">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab("profile")}
              className={`pb-4 px-2 font-medium transition-colors relative ${
                activeTab === "profile"
                  ? "text-primary"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              Profile Information
              {activeTab === "profile" && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("orders")}
              className={`pb-4 px-2 font-medium transition-colors relative ${
                activeTab === "orders"
                  ? "text-primary"
                  : "text-ink/60 hover:text-ink"
              }`}
            >
              Order History
              {activeTab === "orders" && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary" />
              )}
            </button>
          </div>
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="max-w-2xl">
            <div className="bg-white p-8 rounded-sm border border-academia/10">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-2xl font-bold text-ink">
                  Personal Information
                </h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 px-4 py-2 text-primary hover:bg-primary/5 rounded-sm transition-colors"
                  >
                    <Edit2 className="w-4 h-4" strokeWidth={1.5} />
                    Edit
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-4 py-2 bg-primary text-paper rounded-sm hover:bg-primary-dark transition-colors"
                    >
                      <Save className="w-4 h-4" strokeWidth={1.5} />
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 px-4 py-2 border border-academia/20 rounded-sm hover:bg-ink/5 transition-colors"
                    >
                      <X className="w-4 h-4" strokeWidth={1.5} />
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
                      strokeWidth={1.5}
                    />
                    <input
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className={iconInputClasses}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
                      strokeWidth={1.5}
                    />
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={!isEditing} // Generalmente el email no se debería editar fácilmente, pero depende de tu lógica
                      className={iconInputClasses}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-ink mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
                      strokeWidth={1.5}
                    />
                    <input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className={iconInputClasses}
                    />
                  </div>
                </div>

                {/* Modificación 4: Address Section Desglosada */}
                <div className="pt-2 border-t border-academia/10 mt-4">
                  <h3 className="font-medium text-ink mb-4">Address Details</h3>

                  {/* Street */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-ink mb-2">
                      Street Address
                    </label>
                    <div className="relative">
                      <MapPin
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
                        strokeWidth={1.5}
                      />
                      <input
                        name="street"
                        type="text"
                        value={formData.address?.street || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={iconInputClasses}
                        placeholder="123 Main St"
                      />
                    </div>
                  </div>

                  {/* City & State Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-2">
                        City
                      </label>
                      <input
                        name="city"
                        type="text"
                        value={formData.address?.city || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={simpleInputClasses}
                        placeholder="New York"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink mb-2">
                        State/Province
                      </label>
                      <input
                        name="state"
                        type="text"
                        value={formData.address?.state || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={simpleInputClasses}
                        placeholder="NY"
                      />
                    </div>
                  </div>

                  {/* Zip & Country Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-2">
                        Zip Code
                      </label>
                      <input
                        name="zipCode"
                        type="text"
                        value={formData.address?.zipCode || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={simpleInputClasses}
                        placeholder="10001"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-ink mb-2">
                        Country
                      </label>
                      <input
                        name="country"
                        type="text"
                        value={formData.address?.country || ""}
                        onChange={handleChange}
                        disabled={!isEditing}
                        className={simpleInputClasses}
                        placeholder="United States"
                      />
                    </div>
                  </div>
                </div>

                {/* Account Info */}
                <div className="pt-6 border-t border-academia/10">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-ink mb-1">
                        Account Type
                      </p>
                      <p className="text-ink/60 capitalize">{user.role}</p>
                    </div>
                    <button
                      onClick={logout}
                      className="px-6 py-2 border border-red-500 text-red-500 rounded-sm hover:bg-red-50 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div>
            <h2 className="font-serif text-2xl font-bold text-ink mb-6">
              Order History
            </h2>

            {orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map(order => (
                  <div
                    key={order.id}
                    className="bg-white p-6 rounded-sm border border-academia/10"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-serif text-lg font-semibold text-ink">
                            Order #{order.id}
                          </h3>
                          <span
                            className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}
                          >
                            {order.status}
                          </span>
                        </div>
                        <p className="text-sm text-ink/60">
                          {new Date(order.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            },
                          )}
                        </p>
                      </div>
                      <div className="mt-4 md:mt-0 text-left md:text-right">
                        <p className="font-serif text-2xl font-bold text-ink">
                          ${order.total.toFixed(2)}
                        </p>
                        <p className="text-sm text-ink/60">
                          {order.items.length}{" "}
                          {order.items.length === 1 ? "item" : "items"}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-academia/10">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-4">
                          <div className="w-16 h-20 bg-paper rounded-sm overflow-hidden flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-ink truncate">
                              {item.name}
                            </p>
                            <p className="text-sm text-ink/60">
                              {item.category}
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="font-medium text-ink">
                              ${item.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-sm border border-academia/10 text-center">
                <Package
                  className="w-16 h-16 text-ink/20 mx-auto mb-4"
                  strokeWidth={1}
                />
                <p className="text-ink/60 mb-4">No orders yet</p>
                <button
                  onClick={() => navigate("/products")}
                  className="px-6 py-3 bg-primary text-paper rounded-sm hover:bg-primary-dark transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
