import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Search, Menu, X, BookOpen } from "lucide-react";
import { useState } from "react";
import { useStore } from "../../contexts/StoreContext";
import { useUserStore } from "../../stores/useUserStore";
const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getCartCount } = useStore();
  const { user, logout } = useUserStore();
  const location = useLocation();
  const cartCount = getCartCount();
  const navigate = useNavigate();
  const isActive = path => location.pathname === path;

  const navigation = [
    { name: "Home", path: "/" },
    { name: "Categories", path: "/products" },
    { name: "About", path: "#" },
  ];
  const handleLogout = async () => {
    const res = await logout();
    console.log("Response : ", res);
    if (res.status === 201) {
      navigate("/");
    }
  };
  // const { user, logout } = useUserStore();
  // const { cart } = useCartStore();
  // const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const linkClass =
    "text-paper hover:text-accent transition-colors duration-300 font-medium text-sm uppercase tracking-wide";

  return (
    <header className="sticky top-0 z-50 bg-paper border-b border-academia/10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center transition-transform group-hover:scale-105">
              <BookOpen className="w-6 h-6 text-paper" strokeWidth={1.5} />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-2xl font-serif font-bold text-ink tracking-tight">
                Academia
              </h1>
              <p className="text-xs text-ink/60 tracking-widest uppercase">
                Clothier
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map(item => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-sm font-medium tracking-wide transition-colors relative group ${
                  isActive(item.path)
                    ? "text-primary"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                {item.name}
                <span
                  className={`absolute -bottom-1 left-0 w-full h-0.5 bg-primary transition-transform origin-left ${
                    isActive(item.path)
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link
              to="/products"
              className="p-2 text-ink/70 hover:text-ink transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" strokeWidth={1.5} />
            </Link>

            <Link
              to="/cart"
              className="relative p-2 text-ink/70 hover:text-ink transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-paper text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group">
                <Link
                  to="/profile"
                  className="p-2 text-ink/70 hover:text-ink transition-colors"
                  aria-label="Profile"
                >
                  <User className="w-5 h-5" strokeWidth={1.5} />
                </Link>
                <div className="absolute right-0 top-full mt-2 w-48 bg-paper border border-academia/10 rounded-sm shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <div className="p-3 border-b border-academia/10">
                    <p className="text-sm font-medium text-ink">{user.name}</p>
                    <p className="text-xs text-ink/60">{user.email}</p>
                  </div>
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-ink/70 hover:bg-primary/5 transition-colors"
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-sm text-ink/70 hover:bg-primary/5 transition-colors"
                  >
                    Orders
                  </Link>
                  {user.role === "admin" && (
                    <Link
                      to="/admin"
                      className="block px-4 py-2 text-sm text-accent hover:bg-primary/5 transition-colors"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-ink/70 hover:bg-primary/5 transition-colors border-t border-academia/10"
                  >
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden sm:block px-5 py-2 bg-academia text-paper text-sm font-medium rounded-sm hover:bg-primary transition-colors"
              >
                Sign In
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-ink/70 hover:text-ink transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-academia/10 py-4 animate-slide-in">
            <nav className="flex flex-col gap-4">
              {navigation.map(item => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-sm font-medium py-2 ${
                    isActive(item.path) ? "text-primary" : "text-ink/70"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              {!user && (
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="text-sm font-medium text-ink/70 py-2"
                >
                  Sign In
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default NavBar;
