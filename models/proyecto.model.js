import { getDB } from "../config/db.js";

export async function obtenerTodos() {
    const db = getDB();
    return await db.collection("proyectos").find().toArray();
}

export async function obtenerPorId(id) {
    const db = getDB();
    return await db.collection("proyectos").findOne({ id: Number(id) });
}

export async function crear(datos) {
    const db = getDB();
    const ultimo = await db.collection("proyectos").find().sort({ id: -1 }).limit(1).toArray();
    const nuevoId = ultimo.length > 0 ? ultimo[0].id + 1 : 1;
    const nuevo = {
        id: nuevoId,
        name: datos.name,
        description: datos.description,
        link: datos.link,
        img: datos.img,
        technologies: datos.technologies,
        section: datos.section,
        idCliente: datos.idCliente || null,
    };
    await db.collection("proyectos").insertOne(nuevo);
    return nuevo;
}

export async function editar(id, datos) {
    const db = getDB();
    await db.collection("proyectos").updateOne(
        { id: Number(id) },
        {
            $set: {
                name: datos.name,
                description: datos.description,
                link: datos.link,
                img: datos.img,
                technologies: datos.technologies,
                section: datos.section,
                idCliente: datos.idCliente || null,
            },
        }
    );
    return await obtenerPorId(id);
}

export async function borrar(id) {
    const db = getDB();
    await db.collection("proyectos").deleteOne({ id: Number(id) });
    return id;
}

export async function obtenerPorSeccion(section) {
    const db = getDB();
    return await db.collection("proyectos").find({ section }).toArray();
}

export async function obtenerPorCliente(idCliente) {
    const db = getDB();
    return await db.collection("proyectos").find({ idCliente: Number(idCliente) }).toArray();
}
