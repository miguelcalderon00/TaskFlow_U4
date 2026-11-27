
const express = require('express');
const mongoose = require('mongoose');
const Tarea = require('./models/Tarea');

const router = express.Router();

const estadosValidos = ['pendiente', 'en progreso', 'completada'];

// Convertir documento MongoDB al formato esperado por Vue
function formatearTarea(tarea) {
    return {
        id: tarea._id.toString(),
        titulo: tarea.titulo,
        descripcion: tarea.descripcion,
        estado: tarea.estado,
        fechaCreacion: tarea.fechaCreacion
    };
}

// GET: consultar todas las tareas
router.get('/', async (req, res) => {
    try {
        const tareas = await Tarea.find().sort({ fechaCreacion: -1 });
        res.json(tareas.map(formatearTarea));
    } catch (error) {
        res.status(500).json({ error: 'Error al consultar las tareas' });
    }
});

// POST: crear una tarea
router.post('/', async (req, res) => {
    try {
        const {
            titulo,
            descripcion = '',
            estado = 'pendiente'
        } = req.body;

        if (typeof titulo !== 'string' || !titulo.trim()) {
            return res.status(400).json({
                error: 'El titulo es obligatorio'
            });
        }

        if (!estadosValidos.includes(estado)) {
            return res.status(400).json({
                error: 'Estado no valido'
            });
        }

        const nuevaTarea = await Tarea.create({
            titulo: titulo.trim(),
            descripcion: String(descripcion).trim(),
            estado
        });

        res.status(201).json(formatearTarea(nuevaTarea));
    } catch (error) {
        res.status(500).json({
            error: 'Error al crear la tarea'
        });
    }
});

// PUT: actualizar una tarea
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, descripcion, estado } = req.body;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(404).json({
                error: 'Tarea no encontrada'
            });
        }

        if (titulo !== undefined &&
            (typeof titulo !== 'string' || !titulo.trim())) {
            return res.status(400).json({
                error: 'Titulo no valido'
            });
        }

        if (estado !== undefined && !estadosValidos.includes(estado)) {
            return res.status(400).json({
                error: 'Estado no valido'
            });
        }

        const cambios = {};

        if (titulo !== undefined) cambios.titulo = titulo.trim();
        if (descripcion !== undefined) {
            cambios.descripcion = String(descripcion).trim();
        }
        if (estado !== undefined) cambios.estado = estado;

        const tareaActualizada = await Tarea.findByIdAndUpdate(
            id,
            cambios,
            { new: true, runValidators: true }
        );

        if (!tareaActualizada) {
            return res.status(404).json({
                error: 'Tarea no encontrada'
            });
        }

        res.json(formatearTarea(tareaActualizada));
    } catch (error) {
        res.status(500).json({
            error: 'Error al actualizar la tarea'
        });
    }
});

// DELETE: eliminar una tarea
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(404).json({
                error: 'Tarea no encontrada'
            });
        }

        const tareaEliminada = await Tarea.findByIdAndDelete(id);

        if (!tareaEliminada) {
            return res.status(404).json({
                error: 'Tarea no encontrada'
            });
        }

        res.json({
            mensaje: 'Tarea eliminada correctamente'
        });
    } catch (error) {
        res.status(500).json({
            error: 'Error al eliminar la tarea'
        });
    }
});

module.exports = router;
