'use client';

// src/lib/cn.ts
import { extendTailwindMerge } from "tailwind-merge";
var twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      shadow: [
        {
          shadow: [
            "control",
            "control-hover",
            "primary",
            "well",
            "well-checked",
            "checkbox-checked",
            "thumb",
            "thumb-checked",
            "card",
            "card-hover",
            "overlay",
            "banner",
            "banner-neutral",
            "frame"
          ]
        }
      ]
    }
  }
});
function cn2(...values) {
  return twMerge(values);
}

export { cn2 };
