import Image from "next/image";

import { cn } from "@/lib/utils";

export function Logo({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const src =
    variant === "dark"
      ? "/brand/orquesta-logo-dark.svg"
      : "/brand/orquesta-logo-light.svg";

  return (
    <Image
      src={src}
      alt="Orquesta"
      width={880}
      height={241}
      unoptimized
      priority={variant === "light"}
      className={cn("h-8 w-auto", className)}
    />
  );
}
