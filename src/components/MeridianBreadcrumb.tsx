import Link from "next/link";
import type { Category } from "@/types/article";
import { getCategoryMeta } from "@/lib/categories";

interface MeridianBreadcrumbProps {
  category: Category;
  className?: string;
}

export default function MeridianBreadcrumb({ category, className }: MeridianBreadcrumbProps) {
  const meta = getCategoryMeta(category);
  const segments = [
    { label: "Meridian", href: "/" },
    { label: "Nebraska", href: "/category/nebraska" },
  ];

  if (meta && meta.slug !== "nebraska") {
    segments.push({ label: meta.label.toUpperCase(), href: `/category/${meta.slug}` });
  }

  return (
    <nav aria-label="Breadcrumb" className={`mono-label flex flex-wrap items-center gap-2 text-[11px] text-muted ${className ?? ""}`}>
      {segments.map((segment, index) => (
        <span key={segment.href} className="flex items-center gap-2">
          {index > 0 ? (
            <span aria-hidden="true" className="opacity-50">
              •
            </span>
          ) : null}
          <Link href={segment.href} className="transition hover:text-sunset">
            {segment.label.toUpperCase()}
          </Link>
        </span>
      ))}
    </nav>
  );
}
