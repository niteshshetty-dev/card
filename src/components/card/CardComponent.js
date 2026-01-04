import "./CardComponent.css";
import { useState } from "react";

export default function CardComponent({ data }) {
  const [show, setShow] = useState(false);

  return (
    <>
      <div className="card">
        <div className="card-media">
          <img src={data.image} alt={data.title} className="card-image" />
        </div>
        <div className="card-content">
          <h2 className="card-title">{data.title}</h2>
          <p className={`card-description ${show ? "expanded" : ""}`}>
            {/* {show ? data.description : data.description.slice(0, 100)} // works not recommended
            <span
              className="show-more"
              onClick={() => setShow((prev) => !prev)}
            >
              {show ? " Show less" : "... Show more"}
            </span> */}
            {data.description}
          </p>
          <span className="show-more" onClick={() => setShow((prev) => !prev)}>
            {show ? "Show less" : "Show more"}
          </span>
        </div>
        <div className="card-actions">
          <button className="card-button">Add to Cart</button>
        </div>
      </div>
    </>
  );
}
