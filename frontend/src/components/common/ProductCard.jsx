import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";

const ProductCard = ({ product }) => {
  return (
    <div className="group cursor-pointer bg-white rounded-sm overflow-hidden border border-academia/5 hover:border-primary/20 transition-all duration-300 hover:shadow-lg">
      <Link to={`/products/${product._id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-paper">
          <img
            src={product.images[0]}
            // alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.stock < 5 && product.stock > 0 && (
            <div className="absolute top-3 right-3 bg-accent text-paper px-3 py-1 text-xs font-medium rounded-sm">
              Low Stock
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-academia/80 flex items-center justify-center">
              <span className="text-paper font-serif text-lg">
                Out of Stock
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/products/${product.id}`}>
          <p className="text-xs text-ink/50 uppercase tracking-wider mb-1">
            {/* {product.category} */}
          </p>
          <h3 className="font-serif text-lg font-semibold text-ink mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        {/* 
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? "fill-accent text-accent"
                    : "text-ink/20"
                }`}
                strokeWidth={1.5}
              />
            ))}
          </div>
          <span className="text-xs text-ink/50 ml-1">({product.reviews})</span>
        </div> */}

        <div className="flex items-center justify-between">
          <p className="font-serif text-xl font-bold text-ink">
            ${product.price.toFixed(2)}
          </p>
          <Link
            to={`/products/${product.id}`}
            className="p-2 bg-primary/5 text-primary rounded-sm hover:bg-primary hover:text-paper transition-all group/btn"
          >
            <ShoppingCart className="w-4 h-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
