
import { useState } from "react";

function Contacto() {
  const [enviando, setEnviando] = useState(false);
  const [mensajeEstado, setMensajeEstado] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("");

  const enviarFormulario = async (e) => {
    e.preventDefault();

    const formulario = e.currentTarget;
    const datos = new FormData(formulario);

    setEnviando(true);
    setMensajeEstado("");
    setTipoMensaje("");

    try {
      const respuesta = await fetch(
        "https://formspree.io/f/xqpalqwv",
        {
          method: "POST",
          body: datos,
          headers: {
            Accept: "application/json"
          }
        }
      );

      if (respuesta.ok) {
        setTipoMensaje("exito");
        setMensajeEstado(
          "¡Tu mensaje se envió correctamente! Gracias por contactar a BEAUTY STORE. ♡"
        );
        formulario.reset();
      } else {
        setTipoMensaje("error");
        setMensajeEstado(
          "No se pudo enviar el mensaje. Verifica tu formulario e inténtalo nuevamente."
        );
      }

    } catch {
      setTipoMensaje("error");
      setMensajeEstado(
        "Ocurrió un problema de conexión. Inténtalo nuevamente."
      );

    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="seccion contacto">

      <span>♡ ESTAMOS PARA AYUDARTE ♡</span>

      <h2>Contáctanos</h2>

      <p className="contacto-descripcion">
        ¿Tienes dudas sobre nuestros productos de maquillaje?
        ¿Buscas algún labial, base, sombras o accesorios de belleza?
        Escríbenos. ¡Será un placer atenderte!
      </p>

      <div className="contacto-tarjetas">

        <article className="contacto-tarjeta">
          <h3>♡ Atención al cliente</h3>
          <p>
            Te ayudamos a conocer nuestros productos,
            precios, tonos y disponibilidad.
          </p>
        </article>

        <article className="contacto-tarjeta">
          <h3>♡ Pedidos y consultas</h3>
          <p>
            Comunícate con nosotros para consultar
            sobre maquillaje y novedades de nuestra tienda.
          </p>
        </article>

      </div>

      <div className="formulario-contenedor">

        <h2>Envíanos un mensaje ♡</h2>

        <p>
          Completa el formulario y nos pondremos
          en contacto contigo.
        </p>

        <form onSubmit={enviarFormulario}>

          <label htmlFor="nombre">
            Nombre completo
          </label>

          <input
            type="text"
            id="nombre"
            name="nombre"
            placeholder="Escribe tu nombre"
            autoComplete="name"
            required
          />

          <label htmlFor="email">
            Correo electrónico
          </label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="ejemplo@correo.com"
            autoComplete="email"
            required
          />

          <label htmlFor="asunto">
            Asunto
          </label>

          <input
            type="text"
            id="asunto"
            name="asunto"
            placeholder="¿Sobre qué deseas consultar?"
            required
          />

          <label htmlFor="mensaje">
            Tu mensaje
          </label>

          <textarea
            id="mensaje"
            name="mensaje"
            rows="5"
            placeholder="Escribe tu mensaje aquí..."
            required
          />

          <button
            type="submit"
            disabled={enviando}
          >
            {enviando
              ? "ENVIANDO..."
              : "ENVIAR MENSAJE ♡"}
          </button>

          {mensajeEstado && (
            <div
              className={`mensaje-formulario ${tipoMensaje}`}
              role="status"
              aria-live="polite"
            >
              {mensajeEstado}
            </div>
          )}

        </form>

      </div>

    </section>
  );
}

export default Contacto;
