import * as service from "../services/proyectos.services.js";
import * as clientesService from "../services/clientes.services.js";
import * as views from "../views/proyectos.views.js";

export async function getProyectos(req, res) {
    const proyectos = await service.getProyectos();
    res.send(views.createProyectosListPage(proyectos));
}

export async function getProyectoById(req, res) {
    const id = req.params.id;
    const proyecto = await service.getProyectoById(id);

    if (proyecto && proyecto.idCliente) {
        const cliente = await clientesService.getClienteById(proyecto.idCliente);
        proyecto.clienteName = cliente ? cliente.name : "Desconocido";
    }

    if (!proyecto) return res.send(views.errorPage());
    res.send(views.createDetailPage(proyecto));
}

export async function formularioNuevoProyecto(req, res) {
    try {
        const clientes = await clientesService.getClientes();
        res.send(views.formularioNuevoProyecto(clientes));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al cargar formulario de proyecto</h2>"));
    }
}

export async function guardarProyecto(req, res) {
    const proyecto = {
        name: req.body.name,
        description: req.body.description,
        link: req.body.link,
        img: req.body.img,
        technologies: req.body.technologies ? req.body.technologies.split(",") : [],
        section: req.body.section,
        idCliente: req.body.idCliente ? Number(req.body.idCliente) : null,
    };

    try {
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
        const proyecto = await service.getProyectoById(id);
        if (!proyecto) return res.send(views.createPage("Error", "<h2>Proyecto no encontrado</h2>"));

        const clientes = await clientesService.getClientes();
        res.send(views.formularioEditarProyecto(proyecto, clientes));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al cargar formulario de edición</h2>"));
    }
}

export async function editarProyecto(req, res) {
    const id = req.params.id;
    const proyecto = {
        name: req.body.name,
        description: req.body.description,
        link: req.body.link,
        img: req.body.img,
        technologies: req.body.technologies ? req.body.technologies.split(",") : [],
        section: req.body.section,
        idCliente: req.body.idCliente ? Number(req.body.idCliente) : null,
    };

    try {
        const proyectoEditado = await service.editarProyecto(id, proyecto);
        res.send(views.createDetailPage(proyectoEditado));
    } catch (err) {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al editar proyecto</h2>"));
    }
}


export async function formularioBorrarProyecto(req, res) {
    const id = req.params.id;
    const proyecto = await service.getProyectoById(id);
    res.send(views.formularioBorrarProyecto(proyecto));
}

export async function borrarProyecto(req, res) {
    const id = req.params.id;
    await service.borrarProyecto(id);
    res.send(views.borrarExito(id));
}

export function getProyectosPorSeccion(req, res) {
    const section = req.params.section;
    service.getProyectos(section).then((proyectos) => {
        if (proyectos.length > 0) res.send(views.createProyectosListPage(proyectos));
        else res.send(views.createPage("Sin proyectos", "<p>No hay proyectos en esta sección.</p>"));
    }).catch(err => {
        console.error(err);
        res.send(views.createPage("Error", "<h2>Error al cargar proyectos por sección</h2>"));
    });
}
