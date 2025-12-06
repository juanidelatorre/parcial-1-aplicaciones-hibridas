import * as model from "../models/proyecto.model.js";

export function getProyectos(section = null) {
    if (section) return model.obtenerPorSeccion(section);
    return model.obtenerTodos();
}

export async function getProyectoById(id) {
    const proyecto = await model.obtenerPorId(id);
    if (!proyecto) return null;
    return proyecto;
}

export function guardarProyecto(proyecto) {
    return model.crear(proyecto);
}

export function editarProyecto(id, proyecto) {
    return model.editar(id, proyecto);
}

export function borrarProyecto(id) {
    return model.borrar(id);
}

export function getProyectosPorCliente(idCliente) {
    return model.obtenerPorCliente(idCliente);
}
