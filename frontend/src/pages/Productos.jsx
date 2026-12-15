
import { useEffect, useState } from "react";

const imagenesMaquillaje = [
  "https://lotshop.pk/cdn/shop/collections/makeup_2.png?v=1782152336&width=1000",
  "https://www.esteticamoretti.com/cdn/shop/collections/make-up.png?v=1765625605",
  "https://static.wixstatic.com/media/69bd83_0bf589317cfd4f1fb710ab94ec2a6cd0~mv2.png/v1/fill/w_980%2Ch_980%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/69bd83_0bf589317cfd4f1fb710ab94ec2a6cd0~mv2.png",
  "https://glowbeauty.pk/cdn/shop/files/freepik-makeup.jpg?v=1763125479&width=750"
];

function Productos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/api/articulos")
      .then(res => {
        if (!res.ok) throw new Error("Error al cargar productos");
        return res.json();
      })
      .then(data => setProductos(data))
      .catch(error => {
        console.error(error);
        setError("No se pudieron cargar los productos.");
      })
      .finally(() => setCargando(false));
  }, []);

  return (
    <section className="seccion productos" id="productos">

      <span className="etiqueta">♡ NUESTRO CATÁLOGO ♡</span>

      <h2>
        Productos <span>de belleza</span>
      </h2>

      <p className="productos-descripcion">
        Encuentra tus favoritos y resalta tu belleza con BEAUTY STORE.
      </p>

      <div className="rejilla-productos">

        {cargando ? (
          <p>Cargando productos...</p>
        ) : error ? (
          <p>{error}</p>
        ) : productos.length === 0 ? (
          <p>Aún no hay productos registrados. ♡</p>
        ) : (
          productos.map((producto, index) => (
            <article className="producto" key={producto.idarticulo}>

              <div className="producto-foto">
                <img
                  src={imagenesMaquillaje[index % imagenesMaquillaje.length]}
                  alt={`Maquillaje BEAUTY STORE: ${producto.nombre}`}
                  loading="lazy"
                />
              </div>

              <h3>{producto.nombre}</h3>

              <p>{producto.fabricante || "BEAUTY STORE"}</p>

              <strong>
                ${Number(producto.precio).toFixed(2)}
              </strong>

              <span className="producto-corazon">♡</span>

            </article>
          ))
        )}

      </div>
    </section>
  );
}

export default Productos;
