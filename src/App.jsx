import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCatalog from './components/ProductCatalog';
import ProductModal from './components/ProductModal';
import FactoryInfoSection from './components/FactoryInfoSection';
import Footer from './components/Footer';
import AdminModal from './components/AdminModal';
import {
  getStoredProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  resetCatalogToDefault,
  fetchProductsFromCloud,
} from './services/productStorage';

export default function App() {
  // Theme state: defaults to 'dark'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('vishwa_theme') || 'dark';
  });

  // Dynamic products state from localStorage / default PDF catalog
  const [products, setProducts] = useState(() => getStoredProducts());

  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const catalogRef = useRef(null);

  useEffect(() => {
    // Sync live products from Supabase Cloud on mount (Mobile & Laptop)
    fetchProductsFromCloud().then((cloudProducts) => {
      if (cloudProducts && Array.isArray(cloudProducts)) {
        setProducts(cloudProducts);
      }
    });

    const handleUpdate = () => {
      setProducts(getStoredProducts());
    };

    window.addEventListener('maruti_products_updated', handleUpdate);
    return () => window.removeEventListener('maruti_products_updated', handleUpdate);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('vishwa_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleExploreClick = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategorySelectFromFooter = (catId) => {
    setActiveCategory(catId);
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Product CRUD Handlers for Owner Admin Panel
  const handleAddProduct = (newProductData) => {
    const updated = addProduct(newProductData);
    setProducts(updated);
  };

  const handleUpdateProduct = (id, updatedFields) => {
    const updated = updateProduct(id, updatedFields);
    setProducts(updated);
  };

  const handleDeleteProduct = (id) => {
    const updated = deleteProduct(id);
    setProducts(updated);
  };

  const handleResetCatalog = () => {
    const reset = resetCatalogToDefault();
    setProducts(reset);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300">
      
      {/* Top Navbar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-grow">
        <Hero onExploreClick={handleExploreClick} />

        {/* Dynamic Products Catalog */}
        <ProductCatalog
          catalogRef={catalogRef}
          products={products}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          onQuickView={(product) => setSelectedProduct(product)}
        />

        {/* Factory Info & Contact Section */}
        <FactoryInfoSection />
      </main>

      {/* Footer */}
      <Footer onCategorySelect={handleCategorySelectFromFooter} />

      {/* Product Detail Quick View Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Owner Admin Panel Modal */}
      {isAdminOpen && (
        <AdminModal
          products={products}
          onAddProduct={handleAddProduct}
          onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct}
          onResetCatalog={handleResetCatalog}
          onClose={() => setIsAdminOpen(false)}
        />
      )}

    </div>
  );
}
