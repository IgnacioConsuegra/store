import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartQuantity, getCartTotal, user, createOrder } = useStore();
  const total = getCartTotal();
  const shipping = total > 200 ? 0 : 15;
  const grandTotal = total + shipping;

  const handleCheckout = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    const result = await createOrder({
      shippingAddress: user.address,
      paymentMethod: 'card'
    });

    if (result.success) {
      alert('Order placed successfully!');
      navigate('/profile');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center py-12 px-4">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-ink/20 mx-auto mb-6" strokeWidth={1} />
          <h2 className="font-serif text-3xl font-bold text-ink mb-4">
            Your cart is empty
          </h2>
          <p className="text-ink/60 mb-8">
            Discover our collection of timeless pieces
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-paper font-medium rounded-sm hover:bg-primary-dark transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/products')}
            className="flex items-center gap-2 text-ink/60 hover:text-ink mb-4 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
            <span>Continue Shopping</span>
          </button>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink">
            Shopping Cart
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                className="bg-white p-6 rounded-sm border border-academia/10 hover:border-primary/20 transition-all"
              >
                <div className="flex gap-6">
                  {/* Product Image */}
                  <div className="w-24 h-32 flex-shrink-0 bg-paper rounded-sm overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <Link
                          to={`/products/${item.id}`}
                          className="font-serif text-lg font-semibold text-ink hover:text-primary transition-colors"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-ink/60 mt-1">
                          {item.category}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedSize, item.selectedColor)}
                        className="p-2 text-ink/40 hover:text-red-500 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-5 h-5" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-3 py-1 bg-paper text-ink text-sm rounded-sm border border-academia/10">
                        Size: {item.selectedSize}
                      </span>
                      <span className="px-3 py-1 bg-paper text-ink text-sm rounded-sm border border-academia/10">
                        Color: {item.selectedColor}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1, item.selectedSize, item.selectedColor)}
                          className="w-8 h-8 border border-academia/20 rounded-sm hover:border-primary transition-colors flex items-center justify-center"
                        >
                          <Minus className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                        <span className="text-ink font-medium w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1, item.selectedSize, item.selectedColor)}
                          disabled={item.quantity >= item.stock}
                          className="w-8 h-8 border border-academia/20 rounded-sm hover:border-primary transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="font-serif text-xl font-bold text-ink">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <p className="text-sm text-ink/60">
                          ${item.price.toFixed(2)} each
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-sm border border-academia/10 sticky top-24">
              <h2 className="font-serif text-2xl font-bold text-ink mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-ink/70">
                  <span>Subtotal</span>
                  <span className="font-medium">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-ink/70">
                  <span>Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {total < 200 && (
                  <p className="text-sm text-accent">
                    Add ${(200 - total).toFixed(2)} more for free shipping!
                  </p>
                )}
                <div className="border-t border-academia/10 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-serif text-lg font-semibold text-ink">
                      Total
                    </span>
                    <span className="font-serif text-2xl font-bold text-ink">
                      ${grandTotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3 bg-primary text-paper font-medium rounded-sm hover:bg-primary-dark transition-colors mb-4"
              >
                {user ? 'Proceed to Checkout' : 'Sign In to Checkout'}
              </button>

              <Link
                to="/products"
                className="block w-full py-3 text-center border border-academia/20 text-ink font-medium rounded-sm hover:border-primary hover:bg-primary/5 transition-all"
              >
                Continue Shopping
              </Link>

              {/* Payment Icons */}
              <div className="mt-6 pt-6 border-t border-academia/10">
                <p className="text-xs text-ink/60 text-center mb-3">
                  We accept
                </p>
                <div className="flex justify-center gap-3 items-center">
                  <div className="px-3 py-2 bg-paper border border-academia/10 rounded text-xs font-medium text-ink">
                    VISA
                  </div>
                  <div className="px-3 py-2 bg-paper border border-academia/10 rounded text-xs font-medium text-ink">
                    MC
                  </div>
                  <div className="px-3 py-2 bg-paper border border-academia/10 rounded text-xs font-medium text-ink">
                    AMEX
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
