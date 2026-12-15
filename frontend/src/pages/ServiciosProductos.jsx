
import { useEffect, useState } from "react";

function ServiciosProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // CARGAR PRODUCTOS
  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const respuesta = await fetch(
          "http://localhost:3001/api/articulos"
        );

        if (!respuesta.ok) {
          throw new Error("No se pudieron cargar los productos.");
        }

        const datos = await respuesta.json();

        setProductos(Array.isArray(datos) ? datos : []);

      } catch (error) {
        console.error(error);
        setError("No fue posible cargar los productos. Intenta más tarde.");
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  // FORMATO DE PRECIO
  const precio = (cantidad) =>
    Number(cantidad).toLocaleString("es-MX", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

  // OBTENER IMAGEN
  const obtenerImagen = (producto) => {
    if (!producto.imagen_base64) return "";

    if (producto.imagen_base64.startsWith("data:")) {
      return producto.imagen_base64;
    }

    if (!producto.tipo_imagen) return "";

    return `data:${producto.tipo_imagen};base64,${producto.imagen_base64}`;
  };

  // SERVICIOS DE BEAUTY STORE
  const servicios = [
    {
      numero: "01",
      icono: "💄",
      titulo: "Asesoría de maquillaje",
      descripcion:
        "Te ayudamos a elegir los tonos y productos ideales para resaltar tu belleza y expresar tu estilo."
    },
    {
      numero: "02",
      icono: "♡",
      titulo: "Atención personalizada",
      descripcion:
        "Brindamos atención amable para resolver tus dudas sobre nuestros productos, precios y disponibilidad."
    },
    {
      numero: "03",
      icono: "✨",
      titulo: "Variedad de belleza",
      descripcion:
        "Encuentra labiales, bases, sombras, rubores, máscaras de pestañas y accesorios de maquillaje."
    }
  ];

  return (
    <section className="seccion servicios-productos">

      {/* ENCABEZADO */}
      <header className="sp-encabezado">
        <span className="sp-etiqueta">
          ♡ BEAUTY STORE / BELLEZA Y ESTILO ♡
        </span>

        <h1>
          Servicios y <span>productos</span>
        </h1>

        <p>
          Descubre un mundo de belleza, color y estilo.
          Encuentra tus productos favoritos y luce increíble
          en cada ocasión.
        </p>
      </header>

      {/* SERVICIOS */}
      <div className="sp-bloque">

        <div className="sp-titulo-bloque">
          <div>
            <span className="sp-numero-seccion">
              01 / NUESTROS SERVICIOS
            </span>

            <h2>¿Qué ofrecemos?</h2>
          </div>

          <p>Queremos acompañarte en cada momento. ♡</p>
        </div>

        <div className="sp-servicios">

          {servicios.map((servicio) => (
            <article
              className="sp-tarjeta-servicio"
              key={servicio.numero}
            >
              <span className="sp-numero">
                {servicio.numero}
              </span>

              <div className="sp-icono">
                {servicio.icono}
              </div>

              <h3>{servicio.titulo}</h3>

              <p>{servicio.descripcion}</p>
            </article>
          ))}

        </div>
      </div>

      {/* CATÁLOGO */}
      <div className="sp-bloque">

        <div className="sp-titulo-bloque">
          <div>
            <span className="sp-numero-seccion">
              02 / NUESTRO CATÁLOGO
            </span>

            <h2>Productos de belleza</h2>
          </div>

          <p>Descubre tus favoritos. ♡</p>
        </div>

        {cargando ? (
          <p className="sp-mensaje">
            Cargando productos de maquillaje...
          </p>

        ) : error ? (
          <p className="sp-mensaje sp-error">
            {error}
          </p>

        ) : productos.length === 0 ? (
          <div className="sp-vacio">
            <span>💗</span>

            <h3>Catálogo en preparación</h3>

            <p>
              Aún no hay productos registrados.
              Pronto encontrarás aquí nuestros productos de belleza.
            </p>
          </div>

        ) : (

          <div className="sp-productos">

            {productos.map((producto) => (
              <article
                className="sp-tarjeta-producto"
                key={producto.idarticulo}
              >

                {/* IMAGEN */}
                <div className="sp-imagen-contenedor">

                  {obtenerImagen(producto) ? (
                    <img
                      src={obtenerImagen(producto)}
                      alt={producto.nombre}
                      className="sp-imagen"
                    />
                  ) : (
                    <div className="sp-sin-imagen">
                      <span>💄</span>
                      <small>Imagen no disponible</small>
                    </div>
                  )}

                  <span className="sp-etiqueta-producto">
                    BEAUTY STORE
                  </span>

                </div>

                {/* INFORMACIÓN */}
                <div className="sp-info-producto">

                  <span className="sp-categoria">
                    MAQUILLAJE Y BELLEZA
                  </span>

                  <h3>{producto.nombre}</h3>

                  <div className="sp-fabricante">
                    <span>Marca</span>

                    <strong>
                      {producto.fabricante || "No registrada"}
                    </strong>
                  </div>

                  <div className="sp-precio">
                    <span>PRECIO</span>

                    <strong>
                      ${precio(producto.precio)}
                    </strong>
                  </div>

                  <div className="sp-corazon">
                    Hecho para resaltar tu belleza ♡
                  </div>

                </div>

              </article>
            ))}

          </div>
        )}

      </div>

    </section>
  );
}

export default ServiciosProductos;
