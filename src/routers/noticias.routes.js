import { Router } from "express";
const noticiasRoutes = Router();

import { saveNoticia, getNoticias } from "../controllers/noticias.ctrl.js";
noticiasRoutes.get("/", getNoticias);

noticiasRoutes.post("/save", saveNoticia);


export default noticiasRoutes;
