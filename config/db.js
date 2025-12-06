import { MongoClient } from "mongodb";

const uri = "mongodb+srv://admin:hibridas2025@hibridas.pije49a.mongodb.net/AH20232CP1?retryWrites=true&w=majority&appName=hibridas";

const client = new MongoClient(uri);
let db = null;

export async function connect() {
    try {
        await client.connect();
        db = client.db("AH20232CP1");
        console.log("Conectado");
        return db;
    } catch (error) {
        console.error("Error conectando: ", error);
    }
}

export function getDB() {
    if (!db) {
        throw new Error("La base de datos no está conectada");
    }
    return db;
}
