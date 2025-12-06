import express from "express";
import * as controller from "../controllers/proyectos.api.controllers.js";

const router = express.Router();

router.get("/", controller.getProyectosAPI);

router.get("/:id", controller.getProyectoByIdAPI);

router.post("/", controller.createProyectoAPI);

router.put("/:id", controller.updateProyectoAPI);

router.delete("/:id", controller.deleteProyectoAPI);

export default router;
