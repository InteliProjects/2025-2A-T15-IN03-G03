import { Suspense } from "react";
import { adminGetUsers } from "../../data/admin/admin-get-users";
import {
  AdminUserCard,
  AdminUserCardSkeleton,
} from "./_components/admin-user-card";
import { EmptyState } from "@/components/general/empty-state";

export default async function AdminUsersPage() {
  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Gestionar Usuarios</h1>
        <p className="text-muted-foreground">
          Visualice y gestione todos los usuarios registrados en el sistema
        </p>
      </div>

      <Suspense fallback={<RenderUsersSkeletonLayout />}>
        <RenderUsers />
      </Suspense>
    </>
  );
}

async function RenderUsers() {
  const users = await adminGetUsers();

  if (users.length === 0) {
    return (
      <EmptyState
        title="Ningún usuario encontrado"
        description="No hay usuarios registrados en el sistema."
        buttonText="Volver al inicio"
        href="/admin"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {users.map((user) => (
        <AdminUserCard key={user.id} data={user} />
      ))}
    </div>
  );
}

function RenderUsersSkeletonLayout() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <AdminUserCardSkeleton key={index} />
      ))}
    </div>
  );
}
