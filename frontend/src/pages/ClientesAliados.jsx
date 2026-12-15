
function ClientesAliados() {
  return (
    <section className="seccion">

      <span>♡ CRECEMOS CONTIGO ♡</span>

      <h2>Clientes y aliados</h2>

      <p>
        En BEAUTY STORE nos apasiona ofrecer productos
        de maquillaje y belleza de calidad. Nuestros
        clientes y aliados son fundamentales para crecer
        y compartir nuestra pasión por el mundo de la belleza.
      </p>

      <div className="tarjetas">

        <article className="tarjeta">
          <h3>♡ Nuestras clientas y clientes</h3>

          <p>
            Personas que disfrutan del maquillaje,
            buscan nuevos estilos y desean expresar
            su personalidad a través de los colores,
            productos y tendencias de belleza.
          </p>
        </article>

        <article className="tarjeta">
          <h3>♡ Nuestros aliados</h3>

          <p>
            Marcas de maquillaje, fabricantes de
            cosméticos, distribuidores y proveedores
            que nos ayudan a ofrecer productos de
            calidad y una gran variedad de opciones.
          </p>
        </article>

      </div>

      <div style={{
        background: "#ffe0eb",
        border: "1px solid #f3a6c4",
        borderRadius: "18px",
        padding: "25px",
        marginTop: "35px",
        textAlign: "center"
      }}>
        <h2>¡Gracias por ser parte de BEAUTY STORE! ♡</h2>

        <p>
          Cada cliente forma parte de nuestra historia.
          Queremos acompañarte a descubrir, disfrutar
          y expresar tu belleza.
        </p>
      </div>

    </section>
  );
}

export default ClientesAliados;
