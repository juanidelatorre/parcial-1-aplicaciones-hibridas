import express from "express";
import * as controller from "../controllers/clientes.controllers.js";

const router = express.Router();

router.get("/clientes", controller.getClientes);

router.get("/clientes/nuevo", controller.formularioNuevoCliente);
router.post("/clientes/nuevo", controller.guardarCliente);

router.get("/clientes/:id", controller.getClienteById);

router.get("/clientes/:id/proyectos", controller.getProyectosCliente);

router.get("/clientes/editar/:id", controller.formularioEditarCliente);
router.post("/clientes/editar/:id", controller.editarCliente);

router.get("/clientes/borrar/:id", controller.formularioBorrarCliente);
router.post("/clientes/borrar/:id", controller.borrarCliente);

export default router;
