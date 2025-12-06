import express from "express";
import * as controller from "../controllers/proyectos.controller.js";

const router = express.Router();

router.get("/proyectos", controller.getProyectos);

router.get("/proyectos/nuevo", controller.formularioNuevoProyecto);
router.post("/proyectos/nuevo", controller.guardarProyecto);

router.get("/proyectos/editar/:id", controller.formularioEditarProyecto);
router.post("/proyectos/editar/:id", controller.editarProyecto);

router.get("/proyectos/borrar/:id", controller.formularioBorrarProyecto);
router.post("/proyectos/borrar/:id", controller.borrarProyecto);

router.get("/proyectos/:id", controller.getProyectoById);

router.get("/proyectos/section/:section", controller.getProyectosPorSeccion);

export default router;
