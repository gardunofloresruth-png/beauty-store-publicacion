
import { useState } from "react";

function Header({ cambiarSeccion, seccionActiva }) {
  const [administracionAbierta, setAdministracionAbierta] = useState(false);

  const opciones = [
    { id: "inicio", nombre: "Inicio" },
    { id: "nosotros", nombre: "Nosotros" },
    { id: "mision-vision", nombre: "Misión y visión" },
    { id: "servicios-productos", nombre: "Productos y servicios" },
    { id: "clientes-aliados", nombre: "Clientes y aliados" },
    { id: "galeria", nombre: "Galería" },
    { id: "testimonios", nombre: "Testimonios" },
    { id: "contacto", nombre: "Contacto" },
    { id: "redes-sociales", nombre: "Redes sociales" },
    { id: "privacidad", nombre: "Aviso de privacidad" }
  ];

  const seleccionarSeccion = (id) => {
    cambiarSeccion(id);
    setAdministracionAbierta(false);
  };

  return (
    <header className="encabezado">
      <div className="contenedor-header">

        {/* LOGOTIPO BEAUTY STORE */}
        <div
          className="logo"
          onClick={() => seleccionarSeccion("inicio")}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              seleccionarSeccion("inicio");
            }
          }}
        >
          <svg
            className="logo-beauty"
            viewBox="0 0 340 125"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Logotipo BEAUTY STORE con gatita y maquillaje"
          >
            {/* Fondo circular */}
            <circle
              cx="58"
              cy="58"
              r="53"
              fill="#ffe6ef"
              stroke="#e88eae"
              strokeWidth="2"
            />

            {/* Orejas de la gatita */}
            <path
              d="M22 48 L19 17 Q20 10 29 17 L49 34 Z"
              fill="#ffffff"
              stroke="#d4779b"
              strokeWidth="2"
            />
            <path
              d="M67 34 L88 17 Q96 10 97 18 L94 49 Z"
              fill="#ffffff"
              stroke="#d4779b"
              strokeWidth="2"
            />

            {/* Interior de las orejas */}
            <path d="M26 33 L25 22 L39 34 Z" fill="#f4abc5" />
            <path d="M77 34 L91 22 L89 36 Z" fill="#f4abc5" />

            {/* Cara */}
            <ellipse
              cx="58"
              cy="59"
              rx="39"
              ry="34"
              fill="#ffffff"
              stroke="#d4779b"
              strokeWidth="2"
            />

            {/* Moño rosa */}
            <path
              d="M43 24 Q25 8 26 27 Q28 39 45 32 Z"
              fill="#ed82aa"
              stroke="#c95d89"
              strokeWidth="1.5"
            />
            <path
              d="M49 27 Q67 7 72 24 Q72 38 52 33 Z"
              fill="#ed82aa"
              stroke="#c95d89"
              strokeWidth="1.5"
            />
            <circle cx="49" cy="29" r="5" fill="#f8c1d5" />

            {/* Ojos */}
            <ellipse cx="43" cy="58" rx="3.5" ry="5" fill="#71334a" />
            <ellipse cx="72" cy="58" rx="3.5" ry="5" fill="#71334a" />

            {/* Nariz */}
            <path d="M55 66 Q58 62 61 66 Q58 71 55 66" fill="#e88eae" />

            {/* Bigotes */}
            <path
              d="M29 66 L12 62 M30 72 L14 76 M85 66 L102 62 M84 72 L100 76"
              stroke="#a94f73"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Brocha de maquillaje */}
            <g transform="rotate(-28 103 83)">
              <rect x="99" y="59" width="7" height="37" rx="3" fill="#d4779b" />
              <path d="M98 60 Q102 45 107 60 Z" fill="#a94f73" />
              <path d="M100 59 Q102 49 105 59" fill="#f5c5d7" />
            </g>

            {/* Labial */}
            <g transform="translate(115 20)">
              <rect x="0" y="20" width="10" height="30" rx="2" fill="#d4779b" />
              <path d="M0 20 L2 8 Q5 3 10 8 L10 20 Z" fill="#e88eae" />
              <rect x="-2" y="47" width="14" height="5" rx="1" fill="#a94f73" />
            </g>

            {/* Nombre */}
            <text
              x="145"
              y="51"
              fontFamily="Georgia, serif"
              fontSize="30"
              fontWeight="bold"
              fill="#a94f73"
            >
              BEAUTY
            </text>

            <text
              x="147"
              y="81"
              fontFamily="Georgia, serif"
              fontSize="25"
              letterSpacing="5"
              fill="#71334a"
            >
              STORE
            </text>

            <path
              d="M146 91 H315"
              stroke="#e88eae"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <text
              x="230"
              y="108"
              textAnchor="middle"
              fontFamily="Arial, sans-serif"
              fontSize="9"
              letterSpacing="1.5"
              fill="#a94f73"
            >
              MAQUILLAJE · BELLEZA · ESTILO
            </text>

            {/* Corazoncitos decorativos */}
            <path
              d="M315 15 C306 5 294 18 315 34 C336 18 324 5 315 15Z"
              fill="#e88eae"
            />
            <path
              d="M325 58 C319 51 311 60 325 72 C339 60 331 51 325 58Z"
              fill="#d4779b"
            />
          </svg>
        </div>

        {/* MENÚ PRINCIPAL */}
        <nav className="menu">
          {opciones.map((opcion) => (
            <button
              type="button"
              key={opcion.id}
              className={
                seccionActiva === opcion.id ? "menu-activo" : ""
              }
              onClick={() => seleccionarSeccion(opcion.id)}
            >
              {opcion.nombre}
            </button>
          ))}

          {/* ADMINISTRACIÓN */}
          <div className="menu-administracion">
            <button
              type="button"
              className={
                ["fabricantes", "articulos"].includes(seccionActiva)
                  ? "menu-activo"
                  : ""
              }
              onClick={() =>
                setAdministracionAbierta(!administracionAbierta)
              }
              aria-expanded={administracionAbierta}
            >
              Administración
              <span className="flecha-menu">
                {administracionAbierta ? " ▲" : " ▼"}
              </span>
            </button>

            {administracionAbierta && (
              <div className="submenu-administracion">
                <button
                  type="button"
                  className={
                    seccionActiva === "fabricantes" ? "menu-activo" : ""
                  }
                  onClick={() => seleccionarSeccion("fabricantes")}
                >
                  💄Fabricantes U_U🫧
                </button>

                <button
                  type="button"
                  className={
                    seccionActiva === "articulos" ? "menu-activo" : ""
                  }
                  onClick={() => seleccionarSeccion("articulos")}
                >
                  💗 Articulos $_$💕
                </button>
              </div>
            )}
          </div>
        </nav>

      </div>
    </header>
  );
}

export default Header;
