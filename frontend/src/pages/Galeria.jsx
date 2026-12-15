
function Galeria() {
  const productos = [
    {
      nombre: "Labiales",
      descripcion: "Colores y tonos para resaltar tus labios.",
      imagen: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600"
    },
    {
      nombre: "Bases de maquillaje",
      descripcion: "Encuentra el tono ideal para tu piel.",
      imagen: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600"
    },
    {
      nombre: "Paletas de sombras",
      descripcion: "Diferentes colores para crear tu estilo.",
      imagen: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600"
    },
    {
      nombre: "Brochas",
      descripcion: "Herramientas para lograr un maquillaje perfecto.",
      imagen: "https://images.unsplash.com/photo-1526045478516-99145907023c?w=600"
    },
    {
      nombre: "Cuidado facial",
      descripcion: "Productos para consentir y cuidar tu piel.",
      imagen: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"
    },
    {
      nombre: "Perfumes",
      descripcion: "Aromas especiales para cada ocasión.",
      imagen: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600"
    }
  ];

  return (
    <section className="seccion galeria">
      <span>♡ CONOCE BEAUTY STORE ♡</span>

      <h2>Galería de Maquillaje</h2>

      <p>
        Descubre nuestra colección de maquillaje, belleza y cuidado personal.
        En BEAUTY STORE tenemos productos para expresar tu estilo y resaltar
        tu belleza.
      </p>

      <div className="tarjetas-articulos">
        {productos.map((producto, index) => (
          <article className="tarjeta-articulo" key={index}>
            <img
              src={producto.imagen}
              alt={producto.nombre}
              style={{
                width: "100%",
                height: "220px",
                objectFit: "cover",
                borderRadius: "12px"
              }}
            />

            <h3>{producto.nombre}</h3>
            <p>{producto.descripcion}</p>
          </article>
        ))}
      </div>

      <div style={{ marginTop: "50px", textAlign: "center" }}>
        <h2>♡ Descubre el mundo del maquillaje ♡</h2>

        <p>
          Aprende nuevas ideas, conoce estilos y descubre cómo crear
          diferentes looks de maquillaje.
        </p>

        <div
          style={{
            maxWidth: "850px",
            margin: "25px auto",
            overflow: "hidden",
            borderRadius: "15px"
          }}
        >
          <iframe
            width="100%"
            height="450"
            src="https://www.youtube.com/embed/HLznA0pbwBc"
            title="Video de maquillaje y belleza"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{ border: "none" }}
          />
        </div>
      </div>
    </section>
  );
}

export default Galeria;
