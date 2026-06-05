import { useState, useEffect, createContext, useContext } from 'react';
import { mockProducts } from '../data/mockData';

// API Base URL - Replace with your backend URL
const API_BASE_URL = 'http://localhost:8000/api';

// Store Context
const StoreContext = createContext();

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
};

// Store Provider Component
export const StoreProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState(mockProducts); // Using mock data initially
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedCart = localStorage.getItem('cart');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Cart Functions
  const addToCart = (product, quantity = 1, selectedSize, selectedColor) => {
    const existingItem = cart.find(
      item => item.id === product.id && 
      item.selectedSize === selectedSize && 
      item.selectedColor === selectedColor
    );

    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id && 
        item.selectedSize === selectedSize && 
        item.selectedColor === selectedColor
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity, selectedSize, selectedColor }]);
    }
  };

  const removeFromCart = (productId, selectedSize, selectedColor) => {
    setCart(cart.filter(
      item => !(item.id === productId && 
      item.selectedSize === selectedSize && 
      item.selectedColor === selectedColor)
    ));
  };

  const updateCartQuantity = (productId, quantity, selectedSize, selectedColor) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize, selectedColor);
      return;
    }
    setCart(cart.map(item =>
      item.id === productId && 
      item.selectedSize === selectedSize && 
      item.selectedColor === selectedColor
        ? { ...item, quantity }
        : item
    ));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  // Auth Functions (Ready for API integration)
  const login = async (email, password) => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // const response = await fetch(`${API_BASE_URL}/auth/login`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password })
      // });
      // const data = await response.json();
      
      // Mock login
      const mockUser = {
        id: 1,
        name: 'John Doe',
        email: email,
        role: email.includes('admin') ? 'admin' : 'customer',
        phone: '+1234567890',
        address: '123 Oxford Street, London'
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
      setLoading(false);
      return { success: true, user: mockUser };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const signup = async (userData) => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(userData)
      // });
      
      const newUser = {
        id: Date.now(),
        ...userData,
        role: 'customer'
      };
      
      setUser(newUser);
      localStorage.setItem('user', JSON.stringify(newUser));
      setLoading(false);
      return { success: true, user: newUser };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    clearCart();
  };

  const updateProfile = async (updatedData) => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      const updatedUser = { ...user, ...updatedData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setLoading(false);
      return { success: true, user: updatedUser };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  // Order Functions
  const createOrder = async (orderData) => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      const newOrder = {
        id: Date.now(),
        userId: user.id,
        items: cart,
        total: getCartTotal(),
        status: 'pending',
        createdAt: new Date().toISOString(),
        ...orderData
      };
      
      setOrders([newOrder, ...orders]);
      clearCart();
      setLoading(false);
      return { success: true, order: newOrder };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      // Mock orders
      const mockOrders = [
        {
          id: 1,
          userId: user?.id,
          items: [mockProducts[0], mockProducts[1]],
          total: 269.98,
          status: 'delivered',
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 2,
          userId: user?.id,
          items: [mockProducts[4]],
          total: 249.99,
          status: 'shipped',
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      
      setOrders(mockOrders);
      setLoading(false);
      return { success: true, orders: mockOrders };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  // Product Functions
  const fetchProducts = async (filters = {}) => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      setProducts(mockProducts);
      setLoading(false);
      return { success: true, products: mockProducts };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  // Admin Functions
  const createProduct = async (productData) => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      const newProduct = {
        id: Date.now(),
        ...productData,
        rating: 0,
        reviews: 0
      };
      
      setProducts([...products, newProduct]);
      setLoading(false);
      return { success: true, product: newProduct };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const updateProduct = async (productId, productData) => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      setProducts(products.map(p => 
        p.id === productId ? { ...p, ...productData } : p
      ));
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const deleteProduct = async (productId) => {
    setLoading(true);
    try {
      // TODO: Replace with actual API call
      setProducts(products.filter(p => p.id !== productId));
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    cart,
    products,
    orders,
    loading,
    login,
    signup,
    logout,
    updateProfile,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    createOrder,
    fetchOrders,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  );
};
