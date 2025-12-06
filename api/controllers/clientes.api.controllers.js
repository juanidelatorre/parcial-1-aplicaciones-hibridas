import * as service from "../../services/clientes.services.js";

function validarCliente(data) {
    const errores = [];
    if (!data.name || data.name.trim() === "") errores.push("El nombre es obligatorio.");
    if (!data.description || data.description.trim() === "") errores.push("La descripción es obligatoria.");
    return errores;
}

export async function getClientesAPI(req, res) {
    try {
        const clientes = await service.getClientes();
        res.json(clientes);
    } catch (err) {
        res.status(500).json({ error: "Error al obtener clientes", detalle: err.message });
    }
}

export async function getClienteByIdAPI(req, res) {
    try {
        const id = Number(req.params.id);
        const cliente = await service.getClienteById(id);

        if (!cliente) return res.status(404).json({ error: "Cliente no encontrado" });

        res.json(cliente);
    } catch (err) {
        res.status(500).json({ error: "Error al obtener cliente", detalle: err.message });
    }
}

export async function createClienteAPI(req, res) {
    try {
        const cliente = {
            name: req.body.name,
            description: req.body.description,
            photo: req.body.photo,
        };

        const errores = validarCliente(cliente);
        if (errores.length > 0) return res.status(400).json({ errores });

        const nuevoCliente = await service.crearCliente(cliente);
        res.status(201).json(nuevoCliente);
    } catch (err) {
        res.status(500).json({ error: "Error al crear cliente", detalle: err.message });
    }
}

export async function editarClienteAPI(req, res) {
    try {
        const id = Number(req.params.id);
        const cliente = {
            name: req.body.name,
            description: req.body.description,
            photo: req.body.photo
        };

        const errores = validarCliente(cliente);
        if (errores.length > 0) return res.status(400).json({ errores });

        const clienteEditado = await service.editarCliente(id, cliente);

        if (!clienteEditado) return res.status(404).json({ error: "Cliente no encontrado" });

        res.json(clienteEditado);
    } catch (err) {
        res.status(500).json({ error: "Error al actualizar cliente", detalle: err.message });
    }
}

export async function getProyectosClienteAPI(req, res) {
    try {
        const idCliente = Number(req.params.id);
        const proyectos = await service.getProyectosCliente(idCliente);

        if (!proyectos || proyectos.length === 0) {
            return res.status(404).json({ mensaje: "Este cliente no tiene proyectos" });
        }

        res.json(proyectos);
    } catch (err) {
        res.status(500).json({ error: "Error al obtener proyectos del cliente", detalle: err.message });
    }
}
