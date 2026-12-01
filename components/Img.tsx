import Image, { type ImageProps } from "next/image";
import { blurs } from "@/data/blur";

/** next/image with a blurred preview for local photos (data/blur.ts), so a frame never sits empty while its photo loads. */
export default function Img(props: ImageProps) {
  const blur = typeof props.src === "string" ? blurs[props.src] : undefined;
  return <Image placeholder={blur ? "blur" : "empty"} blurDataURL={blur} {...props} />;
}
