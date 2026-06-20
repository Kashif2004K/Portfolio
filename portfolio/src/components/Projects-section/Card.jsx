import "./Card.css";

const Card = ({ title, description, image, variant, link }) => {
  return (
    <div>
      <div className={`project-card ${variant}`}>
        <div className="card-text">
          <h3>{title}</h3>
          <p>{description}</p>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="card-btn"
          >
            View Project
          </a>
        </div>
        <div className="card-img">
          <img src={image} alt={title} />
        </div>
      </div>
    </div>
  );
};

export default Card;