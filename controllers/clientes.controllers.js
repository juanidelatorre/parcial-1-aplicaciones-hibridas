import * as service from "../services/clientes.services.js";
import * as views from "../views/clientes.views.js";

export function getClientes(req, res) {
    service.getClientes()
        .then(clientes => res.send(views.createClientesListPage(clientes)))
        .catch(err => res.send(views.createPage("Error", `<h2>Error al obtener clientes</h2><p>${err.message}</p>`)));
}

export function getClienteById(req, res) {
    const id = Number(req.params.id);
    service.getClienteById(id)
        .then(cliente => {
            if (!cliente) return res.send(views.createPage("Error", "<h2>Cliente no encontrado</h2>"));

            service.getProyectosCliente(id)
                .then(proyectos => res.send(views.createClienteDetailPage(cliente, proyectos)))
                .catch(err => res.send(views.createPage("Error", `<h2>Error al obtener proyectos</h2><p>${err.message}</p>`)));
        })
        .catch(err => res.send(views.createPage("Error", `<h2>Error al obtener cliente</h2><p>${err.message}</p>`)));
}

export function formularioNuevoCliente(req, res) {
    res.send(views.formularioNuevoCliente());
}

export function guardarCliente(req, res) {
    const cliente = {
        id: null,
        name: req.body.name,
        photo: req.body.photo,
        description: req.body.description,
        projects: []
    };

    service.crearCliente(cliente)
        .then(nuevoCliente => res.status(201).json(nuevoCliente))
        .catch(err => res.status(500).json({ error: "Error al crear cliente", detalle: err.message }));
}

export function formularioEditarCliente(req, res) {
    const id = Number(req.params.id);
    service.getClienteById(id)
        .then(cliente => {
            if (!cliente) return res.send(views.createPage("Error", "<h2>Cliente no encontrado</h2>"));
            res.send(views.formularioEditarCliente(cliente));
        })
        .catch(err => res.send(views.createPage("Error", `<h2>Error al obtener cliente</h2><p>${err.message}</p>`)));
}

export function editarCliente(req, res) {
    const id = Number(req.params.id);
    const cliente = {
        name: req.body.name,
        photo: req.body.photo,
        description: req.body.description
    };

    service.editarCliente(id, cliente)
        .then(clienteEditado => res.status(200).json(clienteEditado))
        .catch(err => res.status(500).json({ error: "Error al actualizar cliente", detalle: err.message }));
}

export function formularioBorrarCliente(req, res) {
    const id = Number(req.params.id);
    service.getClienteById(id)
        .then(cliente => {
            if (!cliente) return res.send(views.createPage("Error", "<h2>Cliente no encontrado</h2>"));
            res.send(views.formularioBorrarCliente(cliente));
        })
        .catch(err => res.send(views.createPage("Error", `<h2>Error al obtener cliente</h2><p>${err.message}</p>`)));
}

export function borrarCliente(req, res) {
    const id = Number(req.params.id);
    service.borrarCliente(id)
        .then(() => res.send(views.borrarClienteExito(id)))
        .catch(err => res.send(views.createPage("Error", `<h2>Error al borrar cliente</h2><p>${err.message}</p>`)));
}

export function getProyectosCliente(req, res) {
    const id = Number(req.params.id);
    Promise.all([
        service.getClienteById(id),
        service.getProyectosCliente(id)
    ])
        .then(([cliente, proyectos]) => {
            if (!cliente) return res.send(views.createPage("Error", "<h2>Cliente no encontrado</h2>"));
            import("../views/proyectos.views.js").then(proyViews => {
                res.send(proyViews.createProyectosClientePage(cliente, proyectos));
            });
        })
        .catch(err => res.send(views.createPage("Error", `<h2>Error al obtener proyectos del cliente</h2><p>${err.message}</p>`)));
}
