"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Logo() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Evita incompatibilidade de hidratação
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Retorna um espaço reservado durante a hidratação
    return (
      <div className="flex items-center gap-2 font-medium">
        <div className="w-[208px] h-[50px] bg-muted animate-pulse rounded" />
      </div>
    );
  }

  // Determina qual logo usar baseado no tema
  const logoSrc =
    resolvedTheme === "dark"
      ? "/logo_EAFIT_blanco.svg"
      : "/logo_EAFIT_negro.svg";

  return (
    <div className="flex items-center gap-2 font-medium">
      <Image
        src={logoSrc}
        alt="EAFIT"
        width={104}
        height={50}
        priority
        className="h-auto w-auto flex"
      />
    </div>
  );
}
