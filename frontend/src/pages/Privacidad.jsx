
function Privacidad() {
  const apartados = [
    {
      numero: "01",
      titulo: "Información que recopilamos",
      texto:
        "Podemos recopilar datos personales como nombre, teléfono, correo electrónico, dirección y cualquier información que nos proporciones mediante nuestros formularios de contacto o pedidos de maquillaje."
    },
    {
      numero: "02",
      titulo: "Uso de la información",
      texto:
        "Utilizamos tus datos para atender consultas, gestionar pedidos, ofrecer nuestros productos de maquillaje, compartir promociones y brindarte una mejor experiencia de atención al cliente."
    },
    {
      numero: "03",
      titulo: "Protección de datos",
      texto:
        "En BEAUTY STORE nos comprometemos a cuidar tu información personal y aplicar medidas para evitar su pérdida, alteración o uso no autorizado."
    },
    {
      numero: "04",
      titulo: "Compartir información",
      texto:
        "No compartimos tus datos personales con terceros sin tu autorización, excepto cuando exista una obligación legal que así lo requiera."
    },
    {
      numero: "05",
      titulo: "Derechos del usuario",
      texto:
        "Puedes solicitar información sobre tus datos personales, así como pedir su corrección o eliminación de acuerdo con las disposiciones legales aplicables."
    },
    {
      numero: "06",
      titulo: "Contacto",
      texto:
        "Si tienes alguna pregunta o deseas ejercer tus derechos relacionados con tus datos personales, puedes comunicarte con nosotros mediante nuestra sección de contacto."
    }
  ];

  return (
    <section className="seccion privacidad-beauty">
      <div className="privacidad-portada">
        <span className="privacidad-etiqueta">
          ♡ BEAUTY STORE ♡
        </span>

        <h1>Aviso de privacidad</h1>

        <div className="privacidad-linea"></div>

        <p>
          Tu confianza es nuestra belleza más importante.
          <br />
          Conoce cómo protegemos tu información personal.
        </p>
      </div>

      <div className="privacidad-introduccion">
        <span className="privacidad-icono">♡</span>
        <p>
          En <strong>BEAUTY STORE</strong> respetamos y protegemos
          la información personal de nuestros clientes y visitantes.
          Nuestro compromiso es cuidar tus datos y utilizarlos
          únicamente para brindarte una atención de calidad.
        </p>
      </div>

      <div className="privacidad-contenido">
        {apartados.map((apartado) => (
          <article className="privacidad-tarjeta" key={apartado.numero}>
            <span className="privacidad-numero">
              {apartado.numero}
            </span>

            <div>
              <h2>{apartado.titulo}</h2>
              <p>{apartado.texto}</p>
            </div>
          </article>
        ))}
      </div>



<div className="privacidad-musica">
  <span className="privacidad-nota">♫</span>

  <h2>Un momento para ti</h2>

  <p>
    Disfruta de tu canción favorita mientras descubres
    BEAUTY STORE.
  </p>

  <div className="reproductor-beauty">
    <iframe
      src="https://open.spotify.com/embed/track/60nZcImufyMA1MKQY3dcCH"
      width="100%"
      height="152"
      title="Happy - Pharrell Williams"
      allow="encrypted-media"
      loading="lazy"
      style={{
        border: "none",
        borderRadius: "15px"
      }}
    ></iframe>
  </div>

  <p className="texto-musica">
    ♡ Happy - Pharrell Williams ♡
  </p>
</div>


      <footer className="privacidad-pie">
        <h2>BEAUTY STORE</h2>
        <p>Tu belleza, tu estilo y tu esencia.</p>
        
      </footer>
    </section>
  );
}

export default Privacidad;
