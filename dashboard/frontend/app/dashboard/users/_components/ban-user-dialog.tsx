"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { banUserAction, unbanUserAction } from "../actions";

interface BanUserDialogProps {
  user: AdminUserType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BanUserDialog({
  user,
  open,
  onOpenChange,
}: BanUserDialogProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [banReason, setBanReason] = useState(user.banReason || "");
  const [banDuration, setBanDuration] = useState("");

  const isBanned = user.banned;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      let result;

      if (isBanned) {
        // Desbanir usuário
        result = await unbanUserAction(user.id);
      } else {
        // Banir usuário
        const banExpires = banDuration
          ? new Date(Date.now() + parseInt(banDuration) * 24 * 60 * 60 * 1000)
          : null;

        result = await banUserAction(user.id, banReason, banExpires);
      }

      if (result.success) {
        toast.success(
          isBanned
            ? "Usuario desbloqueado exitosamente!"
            : "Usuario bloqueado exitosamente!"
        );
        onOpenChange(false);
        router.refresh();
      } else {
        toast.error(result.error || "Error al procesar solicitud");
      }
    } catch {
      toast.error("Error al procesar solicitud");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {isBanned ? "Desbloquear Usuario" : "Bloquear Usuario"}
          </DialogTitle>
          <DialogDescription>
            {isBanned
              ? "¿Está seguro que desea desbloquear este usuario? Podrá acceder al sistema nuevamente."
              : "Bloquear este usuario impedirá que acceda al sistema. Puede definir un motivo y duración del bloqueo."}
          </DialogDescription>
        </DialogHeader>

        {!isBanned && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="banReason">Motivo del bloqueo</Label>
              <Textarea
                id="banReason"
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
                placeholder="Describa el motivo del bloqueo..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="banDuration">Duración del bloqueo (días)</Label>
              <Input
                id="banDuration"
                type="number"
                value={banDuration}
                onChange={(e) => setBanDuration(e.target.value)}
                placeholder="Deje vacío para bloqueo permanente"
                min="1"
              />
              <p className="text-xs text-muted-foreground">
                Deje vacío para bloqueo permanente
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
              <Button type="submit" variant="destructive" disabled={isLoading}>
                {isLoading ? "Procesando..." : "Bloquear Usuario"}
              </Button>
            </DialogFooter>
          </form>
        )}

        {isBanned && (
          <div className="space-y-4">
            {user.banReason && (
              <div className="p-3 bg-destructive/10 rounded-md">
                <p className="text-sm font-medium text-destructive">
                  Motivo actual:
                </p>
                <p className="text-sm text-destructive">{user.banReason}</p>
              </div>
            )}

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
              >
                Cancelar
              </Button>
              <Button onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? "Procesando..." : "Desbloquear Usuario"}
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
