import { prisma } from "@/lib/prisma";

export class UserRepository {
  async findById(id: string) {
    return await prisma.user.findFirst({ 
      where: { id },
      select: { id: true, email: true, isVerified: true, createdAt: true },
    });
  }

  async findByEmail(email: string) {
    return await prisma.user.findFirst({ where: { email } });
  }

  async create(data: { email: string; password: string }) {
    return await prisma.user.create({ 
      data,
      select: { id: true, email: true, isVerified: true, createdAt: true },
    });
  }

  async markVerified(userId: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { isVerified: true },
      select: { id: true, email: true, isVerified: true },
    });
  }
}