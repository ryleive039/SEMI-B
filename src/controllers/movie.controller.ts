import { Request, Response } from "express";
import { MovieStatus } from "@/generated/prisma/enums";
import { MovieRepository } from "@/repositories/movie.repository";

export class MovieController {
  private readonly movieRepository = new MovieRepository();

  public create = async (req: Request, res: Response) => {
    if (!req.userId) {
      return res.status(401).json({ code: 401, status: "error", message: "Authentication required" });
    }

    const { title, genre, status, rating } = req.body as {
      title: string;
      genre: string;
      status: MovieStatus;
      rating?: number;
    };

    const movie = await this.movieRepository.create({
      userId: req.userId,
      title,
      genre,
      status,
      rating,
    });

    return res.status(201).json({ code: 201, status: "success", message: "Movie created", data: movie });
  };

  public getMine = async (req: Request, res: Response) => {
    if (!req.userId) {
      return res.status(401).json({ code: 401, status: "error", message: "Authentication required" });
    }

    const movies = await this.movieRepository.findByUserId(req.userId);
    return res.status(200).json({ code: 200, status: "success", data: movies });
  };

  public updateMine = async (req: Request, res: Response) => {
    if (!req.userId) {
      return res.status(401).json({ code: 401, status: "error", message: "Authentication required" });
    }

    const movieId = req.params.id;
    const ownedMovie = await this.movieRepository.findOwnedMovieById(movieId, req.userId);
    if (!ownedMovie) {
      return res.status(404).json({ code: 404, status: "error", message: "Movie not found" });
    }

    const { title, genre, status, rating } = req.body as {
      title?: string;
      genre?: string;
      status?: MovieStatus;
      rating?: number | null;
    };

    const updated = await this.movieRepository.update(movieId, { title, genre, status, rating });
    return res.status(200).json({ code: 200, status: "success", message: "Movie updated", data: updated });
  };

  public deleteMine = async (req: Request, res: Response) => {
    if (!req.userId) {
      return res.status(401).json({ code: 401, status: "error", message: "Authentication required" });
    }

    const movieId = req.params.id;
    const ownedMovie = await this.movieRepository.findOwnedMovieById(movieId, req.userId);
    if (!ownedMovie) {
      return res.status(404).json({ code: 404, status: "error", message: "Movie not found" });
    }

    await this.movieRepository.delete(movieId);
    return res.status(200).json({ code: 200, status: "success", message: "Movie deleted" });
  };
}
