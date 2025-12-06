import * as service from "../services/proyectos.services.js";
import * as views from "../views/proyectos.views.js";
import * as clientesService from "../services/clientes.services.js";

export async function getProyectos(req, res) {
    try {
        const proyectos = await service.getProyectos();
        res.send(views.createProyectosListPage(proyectos));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al cargar proyectos</h2>"));
    }
}

export async function getProyectoById(req, res) {
    try {
        const id = req.params.id;
        let proyecto = await service.getProyectoById(id);
        if (!proyecto) return res.send(views.errorPage());

        if (proyecto.idCliente) {
            const cliente = await clientesService.getClienteById(proyecto.idCliente);
            proyecto.clienteName = cliente ? cliente.name : "Desconocido";
        }

        res.send(views.createDetailPage(proyecto));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al cargar proyecto</h2>"));
    }
}

export async function formularioNuevoProyecto(req, res) {
    try {
        let clientes = await clientesService.getClientes();
        if (!Array.isArray(clientes)) clientes = [];
        res.send(views.formularioNuevoProyecto(clientes));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al cargar formulario de proyecto</h2>"));
    }
}

export async function guardarProyecto(req, res) {
    try {
        const proyecto = {
            name: req.body.name,
            description: req.body.description,
            link: req.body.link,
            img: req.body.img,
            technologies: req.body.technologies || [],
            section: req.body.section,
            idCliente: req.body.idCliente !== undefined && req.body.idCliente !== "" ? Number(req.body.idCliente) : null,
        };
        const proyectoGuardado = await service.guardarProyecto(proyecto);
        res.send(views.createDetailPage(proyectoGuardado));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al guardar proyecto</h2>"));
    }
}

export async function formularioEditarProyecto(req, res) {
    try {
        const id = req.params.id;
        let proyecto = await service.getProyectoById(id);
        if (!proyecto) return res.send(views.createPage("Error", "<h2>Proyecto no encontrado</h2>"));

        if (proyecto.idCliente) {
            const cliente = await clientesService.getClienteById(proyecto.idCliente);
            proyecto.clienteName = cliente ? cliente.name : null;
        }

        let clientes = await clientesService.getClientes();
        if (!Array.isArray(clientes)) clientes = [];

        res.send(views.formularioEditarProyecto(proyecto, clientes));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al cargar formulario de edición</h2>"));
    }
}

export async function editarProyecto(req, res) {
    try {
        const id = req.params.id;
        const proyecto = {
            name: req.body.name,
            description: req.body.description,
            link: req.body.link,
            img: req.body.img,
            technologies: req.body.technologies || [],
            section: req.body.section,
            idCliente: req.body.idCliente !== undefined && req.body.idCliente !== "" ? Number(req.body.idCliente) : null,
        };
        const proyectoEditado = await service.editarProyecto(id, proyecto);
        res.send(views.createDetailPage(proyectoEditado));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al editar proyecto</h2>"));
    }
}

export async function formularioBorrarProyecto(req, res) {
    try {
        const id = req.params.id;
        const proyecto = await service.getProyectoById(id);
        res.send(views.formularioBorrarProyecto(proyecto));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al cargar formulario de borrado</h2>"));
    }
}

export async function borrarProyecto(req, res) {
    try {
        const id = req.params.id;
        await service.borrarProyecto(id);
        res.send(views.borrarExito(id));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al borrar proyecto</h2>"));
    }
}

export async function getProyectosPorSeccion(req, res) {
    try {
        const section = req.params.section;
        const proyectos = await service.getProyectos(section);
        if (proyectos.length === 0) return res.send(views.createPage("Sin proyectos", "<p>No hay proyectos en esta sección.</p>"));
        res.send(views.createProyectosListPage(proyectos));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al cargar proyectos por sección</h2>"));
    }
}
