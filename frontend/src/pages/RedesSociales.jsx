
function RedesSociales() {
  return (
    <section className="seccion redes-sociales">
      <span>♡ SÍGUENOS ♡</span>
      <h2>Conoce nuestras redes sociales</h2>

      <p>
        Síguenos para descubrir novedades, productos,
        consejos y tutoriales del mundo del maquillaje.
      </p>

      <div className="tarjetas-articulos">
        <article className="tarjeta-articulo">
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
            <img src="https://cdn.simpleicons.org/facebook/1877F2" alt="Facebook" width="65" />
          </a>
          <h3>Facebook ♡</h3>
          <p>Conoce nuestras novedades y promociones.</p>
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">
            Visitar Facebook
          </a>
        </article>

        <article className="tarjeta-articulo">
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
            <img src="https://cdn.simpleicons.org/instagram/E4405F" alt="Instagram" width="65" />
          </a>
          <h3>Instagram ♡</h3>
          <p>Descubre fotografías de maquillaje y belleza.</p>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
            Visitar Instagram
          </a>
        </article>

        <article className="tarjeta-articulo">
          <a href="https://www.youtube.com/results?search_query=tutorial+maquillaje" target="_blank" rel="noopener noreferrer">
            <img src="https://cdn.simpleicons.org/youtube/FF0000" alt="YouTube" width="65" />
          </a>
          <h3>YouTube ♡</h3>
          <p>Aprende nuevos trucos y tutoriales de maquillaje.</p>
          <a href="https://www.youtube.com/results?search_query=tutorial+maquillaje" target="_blank" rel="noopener noreferrer">
            Ver tutoriales
          </a>
        </article>
      </div>

      <div style={{
        marginTop: "35px",
        padding: "25px",
        background: "#ffe0eb",
        border: "1px solid #f3a6c4",
        borderRadius: "18px",
        textAlign: "center"
      }}>
        <h2>BEAUTY STORE ♡</h2>
        <p>
          ¡Síguenos y descubre un mundo lleno de
          belleza, color y estilo!
        </p>
      </div>

      {/* UBICACIÓN */}
      <div style={{
        marginTop: "45px",
        padding: "25px",
        background: "#fff0f5",
        border: "1px solid #f3a6c4",
        borderRadius: "18px",
        textAlign: "center"
      }}>
        <h2>♡ Encuéntranos ♡</h2>

        <p>
          <strong>BEAUTY STORE</strong>
        </p>

        <p>
          San Felipe del Progreso, Estado de México, México.
        </p>

        <div style={{
          maxWidth: "850px",
          margin: "25px auto",
          borderRadius: "15px",
          overflow: "hidden"
        }}>
          <iframe
            title="Mapa de San Felipe del Progreso"
            src="https://maps.google.com/maps?q=San%20Felipe%20del%20Progreso%2C%20Estado%20de%20Mexico&t=&z=14&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
          />
        </div>

        <a
          href="https://www.google.com/maps/search/?api=1&query=San+Felipe+del+Progreso+Estado+de+Mexico"
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver ubicación en Google Maps ♡
        </a>
      </div>
    </section>
  );
}

export default RedesSociales;
