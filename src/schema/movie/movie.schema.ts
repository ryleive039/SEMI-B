import { z } from "zod";

const movieStatusSchema = z.enum(["PLAN_TO_WATCH", "WATCHING", "COMPLETED", "DROPPED"]);

export const createMovieSchema = z.object({
  body: z.object({
    title: z.string().min(1, "Title is required"),
    genre: z.string().min(1, "Genre is required"),
    status: movieStatusSchema.default("PLAN_TO_WATCH"),
    rating: z.number().int().min(1).max(10).optional(),
  }),
});

export const updateMovieSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid movie id"),
  }),
  body: z.object({
    title: z.string().min(1).optional(),
    genre: z.string().min(1).optional(),
    status: movieStatusSchema.optional(),
    rating: z.number().int().min(1).max(10).nullable().optional(),
  }),
});

export const movieIdParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid movie id"),
  }),
});
