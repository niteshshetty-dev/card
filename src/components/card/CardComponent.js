import "./CardComponent.css";

export default function CardComponent({ data }) {
  return (
    <>
      <div className="card">
        <div className="card-media">
          <img src={data.image} alt={data.title} className="card-image" />
        </div>
        <div className="card-content">
          <h2 className="card-title">{data.title}</h2>
          <p className="card-description">{data.description}</p>
        </div>
        <div className="card-actions">
          <button className="card-button">Add to Cart</button>
        </div>
      </div>
    </>
  );
}
