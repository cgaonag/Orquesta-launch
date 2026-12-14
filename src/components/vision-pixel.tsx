"use client";

import { useEffect } from "react";

import { trackMetaViewContent } from "@/lib/meta-pixel";

export function VisionPixel() {
  useEffect(() => trackMetaViewContent(), []);
  return null;
}
