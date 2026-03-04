'use client';

import { useEffect, useState } from 'react';

import styles from './home.module.scss';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ProductsList from '@/components/ProductsList/ProductsList';

import { productsApi } from '@/api/productsApi';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await productsApi.getProducts(12, 0);

      setProducts(data.products);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Download error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  if (error) {
    return (
      <div className={styles.error}>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <>
      <Header />
      <main>
        <h1 className={styles.title}>
          Our products <span> ({products.length || 0})</span>
        </h1>
        {loading ? (
          <div className={styles.loader}>
            <div className={styles.spinner}></div>
            <p>Loading of goods...</p>
          </div>
        ) : (
          <ProductsList products={products} />
        )}
      </main>
      <Footer />
    </>
  );
}
