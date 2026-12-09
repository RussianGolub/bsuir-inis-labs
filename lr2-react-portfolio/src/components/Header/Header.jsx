import logoImage from '../../assets/logo.svg';
import styles from './Header.module.css';

const NAV_LINKS = [
  { href: '#home', label: 'Home', active: true },
  { href: '#projects', label: 'Projects', active: false },
  { href: '/about', label: 'About', active: false },
  { href: '#contact', label: 'Contact', active: false },
];

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#home" className={styles.logo}>
          <img src={logoImage.src ?? logoImage} alt="" className={styles.logoIcon} />
          <span className={styles.logoText}>andrei.dev</span>
        </a>
        <nav aria-label="Main navigation" className={styles.nav}>
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={link.active ? styles.navLinkActive : styles.navLink}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className={styles.contactButton}>
          Contact me
        </a>
      </div>
    </header>
  );
}

export default Header;


