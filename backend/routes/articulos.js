
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS PRODUCTOS
router.get("/", (req, res) => {
    const sql = `
        SELECT
            articulos.idarticulo,
            articulos.nombre,
            articulos.precio,
            articulos.idfabricante,
            fabricantes.nombre AS fabricante,
            articulos.imagen_base64,
            articulos.tipo_imagen
        FROM articulos
        LEFT JOIN fabricantes
        ON articulos.idfabricante = fabricantes.idfabricante
        ORDER BY articulos.idarticulo DESC
    `;

    conexion.query(sql, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar los productos de BEAUTY STORE",
                error: error.message
            });
        }

        res.json(resultados);
    });
});

// CONVERTIR IMAGEN BASE64
function convertirImagen(imagen) {
    if (!imagen || typeof imagen !== "string") {
        return null;
    }

    const base64 = imagen.includes(",")
        ? imagen.split(",")[1]
        : imagen;

    return Buffer.from(base64, "base64");
}

// REGISTRAR UN PRODUCTO
router.post("/", (req, res) => {
    const {
        nombre,
        precio,
        idfabricante,
        imagen_base64,
        tipo_imagen
    } = req.body;

    if (!nombre || precio === undefined || precio === "" || !idfabricante) {
        return res.status(400).json({
            mensaje: "Completa el nombre, precio y fabricante del producto"
        });
    }

    const sql = `
        INSERT INTO articulos
        (nombre, precio, idfabricante, imagen_base64, tipo_imagen)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [
            nombre,
            precio,
            idfabricante,
            imagen_base64 || null,
            imagen_base64 ? tipo_imagen : null
        ],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al registrar el producto",
                    error: error.message
                });
            }

            res.status(201).json({
                mensaje: "Producto de BEAUTY STORE registrado correctamente",
                id: resultado.insertId
            });
        }
    );
});

// ACTUALIZAR UN PRODUCTO
router.put("/:id", (req, res) => {
    const {
        nombre,
        precio,
        idfabricante,
        imagen_base64,
        tipo_imagen
    } = req.body;

    const { id } = req.params;

    const sql = `
        UPDATE articulos
        SET
            nombre = ?,
            precio = ?,
            idfabricante = ?,
            imagen_base64 = COALESCE(?, imagen_base64),
            tipo_imagen = COALESCE(?, tipo_imagen)
        WHERE idarticulo = ?
    `;

    conexion.query(
        sql,
        [
            nombre,
            precio,
            idfabricante,
            imagen_base64 || null,
            imagen_base64 ? tipo_imagen : null,
            id
        ],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al actualizar el producto",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Producto no encontrado"
                });
            }

            res.json({
                mensaje: "Producto actualizado correctamente"
            });
        }
    );
});

// ELIMINAR UN PRODUCTO
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    conexion.query(
        "DELETE FROM articulos WHERE idarticulo = ?",
        [id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al eliminar el producto",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Producto no encontrado"
                });
            }

            res.json({
                mensaje: "Producto eliminado correctamente"
            });
        }
    );
});

module.exports = router;
