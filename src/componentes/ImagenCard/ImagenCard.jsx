import "./ImagenCard.css";

export default function ImagenCard({ img, alt, onClick }) {
  return (
    <button className="card" onClick={onClick} type="button">
      <img className="card__img" src={img} alt={alt} loading="lazy" />
      <span className="card__overlay">Ver</span>
    </button>
  );
}