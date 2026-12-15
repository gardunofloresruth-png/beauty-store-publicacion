
const express = require("express");
const router = express.Router();
const conexion = require("../config/db");

// CONSULTAR TODOS LOS FABRICANTES
router.get("/", (req, res) => {
    conexion.query(
        "SELECT * FROM fabricantes ORDER BY idfabricante DESC",
        (error, resultados) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al consultar fabricantes",
                    error: error.message
                });
            }

            res.json(resultados);
        }
    );
});

// REGISTRAR UN FABRICANTE
router.post("/", (req, res) => {
    const { nombre } = req.body;

    if (!nombre || !nombre.trim()) {
        return res.status(400).json({
            mensaje: "El nombre del fabricante es obligatorio"
        });
    }

    const sql = "INSERT INTO fabricantes (nombre) VALUES (?)";

    conexion.query(sql, [nombre.trim()], (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al registrar fabricante",
                error: error.message
            });
        }

        res.status(201).json({
            mensaje: "Fabricante de maquillaje registrado correctamente",
            id: resultado.insertId
        });
    });
});

// ACTUALIZAR UN FABRICANTE
router.put("/:id", (req, res) => {
    const { nombre } = req.body;
    const { id } = req.params;

    if (!nombre || !nombre.trim()) {
        return res.status(400).json({
            mensaje: "El nombre del fabricante es obligatorio"
        });
    }

    const sql = `
        UPDATE fabricantes
        SET nombre = ?
        WHERE idfabricante = ?
    `;

    conexion.query(sql, [nombre.trim(), id], (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar fabricante",
                error: error.message
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Fabricante no encontrado"
            });
        }

        res.json({
            mensaje: "Fabricante actualizado correctamente"
        });
    });
});

// ELIMINAR UN FABRICANTE
router.delete("/:id", (req, res) => {
    const { id } = req.params;

    conexion.query(
        "DELETE FROM fabricantes WHERE idfabricante = ?",
        [id],
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: "Error al eliminar fabricante",
                    error: error.message
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Fabricante no encontrado"
                });
            }

            res.json({
                mensaje: "Fabricante eliminado correctamente"
            });
        }
    );
});

module.exports = router;
