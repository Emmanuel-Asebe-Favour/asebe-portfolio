import Image from "next/image";
import type { ApprovedImage } from "@/content/media";
import styles from "@/styles/advanced.module.css";

export function PortfolioImage({ image, sizes, eager }: {
  readonly image: ApprovedImage;
  readonly sizes: string;
  readonly eager?: boolean;
}) {
  return (
    <Image
      className={styles.image}
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      loading={eager ? "eager" : undefined}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
