import PropTypes from 'prop-types';
import styles from './ProjectCard.module.css';

function ProjectCard({
  title,
  description,
  imageUrl,
  category,
  tags,
  link = '#',
}) {
  return (
    <article className={styles.card}>
      <div className={styles.preview}>
        <img
          className={styles.previewImage}
          src={imageUrl}
          alt={title}
          loading="lazy"
        />
      </div>
      <div className={styles.body}>
        <span className={styles.category}>{category}</span>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.tagList}>
          {tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
        <a className={styles.link} href={link}>
          View project <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  );
}

ProjectCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  imageUrl: PropTypes.string.isRequired,
  category: PropTypes.string.isRequired,
  tags: PropTypes.arrayOf(PropTypes.string).isRequired,
  link: PropTypes.string,
};

export default ProjectCard;
