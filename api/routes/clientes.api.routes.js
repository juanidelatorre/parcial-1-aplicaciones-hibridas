import express from "express";
import * as controller from "../controllers/clientes.api.controllers.js";

const router = express.Router();

router.get("/", controller.getClientesAPI);

router.get("/:id", controller.getClienteByIdAPI);

router.post("/", controller.createClienteAPI);

router.put("/:id", controller.editarClienteAPI);

router.delete("/:id", controller.editarClienteAPI);

router.get("/:id/proyectos", controller.getProyectosClienteAPI);

export default router;
