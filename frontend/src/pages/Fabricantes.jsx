
import { useEffect, useState } from "react";

function Fabricantes() {
  const API = "http://localhost:3001/api/fabricantes";

  const [fabricantes, setFabricantes] = useState([]);
  const [nombre, setNombre] = useState("");
  const [idEditar, setIdEditar] = useState(null);
  const [cargando, setCargando] = useState(true);

  // BUSCADOR POR ID
  const [busqueda, setBusqueda] = useState("");
  const [idFiltrado, setIdFiltrado] = useState("");

  // CARGAR MARCAS
  const cargarFabricantes = async () => {
    try {
      setCargando(true);

      const respuesta = await fetch(API);

      if (!respuesta.ok) {
        throw new Error("No se pudieron cargar las marcas.");
      }

      const datos = await respuesta.json();
      setFabricantes(Array.isArray(datos) ? datos : []);

    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    const temporizador = setTimeout(() => {
      cargarFabricantes();
    }, 0);

    return () => clearTimeout(temporizador);
  }, []);

  // BUSCAR MARCA POR ID
  const buscarFabricante = (e) => {
    e.preventDefault();

    const id = busqueda.trim();

    if (!id || !/^\d+$/.test(id)) {
      alert("Escribe un ID numérico válido. ♡");
      return;
    }

    const encontrado = fabricantes.find(
      (fabricante) => String(fabricante.idfabricante) === id
    );

    if (!encontrado) {
      setIdFiltrado("");
      alert("No se encontró ninguna marca con ese ID. ♡");
      return;
    }

    setIdFiltrado(id);
  };

  // LIMPIAR BUSQUEDA
  const limpiarBusqueda = () => {
    setBusqueda("");
    setIdFiltrado("");
  };

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setIdEditar(null);
  };

  // LIMPIAR TODO
  const limpiarTodo = () => {
    setNombre("");
    setIdEditar(null);
    setBusqueda("");
    setIdFiltrado("");
  };

  // REGISTRAR O ACTUALIZAR MARCA
  const guardarFabricante = async (e) => {
    e.preventDefault();

    if (!nombre.trim()) {
      alert("Escribe el nombre de la marca.");
      return;
    }

    const fabricante = {
      nombre: nombre.trim()
    };

    try {
      const url = idEditar ? `${API}/${idEditar}` : API;

      const respuesta = await fetch(url, {
        method: idEditar ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(fabricante)
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || "No se pudo guardar la marca."
        );
      }

      alert(
        idEditar
          ? "Marca actualizada correctamente. ♡"
          : "Marca registrada correctamente. ♡"
      );

      limpiarTodo();
      await cargarFabricantes();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // EDITAR MARCA
  const editarFabricante = (fabricante) => {
    setIdEditar(fabricante.idfabricante);
    setNombre(fabricante.nombre);

    document
      .getElementById("formulario-fabricante")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  // ELIMINAR MARCA
  const eliminarFabricante = async (id) => {
    if (!window.confirm("¿Deseas eliminar esta marca de maquillaje? ♡")) {
      return;
    }

    try {
      const respuesta = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || "No se pudo eliminar la marca."
        );
      }

      alert("Marca eliminada correctamente. ♡");

      if (String(idFiltrado) === String(id)) {
        limpiarBusqueda();
      }

      await cargarFabricantes();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // MARCAS QUE SE MOSTRARÁN
  const fabricantesFiltrados = idFiltrado
    ? fabricantes.filter(
        (fabricante) =>
          String(fabricante.idfabricante) === idFiltrado
      )
    : fabricantes;

  return (
    <section className="seccion" id="fabricantes">

      {/* ENCABEZADO */}
      <div className="encabezado-seccion-fabricantes">
        <span>♡ BEAUTY STORE ♡</span>
        <h2>Marcas de maquillaje</h2>
        <p>
          Registra, busca y administra las marcas de cosméticos
          y productos de belleza disponibles en nuestra tienda.
        </p>
      </div>

      {/* PANEL DE REGISTRO */}
      <div className="fabricantes-panel">

        <div className="fabricantes-titulo">
          <div>
            <span className="fabricantes-etiqueta">
              {idEditar ? "MODIFICAR MARCA" : "NUEVA MARCA"}
            </span>

            <h3>
              {idEditar ? "Editar marca" : "Registrar marca"}
            </h3>
          </div>

          <div className="fabricantes-icono">💄</div>
        </div>

        <form
          id="formulario-fabricante"
          className="formulario-fabricante"
          onSubmit={guardarFabricante}
        >
          <div className="campo-fabricante">
            <label>Nombre de la marca</label>

            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Ejemplo: Maybelline"
              required
            />
          </div>

          <div className="acciones-fabricante">

            <button
              className="boton-principal"
              type="submit"
              disabled={cargando}
            >
              {idEditar
                ? "♡ Actualizar marca ♡"
                : "♡ Agregar marca ♡"}
            </button>

            <button
              className="boton-limpiar"
              type="button"
              onClick={limpiarTodo}
            >
              ♡ Limpiar
            </button>

            {idEditar && (
              <button
                className="boton-cancelar-fabricante"
                type="button"
                onClick={limpiarFormulario}
              >
                ♡ Cancelar
              </button>
            )}

          </div>
        </form>
      </div>

      {/* BUSCADOR POR ID */}
      <div className="buscador-fabricantes">
        <div className="buscador-fabricantes-titulo">
          <span>♡ ENCUENTRA TU MARCA ♡</span>
          <h3>Buscar marca por ID</h3>
        </div>

        <form
          className="formulario-busqueda-fabricantes"
          onSubmit={buscarFabricante}
        >
          <input
            type="number"
            min="1"
            step="1"
            placeholder="Escribe el ID de la marca..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <button type="submit" className="boton-buscar-fabricante">
            ♡ Buscar
          </button>

          <button
            type="button"
            className="boton-limpiar-busqueda"
            onClick={limpiarBusqueda}
          >
            ♡ Mostrar todas
          </button>
        </form>
      </div>

      {/* MARCAS REGISTRADAS */}
      <div className="lista-fabricantes">

        <div className="lista-fabricantes-titulo">
          <div>
            <span className="fabricantes-etiqueta">
              ♡ NUESTRAS MARCAS ♡
            </span>

            <h2>
              {idFiltrado
                ? `Resultado de ID #${idFiltrado}`
                : "Marcas registradas"}
            </h2>
          </div>

          <span className="contador-fabricantes">
            {fabricantesFiltrados.length} marcas
          </span>
        </div>

        {cargando ? (
          <p className="mensaje-fabricantes">
            Cargando marcas de maquillaje...
          </p>

        ) : fabricantesFiltrados.length === 0 ? (
          <p className="mensaje-fabricantes">
            No hay marcas para mostrar. ¡Agrega la primera! ♡
          </p>

        ) : (

          <div className="tarjetas-fabricantes">

            {fabricantesFiltrados.map((fabricante) => (
              <article
                className="tarjeta-fabricante"
                key={fabricante.idfabricante}
              >

                <div className="fabricante-superior">
                  <div className="fabricante-avatar">💗</div>

                  <span className="fabricante-id">
                    ID #{fabricante.idfabricante}
                  </span>
                </div>

                <h3>{fabricante.nombre}</h3>

                <div className="dato-fabricante">
                  <span>Tipo</span>
                  <strong>Marca de belleza</strong>
                </div>

                {/* BOTONES DE ACCIONES */}
                <div className="botones-fabricante">

                  <button
                    className="boton-editar-fabricante"
                    type="button"
                    onClick={() => editarFabricante(fabricante)}
                  >
                    ♡ Modificar
                  </button>

                  <button
                    className="boton-eliminar-fabricante"
                    type="button"
                    onClick={() =>
                      eliminarFabricante(fabricante.idfabricante)
                    }
                  >
                    ♡ Eliminar
                  </button>

                </div>

              </article>
            ))}

          </div>
        )}

      </div>

    </section>
  );
}

export default Fabricantes;
