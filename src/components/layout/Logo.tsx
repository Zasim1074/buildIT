import Link from "next/link";
import Image from "next/image";
import type { MouseEventHandler } from "react";
import { site } from "@/data/data";

export function Logo({
  compact = false,
  onClick,
}: {
  compact?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`brand ${compact ? "brand-compact" : ""}`}
      aria-label={`${site.displayName} home`}
    >
      <span className="brand-image"><Image src="/build-it-wordmark-ink.png" alt="" width={560} height={143} priority /></span>
    </Link>
  );
}
