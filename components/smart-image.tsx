import NextImage, { type ImageProps } from "next/image";
import { imageAlt } from "@/lib/alt-text";

/**
 * next/image that never ships an empty alt: when a page gives none (or an empty one from
 * the admin), a description is made from the file name, so search engines can read every picture.
 */
export default function Image({ alt, src, ...props }: ImageProps) {
  return <NextImage {...props} src={src} alt={imageAlt(src, alt)} />;
}
