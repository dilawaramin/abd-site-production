import Image from "next/image";
import Link from "next/link";

export function BrandMark() {
  return (
    <Link className="brand" href="/" aria-label="Mobility HQ home">
      <Image
        src="/brand/mark-white.svg"
        alt=""
        width={44}
        height={44}
        loading="eager"
        unoptimized
      />
      <span>Mobility HQ</span>
    </Link>
  );
}
