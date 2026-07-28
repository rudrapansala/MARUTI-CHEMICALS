import { PRODUCTS } from '../data/productsData';

const STORAGE_KEY = 'maruti_vishwa_products_catalog';
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://jtanzhvryuuwrmhvtpus.supabase.co';
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_ozt1RHLk06tldBPWC0ph4w_SqSL5kVI';

/**
 * Get all stored products from localStorage or default factory dataset
 */
export function getStoredProducts() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.error('Error loading stored products:', err);
  }
  
  // Default to factory catalog if empty or invalid
  return PRODUCTS;
}

/**
 * Sync products to Supabase Cloud Database
 */
export async function syncProductsToCloud(products) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return;

  try {
    const headers = {
      'Content-Type': 'application/json',
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Prefer': 'resolution=merge-duplicates'
    };

    const payload = {
      id: 'main_catalog',
      catalog_data: products,
      updated_at: new Date().toISOString()
    };

    await fetch(`${SUPABASE_URL}/rest/v1/maruti_products`, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });
  } catch (e) {
    console.warn('Supabase cloud sync error:', e);
  }
}

/**
 * Fetch latest products from Supabase Cloud
 */
export async function fetchProductsFromCloud() {
  if (!SUPABASE_URL || !SUPABASE_KEY) return null;

  try {
    const headers = {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`
    };

    const res = await fetch(`${SUPABASE_URL}/rest/v1/maruti_products?id=eq.main_catalog`, {
      method: 'GET',
      headers
    });

    if (res.ok) {
      const rows = await res.json();
      if (Array.isArray(rows) && rows.length > 0 && rows[0].catalog_data) {
        const cloudProducts = rows[0].catalog_data;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudProducts));
        window.dispatchEvent(new Event('maruti_products_updated'));
        return cloudProducts;
      }
    }
  } catch (e) {
    console.warn('Supabase cloud fetch error:', e);
  }
  return null;
}

/**
 * Save updated products array to localStorage and Cloud
 */
export function saveProducts(products) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    window.dispatchEvent(new Event('maruti_products_updated'));
    // Trigger background cloud sync to Supabase
    syncProductsToCloud(products);
  } catch (err) {
    console.error('Error saving products:', err);
  }
}

/**
 * Add a new product to the catalog
 */
export function addProduct(newProduct) {
  const products = getStoredProducts();
  const nextId = Date.now();
  const productWithId = {
    id: nextId,
    mfg: 'MARUTI CHEMICALS, Amreli',
    image: newProduct.image || '/images/products/vishwa-active-detergent-tikiya-whitebox.png',
    ...newProduct,
  };
  
  const updated = [productWithId, ...products];
  saveProducts(updated);
  return updated;
}

/**
 * Update an existing product
 */
export function updateProduct(id, updatedFields) {
  const products = getStoredProducts();
  const updated = products.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
  saveProducts(updated);
  return updated;
}

/**
 * Delete a product by ID
 */
export function deleteProduct(id) {
  const products = getStoredProducts();
  const updated = products.filter((p) => p.id !== id);
  saveProducts(updated);
  return updated;
}

/**
 * Reset catalog back to factory original dataset
 */
export function resetCatalogToDefault() {
  saveProducts(PRODUCTS);
  return PRODUCTS;
}
