import { Router } from "express";
import authRoutes from "@/routes/auth.routes";
import movieRoutes from "@/routes/movie.routes";

const router = Router();

// Auth Endpoints
router.use("/auth", authRoutes);

// Movie Watchlist Endpoints
router.use("/movies", movieRoutes);

export default router;