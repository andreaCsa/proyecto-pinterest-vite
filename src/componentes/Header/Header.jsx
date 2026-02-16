import "./Header.css";

export default function Header({ search, setSearch, onSearch, onReset }) {
  const handleSubmit = (e) => {
    e.preventDefault();     // evita recargar la página
    onSearch();             // dispara la búsqueda (cambia query)
  };

  return (
    <header className="header">
      <div className="header__left">
        <button className="header__logo" onClick={onReset} type="button">
          P
        </button>

        <nav className="header__nav">
          <a href="#">Inicio</a>
          <a href="#">Explorar</a>
          <a href="#">Crear</a>
        </nav>
      </div>

      <form className="header__search" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Buscar"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" aria-label="Buscar">
          🔍
        </button>
      </form>
    </header>
  );
}
