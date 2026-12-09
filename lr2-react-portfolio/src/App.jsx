import Notification from './components/Notification/Notification';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import ProjectCard from './components/ProjectCard/ProjectCard';
import ContactForm from './components/ContactForm/ContactForm';
import styles from './App.module.css';

function App({ availability, updatedAt, projects, catalogError }) {
  return (
    <>
      <a className="visually-hidden-focusable portfolio-skip" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <p className={styles.section}>Availability: {availability} <time dateTime={updatedAt}>{updatedAt}</time></p>
        <section id="projects" className={styles.section}>
          <span className={styles.sectionLabel}>PROJECTS</span>
          <h2 className={styles.sectionTitle}>Featured Projects</h2>
          <p className={styles.sectionDescription}>
            A selection of my recent work in DevOps and infrastructure.
          </p>
          {catalogError && <p role="status">Live projects are unavailable. Showing the sample catalog.</p>}
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-3">
            {projects.map((project) => (
              <div className="col" key={project.id}><ProjectCard
                title={project.title}
                description={project.description}
                imageUrl={project.imageUrl} imageAlt={project.imageAlt || ("DevOps project illustration for " + project.title)}
                category={project.category}
                tags={project.tags}
                 /></div>
            ))}
          </div>
        </section>
        <section id="about" className={styles.section}>
          <span className={styles.sectionLabel}>ABOUT</span>
          <h2 className={styles.sectionTitle}>About Me</h2>
          <p className={styles.sectionDescription}>
            I&rsquo;m a database administrator moving into DevOps: Linux,
            infrastructure, automation, Kubernetes and CI/CD. I build reliable
            pipelines and keep production systems healthy.
          </p>
        </section>
        <section id="contact" className={styles.section}>
          <span className={styles.sectionLabel}>CONTACT</span>
          <h2 className={styles.sectionTitle}>Let&rsquo;s Work Together</h2>
          <p className={styles.sectionDescription}>
            Have a project in mind? Send me a message and I&rsquo;ll get back to
            you.
          </p>
          <ContactForm />
          <Notification />
        </section>
      </main>
      <footer className={styles.footer}>
        <p className={styles.footerText}>
          © 2026 andrei.dev — built with Next.js
        </p>
      </footer>
    </>
  );
}

export default App;





