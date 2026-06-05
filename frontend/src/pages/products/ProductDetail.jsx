import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  Star,
  Truck,
  Shield,
  ArrowLeft,
} from "lucide-react";
import { useStore } from "../../contexts/StoreContext";
import { useProductStore } from "../../stores/useProductStore";
import ProductProperties from "./productProperties";
const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, user } = useStore();
  const { product, fetchProductById, loading } = useProductStore();
  // const product = products.find(p => p.id === parseInt(id));

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentProperties, setCurrentProperties] = useState([]);
  useEffect(() => {
    const result = fetchProductById(id);
  }, []);
  useEffect(() => {
    setCurrentProperties(product?.properties?.children);
  }, [product]);
  if (!product) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center">
        <div className="text-center">
          <h2 className="font-serif text-2xl font-bold text-ink mb-4">
            Product not found
          </h2>
          <button
            onClick={() => navigate("/products")}
            className="px-6 py-3 bg-primary text-paper rounded-sm hover:bg-primary-dark transition-colors"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {};

  return (
    <div className="min-h-screen bg-paper py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate("/products")}
          className="flex items-center gap-2 text-ink/60 hover:text-ink mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
          <span>Back to Shop</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="space-y-4">
            <div className="aspect-square bg-white rounded-sm overflow-hidden border border-academia/10">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-ink/50 uppercase tracking-wider text-sm mb-2">
                {product.category?.name}
              </p>
              <h1 className="font-serif text-4xl font-bold text-ink mb-4">
                {product.name}
              </h1>
              {/* Reviews */}
              {/* <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? "fill-accent text-accent"
                          : "text-ink/20"
                      }`}
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <span className="text-ink/60">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div> */}

              <p className="font-serif text-4xl font-bold text-ink">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <div className="border-t border-academia/10 pt-6">
              <p className="text-ink/70 leading-relaxed">
                {product.description}
              </p>
            </div>
            {/* Properties */}

            <ProductProperties currentProperties={currentProperties} />

            {/* Quantity */}
            <div>
              <label className="block font-serif text-lg font-semibold text-ink mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-academia/20 rounded-sm hover:border-primary transition-colors flex items-center justify-center"
                >
                  -
                </button>
                <span className="text-lg font-medium text-ink w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={
                    () => setQuantity(quantity => quantity + 1)
                    // setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  className="w-10 h-10 border border-academia/20 rounded-sm hover:border-primary transition-colors flex items-center justify-center"
                >
                  +
                </button>
                <span className="text-sm text-ink/60">
                  ({product.stock} in stock)
                </span>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-primary text-paper font-medium rounded-sm hover:bg-primary-dark transition-colors disabled:bg-ink/20 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" strokeWidth={1.5} />
                {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
              <button className="p-4 border border-academia/20 rounded-sm hover:border-primary hover:bg-primary/5 transition-all">
                <Heart className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Success Message */}
            {showSuccess && (
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-sm animate-slide-in">
                <p className="text-primary font-medium">
                  ✓ Added to cart successfully!
                </p>
              </div>
            )}

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-academia/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Truck className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">Free Shipping</p>
                  <p className="text-xs text-ink/60">Orders over $200</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-medium text-ink">Secure Payment</p>
                  <p className="text-xs text-ink/60">100% protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
