import * as service from "../../services/proyectos.services.js";

function validarProyecto(data) {
    const errores = [];

    if (!data.name || data.name.trim() === "") {
        errores.push("El nombre es obligatorio.");
    }

    if (!data.description || data.description.trim() === "") {
        errores.push("La descripción es obligatoria.");
    }

    if (!data.section || data.section.trim() === "") {
        errores.push("La sección es obligatoria.");
    }

    if (!Array.isArray(data.technologies)) {
        errores.push("Las tecnologías deben ser un array.");
    }

    if (data.idCliente === undefined || isNaN(data.idCliente)) {
        data.idCliente = 0;
    }

    return errores;
}

export async function getProyectosAPI(req, res) {
    try {
        const { section, technology } = req.query;

        let proyectos = await service.getProyectos(section);

        if (technology) {
            const tech = technology.toLowerCase();
            proyectos = proyectos.filter(p =>
                p.technologies.some(t => t.toLowerCase() === tech)
            );

            if (proyectos.length === 0) {
                return res.status(404).json({
                    error: `No se encontraron proyectos con la tecnología '${technology}'`
                });
            }
        }

        res.json(proyectos);

    } catch (err) {
        res.status(500).json({
            error: "Error al obtener proyectos",
            detalle: err.message
        });
    }
}

export function getProyectoByIdAPI(req, res) {
    const id = req.params.id;

    service.getProyectoById(id)
        .then(proyecto => {
            if (proyecto) {
                res.status(200).json(proyecto);
            } else {
                res.status(404).json({ error: "Proyecto no encontrado" });
            }
        })
        .catch(err => {
            res.status(500).json({ error: "Error al obtener proyecto", detalle: err });
        });
}

export function createProyectoAPI(req, res) {
    const proyecto = {
        name: req.body.name,
        description: req.body.description,
        link: req.body.link,
        img: req.body.img,
        technologies: Array.isArray(req.body.technologies) ? req.body.technologies : [],
        section: req.body.section,
        idCliente: req.body.idCliente !== undefined ? Number(req.body.idCliente) : 0
    };

    const errores = validarProyecto(proyecto);
    if (errores.length > 0) return res.status(400).json({ errores });

    service.guardarProyecto(proyecto)
        .then(nuevoProyecto => res.status(201).json(nuevoProyecto))
        .catch(err => res.status(500).json({ error: "Error al crear proyecto", detalle: err }));
}

export function updateProyectoAPI(req, res) {
    const id = req.params.id;

    const proyecto = {
        name: req.body.name,
        description: req.body.description,
        link: req.body.link,
        img: req.body.img,
        technologies: Array.isArray(req.body.technologies) ? req.body.technologies : [],
        section: req.body.section,
        idCliente: req.body.idCliente !== undefined ? Number(req.body.idCliente) : 0
    };

    const errores = validarProyecto(proyecto);
    if (errores.length > 0) return res.status(400).json({ errores });

    service.editarProyecto(id, proyecto)
        .then(proyectoEditado => res.status(200).json(proyectoEditado))
        .catch(err => res.status(500).json({ error: "Error al actualizar proyecto", detalle: err }));
}

export function deleteProyectoAPI(req, res) {
    const id = req.params.id;

    service.borrarProyecto(id)
        .then(() => res.status(202).json({ message: `Proyecto ${id} eliminado correctamente` }))
        .catch(err => res.status(500).json({ error: "Error al eliminar proyecto", detalle: err }));
}
