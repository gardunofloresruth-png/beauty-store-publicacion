
function Nosotros() {
  return (
    <section className="seccion">

      <span>♡ CONÓCENOS ♡</span>

      <h1>
        Sobre <span>BEAUTY STORE</span>
      </h1>

      <p>
        BEAUTY STORE es una tienda dedicada a ofrecer una
        gran variedad de productos de maquillaje para
        resaltar la belleza y el estilo de cada persona.
      </p>

      <p>
        Nuestro propósito es brindar productos de calidad,
        colores y opciones para que cada cliente pueda
        expresar su personalidad, sentirse seguro y disfrutar
        del mundo del maquillaje.
      </p>

      <h2>¿Qué nos caracteriza?</h2>

      <div className="tarjetas">

        <article className="tarjeta">
          <h3>♡ Calidad</h3>
          <p>
            Ofrecemos productos de maquillaje seleccionados
            por su calidad y variedad para acompañarte
            en cada ocasión.
          </p>
        </article>

        <article className="tarjeta">
          <h3>♡ Belleza y estilo</h3>
          <p>
            Nos encanta ofrecer diferentes tonos,
            acabados y productos para que expreses
            tu belleza a tu manera.
          </p>
        </article>

        <article className="tarjeta">
          <h3>♡ Compromiso</h3>
          <p>
            Nos esforzamos por brindar una atención
            amable y ayudarte a encontrar el maquillaje
            ideal para ti.
          </p>
        </article>

      </div>

      <div style={{
        textAlign: "center",
        marginTop: "40px",
        padding: "25px",
        background: "#fff0f5",
        borderRadius: "18px",
        border: "1px solid #f0c5d5"
      }}>
        <h2>Tu belleza, tu esencia ♡</h2>
        <p>
          En BEAUTY STORE creemos que el maquillaje
          es una forma de expresión. ¡Deja que tu
          belleza brille todos los días!
        </p>
      </div>

    </section>
  );
}

export default Nosotros;
