import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Shield, Truck, Award } from "lucide-react";
import { useStore } from "../../contexts/StoreContext";
import ProductCard from "../../components/common/ProductCard";
import { categories } from "../../data/mockData";
import { useProductStore } from "../../stores/useProductStore";
import { useEffect } from "react";
const Home = () => {
  const { products, fetchProducts, categories, getCategories } =
    useProductStore();

  const featuredProducts = products.slice(0, 4);
  useEffect(() => {
    fetchProducts();
    getCategories();
  }, []);
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1920"
            alt="Library"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-academia/95 via-academia/80 to-academia/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-accent" />
              <span className="text-accent text-sm tracking-[0.3em] uppercase font-light">
                Est. 2024
              </span>
            </div>

            <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-bold text-paper mb-6 leading-[0.95] tracking-tight">
              Where Wisdom
              <br />
              Meets Style
            </h1>

            <p className="text-paper/80 text-lg md:text-xl leading-relaxed mb-8 max-w-xl font-light">
              Curating timeless pieces for the modern scholar. Discover a
              collection that honors tradition while embracing contemporary
              elegance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-paper text-academia font-medium rounded-sm hover:bg-accent hover:text-paper transition-all duration-300"
              >
                Explore Collection
                <ArrowRight
                  className="w-5 h-5 transition-transform group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>

              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-paper text-paper font-medium rounded-sm hover:bg-paper hover:text-academia transition-all duration-300"
              >
                New Arrivals
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-paper/20">
              <div>
                <p className="font-serif text-3xl font-bold text-paper mb-1">
                  500+
                </p>
                <p className="text-paper/60 text-sm">Curated Pieces</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-paper mb-1">
                  98%
                </p>
                <p className="text-paper/60 text-sm">Satisfaction</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-paper mb-1">
                  5K+
                </p>
                <p className="text-paper/60 text-sm">Scholars</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 border-2 border-paper/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-paper/50 rounded-full" />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-4">
              Shop by Category
            </h2>
            <p className="text-ink/60 text-lg max-w-2xl mx-auto">
              Discover our carefully curated collections, each piece selected
              for its timeless appeal and exceptional quality.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <Link
                key={category.name}
                to="/products"
                className="group relative overflow-hidden rounded-sm bg-paper border border-academia/10 p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:bg-primary/10 transition-colors" />

                <div className="relative">
                  <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                    <BookOpen
                      className="w-6 h-6 text-primary group-hover:text-paper"
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-ink mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-ink/50 text-sm">{category.count} items</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-4">
                Featured Collection
              </h2>
              <p className="text-ink/60 text-lg">
                Handpicked essentials for the discerning scholar
              </p>
            </div>
            <Link
              to="/products"
              className="hidden md:inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
            >
              View All
              <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <div
                key={product._id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-primary font-medium"
            >
              View All Products
              <ArrowRight className="w-5 h-5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink mb-2">
                Free Shipping
              </h3>
              <p className="text-ink/60 text-sm">On orders over $200</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink mb-2">
                Secure Payment
              </h3>
              <p className="text-ink/60 text-sm">100% secure transactions</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink mb-2">
                Premium Quality
              </h3>
              <p className="text-ink/60 text-sm">Curated with care</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-primary" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-semibold text-ink mb-2">
                Expert Curation
              </h3>
              <p className="text-ink/60 text-sm">Timeless selections</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
