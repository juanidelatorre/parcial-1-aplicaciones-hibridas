import { getDB } from "../config/db.js";

export async function obtenerTodos() {
    const db = getDB();
    return await db.collection("clientes").find().toArray();
}

export async function obtenerPorId(id) {
    const db = getDB();
    return await db.collection("clientes").findOne({ id: Number(id) });
}

export async function crear(cliente) {
    const db = getDB();

    const ultimoCliente = await db
        .collection("clientes")
        .find()
        .sort({ id: -1 })
        .limit(1)
        .toArray();

    const siguienteId = ultimoCliente.length > 0 ? ultimoCliente[0].id + 1 : 1;
    cliente.id = siguienteId;

    const result = await db.collection("clientes").insertOne(cliente);

    return await obtenerPorId(cliente.id);
}

export async function editar(id, cliente) {
    const db = getDB();
    const idNum = Number(id);

    const result = await db.collection("clientes").updateOne(
        { id: idNum },
        {
            $set: {
                ...(cliente.name !== undefined && { name: cliente.name }),
                ...(cliente.photo !== undefined && { photo: cliente.photo }),
                ...(cliente.description !== undefined && { description: cliente.description })
            }
        }
    );

    if (result.matchedCount === 0) {
        return null;
    }

    return await obtenerPorId(idNum);
}

export async function borrar(id) {
    const db = getDB();
    await db.collection("clientes").deleteOne({ id: Number(id) });
    return id;
}

export async function obtenerProyectosCliente(idCliente) {
    const db = getDB();
    return await db.collection("proyectos").find({ idCliente: Number(idCliente) }).toArray();
}
