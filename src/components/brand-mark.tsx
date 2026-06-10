import Image from "next/image";
import Link from "next/link";
import styles from "@/styles/site.module.css";

type BrandMarkProps = {
  tagline?: string;
};

export function BrandMark({ tagline }: BrandMarkProps) {
  return (
    <Link aria-label="Mobility HQ home" className={styles.brandMark} href="/">
      <span className={styles.brandBadge}>
        <Image
          alt="Mobility HQ brand mark"
          height={72}
          src="/brand/mark-navy-on-cream.jpg"
          width={72}
        />
      </span>
      <span className={styles.brandCopy}>
        <strong className={styles.brandName}>Mobility HQ</strong>
        {tagline ? <span className={styles.brandTag}>{tagline}</span> : null}
      </span>
    </Link>
  );
}
