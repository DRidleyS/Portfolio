import { ArrowUpRight } from "lucide-react";

/** Drafted look for every icon: square caps, mitred joins, medium line weight. */
export const ico = {
  size: 18,
  strokeWidth: 1.75,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
  "aria-hidden": true,
} as const;

/** Any link that leaves the page opens in a new tab. */
export default function Ext({
  href,
  className,
  arrow,
  children,
}: {
  href: string;
  className?: string;
  arrow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      {arrow && <ArrowUpRight {...ico} className="ico ico--after" />}
    </a>
  );
}
