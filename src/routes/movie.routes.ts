import { Router } from "express";
import { AuthMiddleware } from "@/middlewares/auth-middleware";
import { validateSchema } from "@/middlewares/validate-schema";
import { MovieController } from "@/controllers/movie.controller";
import { createMovieSchema, movieIdParamSchema, updateMovieSchema } from "@/schema/movie/movie.schema";

const router = Router();
const authMiddleware = new AuthMiddleware();
const movieController = new MovieController();

router.use(authMiddleware.execute);
router.post("/", validateSchema(createMovieSchema), movieController.create);
router.get("/", movieController.getMine);
router.put("/:id", validateSchema(updateMovieSchema), movieController.updateMine);
router.delete("/:id", validateSchema(movieIdParamSchema), movieController.deleteMine);

export default router;
