import { useEffect } from "react";
import "./Modal.css";

export default function Modal({ image, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="modal" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} type="button">
          ✕
        </button>
        <img className="modal__img" src={image.img} alt={image.alt} />
        <p className="modal__text">{image.alt}</p>
      </div>
    </div>
  );
}