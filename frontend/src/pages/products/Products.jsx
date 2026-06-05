import { useState, useEffect } from "react";
import { Search, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { useStore } from "../../contexts/StoreContext";
import ProductCard from "../../components/common/ProductCard";
import { useProductStore } from "../../stores/useProductStore";

const Products = () => {
  const { products, fetchProducts } = useProductStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState(products);

  const [filters, setFilters] = useState({
    category: "All",
    priceRange: [0, 500],
    sizes: [],
    colors: [],
    materials: [],
    sortBy: "featured",
  });

  // Extract unique values from products
  // const categories = ["All", ...new Set(products.map(p => p.category.name))];
  const allSizes = [...new Set(products.flatMap(p => p.sizes))];
  const allColors = [...new Set(products.flatMap(p => p.colors))];
  const allMaterials = [...new Set(products.map(p => p.material))];

  useEffect(() => {
    let result = [...products];

    // Search filter
    if (searchTerm) {
      result = result.filter(
        product =>
          product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          product.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          product.category.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Category filter
    if (filters.category !== "All") {
      result = result.filter(product => product.category === filters.category);
    }

    // Price range filter
    result = result.filter(
      product =>
        product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1],
    );

    // Size filter
    if (filters.sizes.length > 0) {
      result = result.filter(product =>
        filters.sizes.some(size => product.sizes.includes(size)),
      );
    }

    // Color filter
    if (filters.colors.length > 0) {
      result = result.filter(product =>
        filters.colors.some(color => product.colors.includes(color)),
      );
    }

    // Material filter
    if (filters.materials.length > 0) {
      result = result.filter(product =>
        filters.materials.includes(product.material),
      );
    }

    // Sorting
    switch (filters.sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    setFilteredProducts(result);
  }, [searchTerm, filters, products]);
  useEffect(() => {
    fetchProducts();
  }, []);
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      if (
        filterType === "sizes" ||
        filterType === "colors" ||
        filterType === "materials"
      ) {
        const currentValues = prev[filterType];
        const newValues = currentValues.includes(value)
          ? currentValues.filter(v => v !== value)
          : [...currentValues, value];
        return { ...prev, [filterType]: newValues };
      }
      return { ...prev, [filterType]: value };
    });
  };

  const clearFilters = () => {
    setFilters({
      category: "All",
      priceRange: [0, 500],
      sizes: [],
      colors: [],
      materials: [],
      sortBy: "featured",
    });
    setSearchTerm("");
  };

  const activeFiltersCount =
    (filters.category !== "All" ? 1 : 0) +
    filters.sizes.length +
    filters.colors.length +
    filters.materials.length +
    (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 500 ? 1 : 0);

  return (
    <div className="min-h-screen bg-paper py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink mb-4">
            Our Collection
          </h1>
          <p className="text-ink/60 text-lg">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "item" : "items"} found
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="mb-8 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink/40"
              strokeWidth={1.5}
            />
            <input
              type="text"
              placeholder="Search by name, category, or description..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border border-academia/20 rounded-sm focus:outline-none focus:border-primary bg-white text-ink placeholder:text-ink/40"
            />
          </div>

          {/* Filter and Sort Bar */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-6 py-3 border border-academia/20 rounded-sm hover:border-primary transition-colors bg-white"
            >
              <SlidersHorizontal className="w-5 h-5" strokeWidth={1.5} />
              <span className="font-medium">Filters</span>
              {activeFiltersCount > 0 && (
                <span className="ml-1 px-2 py-0.5 bg-accent text-paper text-xs font-bold rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-4 w-full sm:w-auto">
              <select
                value={filters.sortBy}
                onChange={e => handleFilterChange("sortBy", e.target.value)}
                className="flex-1 sm:flex-none px-4 py-3 border border-academia/20 rounded-sm focus:outline-none focus:border-primary bg-white text-ink"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
                <option value="rating">Highest Rated</option>
              </select>

              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="px-4 py-3 text-sm text-primary hover:text-primary-dark font-medium flex items-center gap-2"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                  Clear All
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="mb-8 p-6 bg-white border border-academia/10 rounded-sm animate-slide-in">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Category Filter */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink mb-3">
                  Category
                </h3>
                <div className="space-y-2">
                  {/* {categories.map(category => (
                    <label
                      key={category}
                      className="flex items-center gap-2 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="category"
                        checked={filters.category === category}
                        onChange={() =>
                          handleFilterChange("category", category)
                        }
                        className="w-4 h-4 text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-ink/70 group-hover:text-ink transition-colors">
                        {category}
                      </span>
                    </label>
                  ))} */}
                </div>
              </div>

              {/* Size Filter */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink mb-3">
                  Size
                </h3>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map(size => (
                    <button
                      key={size}
                      onClick={() => handleFilterChange("sizes", size)}
                      className={`px-3 py-1.5 text-sm border rounded-sm transition-all ${
                        filters.sizes.includes(size)
                          ? "bg-primary text-paper border-primary"
                          : "bg-white text-ink border-academia/20 hover:border-primary"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink mb-3">
                  Color
                </h3>
                <div className="space-y-2">
                  {allColors.map(color => (
                    <label
                      key={color}
                      className="flex items-center gap-2 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.colors.includes(color)}
                        onChange={() => handleFilterChange("colors", color)}
                        className="w-4 h-4 text-primary focus:ring-primary rounded"
                      />
                      <span className="text-sm text-ink/70 group-hover:text-ink transition-colors">
                        {color}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Material Filter */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink mb-3">
                  Material
                </h3>
                <div className="space-y-2">
                  {allMaterials.map(material => (
                    <label
                      key={material}
                      className="flex items-center gap-2 cursor-pointer group"
                    >
                      <input
                        type="checkbox"
                        checked={filters.materials.includes(material)}
                        onChange={() =>
                          handleFilterChange("materials", material)
                        }
                        className="w-4 h-4 text-primary focus:ring-primary rounded"
                      />
                      <span className="text-sm text-ink/70 group-hover:text-ink transition-colors">
                        {material}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Range */}
            <div className="mt-6 pt-6 border-t border-academia/10">
              <h3 className="font-serif text-lg font-semibold text-ink mb-3">
                Price Range
              </h3>
              <div className="flex items-center gap-4">
                <input
                  type="number"
                  value={filters.priceRange[0]}
                  onChange={e =>
                    handleFilterChange("priceRange", [
                      Number(e.target.value),
                      filters.priceRange[1],
                    ])
                  }
                  className="w-24 px-3 py-2 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                  min="0"
                />
                <span className="text-ink/60">to</span>
                <input
                  type="number"
                  value={filters.priceRange[1]}
                  onChange={e =>
                    handleFilterChange("priceRange", [
                      filters.priceRange[0],
                      Number(e.target.value),
                    ])
                  }
                  className="w-24 px-3 py-2 border border-academia/20 rounded-sm focus:outline-none focus:border-primary"
                  min="0"
                />
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-ink/60 text-lg mb-4">
              No products found matching your criteria
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 bg-primary text-paper rounded-sm hover:bg-primary-dark transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
