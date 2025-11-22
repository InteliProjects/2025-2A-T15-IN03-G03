import "server-only";

import { prisma } from "@/lib/db";
import { requireAdmin } from "@/app/data/admin/require-admin";

export async function adminGetUsers() {
  await requireAdmin();

  const data = await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
    select: {
      id: true,
      name: true,
      email: true,
      emailVerified: true,
      image: true,
      role: true,
      banned: true,
      banReason: true,
      banExpires: true,
      createdAt: true,
      updatedAt: true,
      sessions: {
        select: {
          id: true,
          expiresAt: true,
          createdAt: true,
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 1,
      },
    },
  });

  // Add last access information
  const usersWithLastAccess = data.map((user) => {
    // Get last access (most recent session)
    const lastAccess = user.sessions[0]?.createdAt || user.updatedAt;

    return {
      ...user,
      lastAccess,
    };
  });

  return usersWithLastAccess;
}

export type AdminUserType = Awaited<ReturnType<typeof adminGetUsers>>[0];
