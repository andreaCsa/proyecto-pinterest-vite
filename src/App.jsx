import { useEffect, useMemo, useState } from "react";
import Header from "./componentes/Header/Header";
import Galeria from "./componentes/Galeria/Galeria";
import Modal from "./componentes/Modal/Modal";

const INITIAL_QUERY = "nature";
const PER_PAGE = 24;

export default function App() {
  // input del buscador (lo que el usuario escribe)
  const [search, setSearch] = useState("");

  // query real que dispara la petición
  const [query, setQuery] = useState(INITIAL_QUERY);

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [selectedImage, setSelectedImage] = useState(null);

  const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

  const fetchUnsplash = async (q) => {
    if (!accessKey) {
      setError(
        "Falta VITE_UNSPLASH_ACCESS_KEY. Revisa el archivo .env en la raíz del proyecto."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        q
      )}&per_page=${PER_PAGE}`;

      const res = await fetch(url, {
        headers: {
          Authorization: `Client-ID ${accessKey}`,
        },
      });

      if (!res.ok) {
        throw new Error(`Error ${res.status} al pedir imágenes a Unsplash`);
      }

      const data = await res.json();

      const mapped = (data.results || []).map((item) => ({
        id: item.id,
        img: item.urls?.small,
        full: item.urls?.regular,
        alt: item.alt_description || item.description || "Imagen de Unsplash",
        userName: item.user?.name || "Autor",
        userAvatar: item.user?.profile_image?.medium,
        userLink: item.user?.links?.html,
        imageLink: item.links?.html,
      }));

      setImages(mapped);
    } catch (e) {
      setError(e?.message || "Error inesperado");
      setImages([]);
    } finally {
      setLoading(false);
    }
  };

  // primera carga + cada vez que cambia query
  useEffect(() => {
    fetchUnsplash(query);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // submit del buscador: dispara la búsqueda y limpia el input
  const handleSearch = () => {
    const q = search.trim();
    if (!q) return;
    setQuery(q);
    setSearch("");
  };

  // volver al estado inicial (por ejemplo, click en el logo)
  const handleReset = () => {
    setSearch("");
    setQuery(INITIAL_QUERY);
  };

  const galleryImages = useMemo(() => images, [images]);

  return (
    <>
      <Header
        search={search}
        setSearch={setSearch}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <main>
        {error && <p style={{ padding: "16px", color: "#b00020" }}>{error}</p>}

        {loading && <p style={{ padding: "16px" }}>Cargando...</p>}

        {!loading && !error && (
          <Galeria images={galleryImages} onImageClick={setSelectedImage} />
        )}
      </main>

      {selectedImage && (
        <Modal image={selectedImage} onClose={() => setSelectedImage(null)} />
      )}
    </>
  );
}
