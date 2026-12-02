import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full min-w-0 rounded-lg border border-line bg-white px-3.5 text-base text-ink shadow-none transition-colors placeholder:text-[#94a3b8] focus-visible:border-cobalt focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cobalt/15 disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-danger aria-invalid:ring-4 aria-invalid:ring-danger/10",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
