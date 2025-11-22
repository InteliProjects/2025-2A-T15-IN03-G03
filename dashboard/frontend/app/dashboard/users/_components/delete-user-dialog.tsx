"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { AdminUserType } from "@/app/data/admin/admin-get-users";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { deleteUserAction } from "../actions";

interface DeleteUserDialogProps {
  user: AdminUserType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeleteUserDialog({
  user,
  open,
  onOpenChange,
}: DeleteUserDialogProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleDelete = async () => {
    setIsLoading(true);

    try {
      const result = await deleteUserAction(user.id);

      if (result.success) {
        toast.success("Usuario eliminado exitosamente!");
        onOpenChange(false);
        router.refresh();
      } else {
        toast.error(result.error || "Error al eliminar usuario");
      }
    } catch {
      toast.error("Error al eliminar usuario");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-destructive">
            <Trash2 className="size-5" />
            Eliminar Usuario
          </DialogTitle>
          <DialogDescription>
            ¿Está seguro que desea eliminar este usuario? Esta acción es{" "}
            <strong>irreversible</strong> y eliminará permanentemente:
            <ul className="mt-2 space-y-1 text-sm">
              <li>• Toda la información del usuario</li>
              <li>• Todas las inscripciones en cursos</li>
              <li>• Todo el progreso en las clases</li>
              <li>• Todas las sesiones activas</li>
            </ul>
          </DialogDescription>
        </DialogHeader>

        <div className="p-4 bg-destructive/10 rounded-md">
          <p className="text-sm font-medium text-destructive">
            Usuario a eliminar:
          </p>
          <p className="text-sm text-destructive">
            <strong>{user.name}</strong> ({user.email})
          </p>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Cancelar
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleDelete}
            disabled={isLoading}
          >
            {isLoading ? "Eliminando..." : "Eliminar Usuario"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
