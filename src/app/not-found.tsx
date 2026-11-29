import Link from "next/link";
import { Intro } from "@/components/site-parts";

export default function NotFound() {
  return (
    <Intro eyebrow="Page not found" title="We couldn’t find that page"
      description="Visit the homepage or browse our mobility equipment services.">
      <div className="actions">
        <Link className="button primary" href="/">Back to home</Link>
        <Link className="button on-dark" href="/services">Browse services</Link>
      </div>
    </Intro>
  );
}
