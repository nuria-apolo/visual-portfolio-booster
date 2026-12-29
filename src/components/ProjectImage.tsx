import type { ComponentProps } from "react";
import { projectSizes } from "@/data/project-image-sizes";

type Props = ComponentProps<"img"> & { src: string };

export function ProjectImage({ src, sizes = "100vw", loading = "lazy", ...props }: Props) {
  const candidates = projectSizes[src];
  return (
    <img
      src={src}
      srcSet={candidates}
      sizes={candidates ? (loading === "lazy" ? "auto, " + sizes : sizes) : undefined}
      loading={loading}
      decoding="async"
      {...props}
    />
  );
}
