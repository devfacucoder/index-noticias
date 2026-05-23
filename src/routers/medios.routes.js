import { Router } from "express";
const mediosRouter = Router();
import { getMedios,createMedio,editMedio } from "../controllers/medios.ctrl.js";
//import { mostrarTodo } from "../util/RSS.js";

mediosRouter.get('/', getMedios);
mediosRouter.post('/', createMedio);
mediosRouter.put('/:id', editMedio);

export default mediosRouter;

