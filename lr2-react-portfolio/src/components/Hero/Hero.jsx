import arrowIcon from '../../assets/arrow-right.svg';
import styles from './Hero.module.css';

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <span className={styles.badge}>👋 Welcome to my portfolio</span>
      <h1 className={styles.title}>
        Hi, I&rsquo;m <span className={styles.accent}>Andrei</span>
      </h1>
      <p className={styles.subtitle}>
        DevOps Engineer focused on Linux, infrastructure and automation.
      </p>
      <div className={styles.actions}>
        <a href="#projects" className={styles.primaryLink}>
          View Projects{' '}
          <img src={arrowIcon.src ?? arrowIcon} alt="" className={styles.arrow} />
        </a>
        <a href="#contact" className={styles.secondaryLink}>
          Contact Me
        </a>
      </div>
    </section>
  );
}

export default Hero;

