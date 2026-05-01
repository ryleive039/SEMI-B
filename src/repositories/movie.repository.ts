import { prisma } from "@/lib/prisma";
import { MovieStatus } from "@/generated/prisma/enums";

type CreateMovieInput = {
  userId: string;
  title: string;
  genre: string;
  status: MovieStatus;
  rating?: number;
};

type UpdateMovieInput = {
  title?: string;
  genre?: string;
  status?: MovieStatus;
  rating?: number | null;
};

export class MovieRepository {
  async create(data: CreateMovieInput) {
    return prisma.movie.create({ data });
  }

  async findByUserId(userId: string) {
    return prisma.movie.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  }

  async findOwnedMovieById(id: string, userId: string) {
    return prisma.movie.findFirst({
      where: { id, userId },
    });
  }

  async update(id: string, data: UpdateMovieInput) {
    return prisma.movie.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.movie.delete({
      where: { id },
    });
  }
}
