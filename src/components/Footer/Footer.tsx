import styles from './Footer.module.scss';

import useAuthStore from '@/store/useAuthStore';

const Footer = () => {
  const { user, isAuthenticated } = useAuthStore();
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className={styles.footerContainer}>
        <div className={styles.footer}>
          <span className={styles.year}>{currentYear}</span>
          {isAuthenticated && user?.email && (
            <a href={`mailto:${user.email}`} className={styles.userInfo}>
              Logged as {user.email}
            </a>
          )}
        </div>
      </footer>
    </>
  );
};

export default Footer;
