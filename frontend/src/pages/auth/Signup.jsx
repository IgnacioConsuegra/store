import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, Phone, MapPin, BookOpen } from "lucide-react";
import { useStore } from "../../contexts/StoreContext";
import { useUserStore } from "../../stores/useUserStore.js";
const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useUserStore();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    address: {
      street: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
    },
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);

    const result = await signup(formData);

    setLoading(false);
    console.log("Frontend result", result);
    if (result.status === 201) {
      navigate("/");
    } else {
      setError(result.error || "Signup failed. Please try again.");
    }
  };

  const inputClasses =
    "w-full pl-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary bg-white";
  const iconInputClasses =
    "w-full pl-11 pr-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary bg-white";

  return (
    <div className="min-h-screen bg-paper flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-sm flex items-center justify-center">
              <BookOpen className="w-10 h-10 text-paper" strokeWidth={1.5} />
            </div>
          </div>
          <h2 className="font-serif text-4xl font-bold text-ink mb-2">
            Join Academia
          </h2>
          <p className="text-ink/60">Create your account to start shopping</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-4">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-ink mb-2"
              >
                Full Name
              </label>
              <div className="relative">
                <User
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
                  strokeWidth={1.5}
                />
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={iconInputClasses}
                  placeholder="John Doe"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-ink mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
                  strokeWidth={1.5}
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={iconInputClasses}
                  placeholder="scholar@academia.edu"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-ink mb-2"
              >
                Phone Number
              </label>
              <div className="relative">
                <Phone
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
                  strokeWidth={1.5}
                />
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className={iconInputClasses}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <label className="block text-sm font-medium text-ink">
                Address Details
              </label>

              <div className="relative">
                <MapPin
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
                  strokeWidth={1.5}
                />
                <input
                  name="street"
                  type="text"
                  required
                  value={formData.address.street}
                  onChange={handleChange}
                  className={iconInputClasses}
                  placeholder="Street Address (e.g. 20 Oak Avenue)"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  name="city"
                  type="text"
                  required
                  value={formData.address.city}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="City"
                />
                <input
                  name="state"
                  type="text"
                  required
                  value={formData.address.state}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="State/Province"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  name="zipCode"
                  type="text"
                  required
                  value={formData.address.zipCode}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Zip Code"
                />
                <input
                  name="country"
                  type="text"
                  required
                  value={formData.address.country}
                  onChange={handleChange}
                  className={inputClasses}
                  placeholder="Country"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-ink mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
                  strokeWidth={1.5}
                />
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className={iconInputClasses}
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-ink mb-2"
              >
                Confirm Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
                  strokeWidth={1.5}
                />
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={iconInputClasses}
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-sm">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Terms */}
          <div className="flex items-start">
            <input
              type="checkbox"
              required
              className="w-4 h-4 mt-1 text-primary focus:ring-primary border-academia/20 rounded"
            />
            <label className="ml-2 text-sm text-ink/70">
              I agree to the{" "}
              <Link to="#" className="text-primary hover:text-primary-dark">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link to="#" className="text-primary hover:text-primary-dark">
                Privacy Policy
              </Link>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-paper font-medium rounded-sm hover:bg-primary-dark transition-colors disabled:bg-ink/20 disabled:cursor-not-allowed"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>

          {/* Sign In Link */}
          <p className="text-center text-sm text-ink/60">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary hover:text-primary-dark font-medium"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
