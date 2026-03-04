'use client';

import { useRouter } from 'next/navigation';
import Image from 'next/image';

import styles from './Header.module.scss';

import useAuthStore from '@/store/useAuthStore';

const Header = () => {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuthStore();

  return (
    <>
      <header className={styles.headerContainer}>
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            {isAuthenticated && user && (
              <>
                <Image src={user.image} alt={'user ava'} width={50} height={50} />
                <p className={styles.userName}>
                  {user.firstName} {user.lastName}
                </p>
              </>
            )}
          </div>
          <button
            className={`${styles.headerBtn} ${styles.logout}`}
            onClick={() => (isAuthenticated ? logout() : router.push('/auth'))}
          >
            {isAuthenticated ? 'Logout' : 'Login'}
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;
