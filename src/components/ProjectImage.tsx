import { useState, type ComponentProps } from "react";
import { projectSizes } from "@/data/project-image-sizes";

type Props = ComponentProps<"img"> & { src: string };

export function ProjectImage({ src, sizes = "100vw", loading = "lazy", ...props }: Props) {
  const [failedSource, setFailedSource] = useState<string>();
  const candidates = failedSource === src ? undefined : projectSizes[src];
  return (
    <img
      src={src}
      srcSet={candidates}
      sizes={candidates ? (loading === "lazy" ? "auto, " + sizes : sizes) : undefined}
      loading={loading}
      decoding="async"
      {...props}
      onError={event => {
        if (candidates && event.currentTarget.currentSrc !== event.currentTarget.src) {
          setFailedSource(src);
        } else {
          props.onError?.(event);
        }
      }}
    />
  );
}
