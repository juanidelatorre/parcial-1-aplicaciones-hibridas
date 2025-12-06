import * as model from "../models/clientes.model.js";

export async function getClientes() {
    const clientes = await model.obtenerTodos();
    return Array.isArray(clientes) ? clientes : [];
}

export async function getClienteById(id) {
    return await model.obtenerPorId(id);
}

export function crearCliente(cliente) {
    return model.crear(cliente);
}

export function editarCliente(id, cliente) {
    return model.editar(id, cliente);
}

export function borrarCliente(id) {
    return model.borrar(id);
}

export function getProyectosCliente(idCliente) {
    return model.obtenerProyectosCliente(idCliente);
}
