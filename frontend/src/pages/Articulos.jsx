
import { useEffect, useState } from "react";

function Articulos() {
  const API = "http://localhost:3001/api";

  const [articulos, setArticulos] = useState([]);
  const [fabricantes, setFabricantes] = useState([]);

  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [idfabricante, setIdfabricante] = useState("");
  const [idEditar, setIdEditar] = useState(null);

  const [imagen, setImagen] = useState("");
  const [tipoImagen, setTipoImagen] = useState("");
  const [vistaPrevia, setVistaPrevia] = useState("");

  const [cargando, setCargando] = useState(true);

  // BUSCADOR POR ID
  const [busqueda, setBusqueda] = useState("");
  const [filtroAplicado, setFiltroAplicado] = useState("");

  // CARGAR PRODUCTOS Y MARCAS
  const cargarDatos = async () => {
    try {
      const [resFabricantes, resArticulos] = await Promise.all([
        fetch(`${API}/fabricantes`),
        fetch(`${API}/articulos`)
      ]);

      if (!resFabricantes.ok || !resArticulos.ok) {
        throw new Error("No se pudieron cargar los datos.");
      }

      const datosFabricantes = await resFabricantes.json();
      const datosArticulos = await resArticulos.json();

      setFabricantes(
        Array.isArray(datosFabricantes) ? datosFabricantes : []
      );

      setArticulos(
        Array.isArray(datosArticulos) ? datosArticulos : []
      );

    } catch (error) {
      console.error(error);
      alert(error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    const temporizador = setTimeout(() => {
      cargarDatos();
    }, 0);

    return () => clearTimeout(temporizador);
  }, []);

  // BUSCAR PRODUCTO POR ID
  const buscarArticulo = (e) => {
    e.preventDefault();

    const id = busqueda.trim();

    if (!id) {
      alert("Escribe el ID del producto que deseas buscar. ♡");
      return;
    }

    if (!/^\d+$/.test(id)) {
      alert("El ID debe contener solamente números. ♡");
      return;
    }

    setFiltroAplicado(id);
  };

  // LIMPIAR BUSQUEDA
  const limpiarBusqueda = () => {
    setBusqueda("");
    setFiltroAplicado("");
  };

  // LIMPIAR FORMULARIO
  const limpiarFormulario = () => {
    setNombre("");
    setPrecio("");
    setIdfabricante("");
    setIdEditar(null);
    setImagen("");
    setTipoImagen("");
    setVistaPrevia("");

    const campo = document.getElementById("imagen-articulo");

    if (campo) {
      campo.value = "";
    }
  };

  // LIMPIAR TODO
  const limpiarTodo = () => {
    limpiarFormulario();
    limpiarBusqueda();
  };

  // FILTRAR SOLAMENTE POR ID
  const articulosFiltrados = articulos.filter((articulo) => {
    if (filtroAplicado === "") return true;

    return String(articulo.idarticulo) === filtroAplicado;
  });

  // SELECCIONAR IMAGEN
  const seleccionarImagen = (e) => {
    const archivo = e.target.files?.[0];

    if (!archivo) return;

    if (!archivo.type.startsWith("image/")) {
      alert("Selecciona un archivo de imagen válido.");
      e.target.value = "";
      return;
    }

    if (archivo.size > 5 * 1024 * 1024) {
      alert("La imagen no debe superar los 5 MB.");
      e.target.value = "";
      return;
    }

    const lector = new FileReader();

    lector.onloadend = () => {
      setImagen(lector.result);
      setVistaPrevia(lector.result);
      setTipoImagen(archivo.type);
    };

    lector.readAsDataURL(archivo);
  };

  // REGISTRAR O ACTUALIZAR PRODUCTO
  const guardarArticulo = async (e) => {
    e.preventDefault();

    if (!nombre.trim() || !precio || !idfabricante) {
      alert("Completa todos los campos obligatorios.");
      return;
    }

    if (!Number.isFinite(Number(precio)) || Number(precio) <= 0) {
      alert("Ingresa un precio válido.");
      return;
    }

    const datos = {
      nombre: nombre.trim(),
      precio: Number(precio),
      idfabricante: Number(idfabricante),
      imagen_base64: imagen || null,
      tipo_imagen: tipoImagen || null
    };

    try {
      const url = idEditar
        ? `${API}/articulos/${idEditar}`
        : `${API}/articulos`;

      const respuesta = await fetch(url, {
        method: idEditar ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      });

      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        throw new Error(
          resultado.mensaje || "Error al guardar el producto."
        );
      }

      alert(
        idEditar
          ? "Producto actualizado correctamente. ♡"
          : "Producto registrado correctamente. ♡"
      );

      limpiarTodo();
      await cargarDatos();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // MODIFICAR PRODUCTO
  const editarArticulo = (articulo) => {
    setIdEditar(articulo.idarticulo);
    setNombre(articulo.nombre);
    setPrecio(String(articulo.precio));
    setIdfabricante(String(articulo.idfabricante || ""));

    if (articulo.imagen_base64) {
      const foto = articulo.imagen_base64.startsWith("data:")
        ? articulo.imagen_base64
        : `data:${articulo.tipo_imagen || "image/jpeg"};base64,${articulo.imagen_base64}`;

      setVistaPrevia(foto);
    } else {
      setVistaPrevia("");
    }

    setImagen("");
    setTipoImagen("");

    document.getElementById("formulario-articulo")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  // ELIMINAR PRODUCTO
  const eliminarArticulo = async (id) => {
    if (!window.confirm("¿Deseas eliminar este producto? ♡")) return;

    try {
      const respuesta = await fetch(`${API}/articulos/${id}`, {
        method: "DELETE"
      });

      if (!respuesta.ok) {
        throw new Error("No se pudo eliminar el producto.");
      }

      alert("Producto eliminado correctamente. ♡");

      if (filtroAplicado === String(id)) {
        limpiarBusqueda();
      }

      await cargarDatos();

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  // OBTENER IMAGEN
  const obtenerImagen = (articulo) => {
    if (!articulo.imagen_base64) return "";

    if (articulo.imagen_base64.startsWith("data:")) {
      return articulo.imagen_base64;
    }

    if (!articulo.tipo_imagen) return "";

    return `data:${articulo.tipo_imagen};base64,${articulo.imagen_base64}`;
  };

  // OBTENER MARCA
  const obtenerFabricante = (articulo) => {
    if (articulo.fabricante) return articulo.fabricante;

    const marca = fabricantes.find(
      (item) =>
        Number(item.idfabricante) === Number(articulo.idfabricante)
    );

    return marca ? marca.nombre : "Sin marca";
  };

  // FORMATO DE PRECIO
  const formatearPrecio = (cantidad) => {
    return Number(cantidad).toLocaleString("es-MX", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  return (
    <section className="seccion" id="articulos">

      {/* ENCABEZADO */}
      <div className="encabezado-seccion-articulos">
        <span>♡ BEAUTY STORE ♡</span>
        <h2>Productos de maquillaje</h2>
        <p>
          Registra y administra labiales, bases, sombras,
          rubores y accesorios de belleza.
        </p>
      </div>

      {/* FORMULARIO */}
      <div className="articulos-panel">

        <div className="articulos-titulo">
          <div>
            <span className="articulos-etiqueta">
              {idEditar ? "EDITAR PRODUCTO" : "NUEVO PRODUCTO"}
            </span>

            <h3>
              {idEditar
                ? "Modificar producto ♡"
                : "Registrar producto ♡"}
            </h3>
          </div>

          <div className="articulos-icono">💄</div>
        </div>

        <form
          id="formulario-articulo"
          className="formulario-articulo"
          onSubmit={guardarArticulo}
        >

          <div className="campo-articulo">
            <label>Nombre del producto</label>
            <input
              type="text"
              placeholder="Ejemplo: Labial mate rosa"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="campo-articulo">
            <label>Precio</label>

            <div className="precio-articulo">
              <span>$</span>
              <input
                type="number"
                placeholder="Ejemplo: 250"
                min="0.01"
                step="0.01"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="campo-articulo">
            <label>Marca de maquillaje</label>

            <select
              value={idfabricante}
              onChange={(e) => setIdfabricante(e.target.value)}
              required
            >
              <option value="">
                {cargando
                  ? "Cargando marcas..."
                  : "Selecciona una marca"}
              </option>

              {fabricantes.map((fabricante) => (
                <option
                  key={fabricante.idfabricante}
                  value={fabricante.idfabricante}
                >
                  {fabricante.nombre}
                </option>
              ))}
            </select>
          </div>

          <div className="campo-articulo campo-imagen-articulo">
            <label>Fotografía del producto</label>

            <input
              id="imagen-articulo"
              type="file"
              accept="image/*"
              onChange={seleccionarImagen}
            />

            <small>Imagen máxima de 5 MB.</small>

            {vistaPrevia && (
              <div className="vista-previa-articulo">
                <img
                  src={vistaPrevia}
                  alt="Vista previa del maquillaje"
                />
              </div>
            )}
          </div>

          {fabricantes.length === 0 && !cargando && (
            <p className="aviso-articulos">
              Primero registra una marca en la sección Fabricantes. ♡
            </p>
          )}

          {/* BOTONES */}
          <div className="acciones-articulos">

            <button
              className="boton-principal boton-corazon"
              type="submit"
              disabled={cargando || fabricantes.length === 0}
            >
              {idEditar
                ? "♡ Guardar cambios"
                : "♡ Agregar producto"}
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
                className="boton-cancelar-articulo"
                type="button"
                onClick={limpiarFormulario}
              >
                ♡ Cancelar
              </button>
            )}

          </div>
        </form>
      </div>

      {/* LISTA DE PRODUCTOS */}
      <div className="lista-articulos">

        <div className="lista-articulos-titulo">
          <div>
            <span className="articulos-etiqueta">
              ♡ COLECCIÓN BEAUTY ♡
            </span>
            <h2>Productos disponibles</h2>
          </div>

          <span className="contador-articulos">
            {articulos.length} productos
          </span>
        </div>

        {/* BUSCADOR POR ID */}
        <form
          className="buscador-articulos"
          onSubmit={buscarArticulo}
        >
          <div className="buscador-campo">
            <span>♡</span>

            <input
              type="number"
              min="1"
              step="1"
              placeholder="Escribe el ID del producto..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="boton-buscar-articulo"
          >
            ♡ Buscar
          </button>

          <button
            type="button"
            className="boton-limpiar-busqueda"
            onClick={limpiarBusqueda}
          >
            ♡ Limpiar
          </button>
        </form>

        {cargando ? (
          <p className="mensaje-articulos">
            Cargando productos...
          </p>
        ) : articulosFiltrados.length === 0 ? (
          <p className="mensaje-articulos">
            {articulos.length === 0
              ? "Todavía no hay productos registrados. ¡Agrega el primero! ♡"
              : "No encontramos un producto con ese ID. ♡"}
          </p>
        ) : (

          <div className="tarjetas-articulos">

            {articulosFiltrados.map((articulo) => (
              <article
                className="tarjeta-articulo"
                key={articulo.idarticulo}
              >

                {obtenerImagen(articulo) ? (
                  <img
                    className="imagen-tarjeta-articulo"
                    src={obtenerImagen(articulo)}
                    alt={articulo.nombre}
                  />
                ) : (
                  <div className="articulo-imagen-vacia">
                    <span>💄</span>
                    <small>Sin fotografía</small>
                  </div>
                )}

                <div className="articulo-superior">
                  <div className="articulo-avatar">♡</div>

                  <span className="articulo-id">
                    ID #{articulo.idarticulo}
                  </span>
                </div>

                <h3>{articulo.nombre}</h3>

                <div className="precio-destacado">
                  <span>PRECIO</span>
                  <strong>
                    ${formatearPrecio(articulo.precio)}
                  </strong>
                </div>

                <div className="dato-articulo">
                  <span>Marca</span>
                  <strong>
                    {obtenerFabricante(articulo)}
                  </strong>
                </div>

                {/* BOTONES DE ACCIONES */}
                <div className="botones-articulo">

                  <button
                    className="boton-editar-articulo"
                    type="button"
                    onClick={() => editarArticulo(articulo)}
                  >
                    ♡ Modificar
                  </button>

                  <button
                    className="boton-eliminar-articulo"
                    type="button"
                    onClick={() =>
                      eliminarArticulo(articulo.idarticulo)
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

export default Articulos;
