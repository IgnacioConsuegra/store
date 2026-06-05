import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, BookOpen } from "lucide-react";
import { useUserStore } from "../../stores/useUserStore";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useUserStore();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await login(formData.email, formData.password);
    console.log(result);
    setLoading(false);

    if (result.status === 201) {
      navigate("/");
    } else {
      setError(result.error || "Login failed. Please try again.");
    }
  };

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
            Welcome Back
          </h2>
          <p className="text-ink/60">Sign in to your account to continue</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="space-y-4">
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
                  className="w-full pl-11 pr-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary bg-white"
                  placeholder="scholar@academia.edu"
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
                  className="w-full pl-11 pr-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary bg-white"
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

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between">
            <Link
              to="#"
              className="text-sm text-primary hover:text-primary-dark"
            >
              Forgot password?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-paper font-medium rounded-sm hover:bg-primary-dark transition-colors disabled:bg-ink/20 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Demo Accounts */}
          <div className="mt-4 p-4 bg-white border border-academia/10 rounded-sm">
            <p className="text-xs text-ink/60 mb-2">Demo accounts:</p>
            <div className="space-y-1 text-xs">
              <p className="text-ink/70">
                <span className="font-medium">Customer:</span> user@demo.com
              </p>
              <p className="text-ink/70">
                <span className="font-medium">Admin:</span> admin@demo.com
              </p>
              <p className="text-ink/50 italic mt-1">Password: any</p>
            </div>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-ink/60">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-primary hover:text-primary-dark font-medium"
            >
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
