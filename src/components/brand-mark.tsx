import Image from "next/image";
import Link from "next/link";

export function BrandMark({ reversed = false }: { reversed?: boolean }) {
  return (
    <Link className="brand" href="/" aria-label="Mobility HQ home">
      <Image
        src={reversed ? "/brand/mark-white.svg" : "/brand/mark-navy.svg"}
        alt=""
        width={44}
        height={44}
        loading={reversed ? "lazy" : "eager"}
        unoptimized
      />
      <span>Mobility HQ</span>
    </Link>
  );
}
