import path from "path";
import express from "express";
import * as homeViews from "./views/home.views.js";
import proyectosRoutes from "./routes/proyectos.routes.js";
import clientesRoutes from "./routes/clientes.routes.js";
import apiProyectosRoutes from "./api/routes/proyectos.api.routes.js";
import clientesApiRoutes from "./api/routes/clientes.api.routes.js";
import { connect } from "./config/db.js";

const app = express();

app.get("/", (req, res) => {
    res.send(homeViews.homePage());
});

app.use(express.static(path.join(process.cwd(), "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connect().then(() => {

    app.use("/", proyectosRoutes);
    app.use("/", clientesRoutes);

    app.use("/api/proyectos", apiProyectosRoutes);
    app.use("/api/clientes", clientesApiRoutes);

    app.listen(3333, () => {
        console.log("Servidor funcionando en http://localhost:3333");
    });
});
