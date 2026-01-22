
import React, { useState, useEffect, useCallback } from 'react';
import { Product, CartItem, Category } from './types';
import { INITIAL_PRODUCTS } from './data/products';
import Header from './components/Header';
import Storefront from './components/Storefront';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import AdminPanel from './components/AdminPanel';

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');

  // Load persistence
  useEffect(() => {
    const savedProducts = localStorage.getItem('procery_products');
    const savedTheme = localStorage.getItem('procery_theme');
    
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(INITIAL_PRODUCTS);
    }
    
    if (savedTheme === 'dark') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Sync products to storage
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('procery_products', JSON.stringify(products));
    }
  }, [products]);

  // Sync theme
  const toggleTheme = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    localStorage.setItem('procery_theme', next ? 'dark' : 'light');
    if (next) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const addNewProduct = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newProduct: Product = {
      id: newId,
      name: 'New Proweaver Solution',
      category: 'Website & Layout Templates',
      price: 49,
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      idealFor: 'Growing Businesses',
      shortDescription: 'Conversion-optimized digital asset for your brand.',
      problemSolved: 'Low conversion and poor brand identity',
      whatYouGet: ['Professional Framework', 'Step-by-step Guide'],
      whoThisIsFor: 'Business leaders',
      whoThisIsNotFor: 'Casual hobbyists',
      timeSaved: 'Saves 20+ hours'
    };
    setProducts([newProduct, ...products]);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'bg-[#3d2352] text-white' : 'bg-[#fdfbff] text-[#3d2352]'}`}>
      <Header 
        isDarkMode={isDarkMode} 
        toggleTheme={toggleTheme} 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        isAdmin={isAdmin}
        toggleAdmin={() => setIsAdmin(!isAdmin)}
      />

      <main className="pb-20">
        <Storefront 
          products={products}
          isAdmin={isAdmin}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          onViewDetails={setSelectedProduct}
          onAddToCart={addToCart}
          onDeleteProduct={deleteProduct}
          onUpdateProduct={updateProduct}
          isDarkMode={isDarkMode}
        />
      </main>

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        isDarkMode={isDarkMode}
      />

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
          isDarkMode={isDarkMode}
        />
      )}

      {isAdmin && (
        <AdminPanel 
          onAdd={addNewProduct}
          isDarkMode={isDarkMode}
        />
      )}
    </div>
  );
}

export default App;
