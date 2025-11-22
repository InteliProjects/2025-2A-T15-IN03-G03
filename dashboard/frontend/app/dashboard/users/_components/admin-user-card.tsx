"use client";

import { useState } from "react";
import {
  Ban,
  Calendar,
  CheckCircle,
  Edit,
  MoreVertical,
  ShieldCheck,
  Trash2,
  User,
  XCircle,
} from "lucide-react";
import { AdminUserType } from "@/app/data/admin/admin-get-users";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { EditUserDialog } from "./edit-user-dialog";
import { BanUserDialog } from "./ban-user-dialog";
import { DeleteUserDialog } from "./delete-user-dialog";

interface AdminUserCardProps {
  data: AdminUserType;
}

export function AdminUserCard({ data }: AdminUserCardProps) {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [banDialogOpen, setBanDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const isBanned = data.banned;
  const isAdmin = data.role === "admin";

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("es-CO", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(new Date(date));
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <Card className="group relative">
        {/* Status badges */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
          {isBanned && (
            <Badge variant="destructive" className="text-xs">
              <Ban className="size-3 mr-1" />
              Bloqueado
            </Badge>
          )}
          {isAdmin && (
            <Badge variant="default" className="text-xs">
              <ShieldCheck className="size-3 mr-1" />
              Admin
            </Badge>
          )}
        </div>

        {/* Dropdown menu */}
        <div className="absolute top-2 right-2 z-10">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" size="icon">
                <MoreVertical className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuItem onClick={() => setEditDialogOpen(true)}>
                <Edit className="size-4 mr-2" />
                Editar Usuario
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setBanDialogOpen(true)}>
                {isBanned ? (
                  <>
                    <CheckCircle className="size-4 mr-2" />
                    Desbloquear Usuario
                  </>
                ) : (
                  <>
                    <Ban className="size-4 mr-2" />
                    Bloquear Usuario
                  </>
                )}
              </DropdownMenuItem>
              {!isAdmin && (
                <DropdownMenuItem
                  onClick={() => setDeleteDialogOpen(true)}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="size-4 mr-2" />
                  Eliminar Usuario
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <CardHeader className="mt-3">
          <div className="flex items-center gap-3">
            <Avatar className="size-12">
              <AvatarImage src={data.image || ""} alt={data.name || ""} />
              <AvatarFallback>
                {data.name ? (
                  getInitials(data.name)
                ) : (
                  <User className="size-6" />
                )}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-lg truncate">
                {data.name || "Usuario sin nombre"}
              </h3>
              <p className="text-sm text-muted-foreground truncate">
                {data.email}
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Estadísticas básicas */}
          <div className="grid grid-cols-1 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">Creado:</span>
              <span className="font-medium">{formatDate(data.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-muted-foreground" />
              <span className="text-muted-foreground">Último acceso:</span>
              <span className="font-medium">{formatDate(data.lastAccess)}</span>
            </div>
          </div>

          {/* Motivo del bloqueo */}
          {isBanned && data.banReason && (
            <div className="p-2 bg-destructive/10 rounded-md">
              <p className="text-xs text-destructive font-medium">
                Motivo del bloqueo:
              </p>
              <p className="text-xs text-destructive">{data.banReason}</p>
              {data.banExpires && (
                <p className="text-xs text-destructive">
                  Expira el: {formatDate(data.banExpires)}
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <EditUserDialog
        user={data}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
      />
      <BanUserDialog
        user={data}
        open={banDialogOpen}
        onOpenChange={setBanDialogOpen}
      />
      <DeleteUserDialog
        user={data}
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
      />
    </>
  );
}

export function AdminUserCardSkeleton() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-3">
          <Skeleton className="size-12 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-2 w-full" />
          <Skeleton className="h-3 w-2/3" />
        </div>
        <Skeleton className="h-4 w-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-1/3" />
          <div className="space-y-1">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-1 w-full" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
