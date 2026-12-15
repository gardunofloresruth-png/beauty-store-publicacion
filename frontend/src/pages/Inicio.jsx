
function Inicio({ cambiarSeccion }) {
  return (
    <section className="inicio">
      <div className="inicio-corazones">
        ♡ ♥ ♡ ♥ ♡
      </div>

      <div className="inicio-contenido">
        <span className="inicio-etiqueta">
          ✦ BIENVENIDA A BEAUTY STORE ✦
        </span>

        <h1>
          Tu belleza,
          <br />
          <span>tu esencia</span>
        </h1>

        <div className="inicio-linea"></div>

        <p>
          En BEAUTY STORE encontrarás todo lo que necesitas
          para resaltar tu belleza. Descubre nuestra variedad
          de labiales, bases, sombras, rubores, máscaras de
          pestañas y accesorios. Expresa tu personalidad,
          luce increíble y brilla en cada ocasión.
        </p>

        <button
          className="inicio-boton"
          type="button"
          onClick={() => cambiarSeccion("servicios-productos")}
        >
          DESCUBRIR PRODUCTOS <span>♡</span>
        </button>

        <div className="inicio-beneficios">
          <div>
            <strong>♡ 01</strong>
            <span>Belleza</span>
          </div>

          <div>
            <strong>♡ 02</strong>
            <span>Calidad</span>
          </div>

          <div>
            <strong>♡ 03</strong>
            <span>Confianza</span>
          </div>
        </div>
      </div>

      <div className="inicio-visual">
        <div className="inicio-marco">
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900"
            alt="Colección de maquillaje y belleza de BEAUTY STORE"
          />

          <span className="corazon corazon-uno">♡</span>
          <span className="corazon corazon-dos">♥</span>
          <span className="corazon corazon-tres">♡</span>
        </div>

        <div className="inicio-etiqueta-flotante">
          ✨ TU BELLEZA, TU ESTILO ✨
        </div>
      </div>

      <div className="inicio-corazones abajo">
        ♡ ♥ ♡ ♥ ♡
      </div>
    </section>
  );
}

export default Inicio;
