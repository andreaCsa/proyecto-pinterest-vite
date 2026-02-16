import "./Galeria.css";
import ImagenCard from "../ImagenCard/ImagenCard";

export default function Galeria({ images, onImageClick }) {
  return (
    <section className="galeria">
      {images.map((item) => (
        <ImagenCard
          key={item.id}
          img={item.img}
          alt={item.alt}
          onClick={() => onImageClick(item)}
        />
      ))}
    </section>
  );
}