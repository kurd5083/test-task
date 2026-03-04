import Image from 'next/image';

import styles from './CardProduct.module.scss';

import cartIcon from '@/assets/icons/cart-icon.svg';

import useAuthStore from '@/store/useAuthStore';

import { Product } from '@/types/productType';

const CardProduct = ({ product }: { product: Product }) => {
  const { isAuthenticated } = useAuthStore();

  return (
    <article className={styles.productCardContainer}>
      <Image
        src={product.images[0]}
        alt={`product img`}
        width={300}
        height={200}
        className={styles.productCardImg}
      />
      {product.discountPercentage && (
        <mark className={styles.priceDiscount}>-{product.discountPercentage}%</mark>
      )}
      <div className={styles.productCardContent}>
        <h3 className={styles.productCardName}>{product.title}</h3>
        <p className={styles.productCardCategory}>{product.category}</p>
        <div className={styles.productCardContentInfo}>
          {product.discountPercentage ? (
            <div className={styles.productCardContentPrice}>
              <p className={styles.priceNew}>
                ${(product.price - (product.price / 100) * product.discountPercentage).toFixed(2)}
              </p>
              <s className={styles.priceOld}>${product.price.toFixed(2)}</s>
            </div>
          ) : (
            <p className={styles.priceNew}>${product.price.toFixed(2)}</p>
          )}
          {isAuthenticated && (
            <button className={styles.addCart}>
              <Image src={cartIcon} alt="cart icon" width={24} height={24} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export default CardProduct;
