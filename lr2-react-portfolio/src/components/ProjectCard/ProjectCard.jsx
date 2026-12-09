export default function ProjectCard({ title, description, imageUrl, imageAlt, category, tags = [], link }) {
  return (
    <article className="card h-100">
      {imageUrl && <img className="card-img-top portfolio-preview" src={imageUrl} alt={imageAlt ?? title} loading="lazy" />}
      <div className="card-body">
        {category && <p className="badge text-bg-secondary">{category}</p>}
        <h3 className="card-title h5">{title}</h3>
        <p className="card-text">{description}</p>
        <ul className="list-inline mb-0">
          {tags.map(tag => <li className="list-inline-item badge text-bg-light" key={tag}>{tag}</li>)}
        </ul>
        {link && <a className="btn btn-outline-primary mt-3" href={link}>View project</a>}
      </div>
    </article>
  );
}
