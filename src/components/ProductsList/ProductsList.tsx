'use client';

import styles from './ProductsList.module.scss';

import CardProduct from '@/components/CardProduct/CardProduct';

import { Product } from '@/types/productType';

const ProductsList = ({ products }: { products: Product[] }) => {
  return (
    <section className={styles.productsList}>
      {products.map((product) => (
        <CardProduct key={product.id} product={product} />
      ))}
    </section>
  );
};

export default ProductsList;
