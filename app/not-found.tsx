import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <PageIntro
      kicker="404"
      title="Page not found"
      lead="The page you were looking for does not exist or has moved."
    >
      <div className="actions">
        <Link href="/" className="btn btn--light">
          Return home
        </Link>
        <Link href="/companies" className="btn btn--line">
          View platforms
        </Link>
      </div>
    </PageIntro>
  );
}
