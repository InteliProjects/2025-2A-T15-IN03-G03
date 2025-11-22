import { CloudUploadIcon, Loader2, XIcon, FileSpreadsheet } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function RenderEmptyState({ isDragActive }: { isDragActive: boolean }) {
  return (
    <div className="text-center">
      <div className="flex items-center mx-auto justify-center size-12 rounded-full bg-muted mb-4">
        <CloudUploadIcon
          className={cn(
            "size-6 text-muted-foreground",
            isDragActive && "text-primary"
          )}
        />
      </div>
      <p className="text-base font-semibold text-foreground">
        Suelta tu hoja de cálculo aquí o{" "}
        <span className="text-primary font-bold cursor-pointer">
          haz clic para enviar
        </span>
      </p>
      <p className="text-sm text-muted-foreground mt-2">
        Formatos aceptados: .xlsx, .xls, .csv, .ods
      </p>
      <Button type="button" className="mt-4">
        Seleccionar Hoja de Cálculo
      </Button>
    </div>
  );
}

export function RenderErrorState() {
  return (
    <div className="text-center">
      <div className="flex items-center mx-auto justify-center size-12 rounded-full bg-destructive/30 mb-4">
        <FileSpreadsheet className={cn("size-6 text-destructive")} />
      </div>

      <p className="text-base font-semibold">Error en la Carga</p>
      <p className="text-xs mt-1 text-muted-foreground">
        Error al procesar hoja de cálculo
      </p>
      <Button className="mt-4" type="button">
        Intentar de Nuevo
      </Button>
    </div>
  );
}

export function RenderUploadedState({
  isDeleting,
  handleRemoveFile,
}: {
  isDeleting: boolean;
  handleRemoveFile: () => void;
}) {
  return (
    <div className="relative group w-full h-full flex items-center justify-center">
      <div className="flex flex-col items-center justify-center text-center p-4">
        <FileSpreadsheet className="size-12 text-green-500 mb-2" />
        <p className="text-sm font-medium">Hoja de Cálculo Cargada</p>
        <p className="text-xs text-muted-foreground mt-1">
          Archivo procesado exitosamente
        </p>
      </div>
      <Button
        variant="destructive"
        size="icon"
        className={cn("absolute top-4 right-4")}
        onClick={handleRemoveFile}
        disabled={isDeleting}
      >
        {isDeleting ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <XIcon className="size-4" />
        )}
      </Button>
    </div>
  );
}

export function RenderUploadingState({
  progress,
  file,
}: {
  progress: number;
  file: File;
}) {
  return (
    <div className="text-center flex justify-center items-center flex-col">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
        <FileSpreadsheet className="size-8 text-primary animate-pulse" />
      </div>

      <div className="w-full bg-muted rounded-full h-2 mb-4">
        <div
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="text-sm font-medium text-foreground">
        Procesando hoja de cálculo...
      </p>
      <p className="text-xs text-muted-foreground truncate max-w-xs mt-1">
        {file.name}
      </p>
    </div>
  );
}
