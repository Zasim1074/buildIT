import Link from "next/link";
import Image from "next/image";
import type { MouseEventHandler, ReactNode } from "react";
import { site } from "@/data/data";

export function Logo({
  compact = false,
  onClick,
  leading,
}: {
  compact?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  leading?: ReactNode;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`brand ${compact ? "brand-compact" : ""}`}
      aria-label={`${site.displayName} home`}
    >
      {leading}
      <span className="brand-image"><Image src="/build-it-wordmark.png" alt="" width={560} height={143} priority /></span>
    </Link>
  );
}
