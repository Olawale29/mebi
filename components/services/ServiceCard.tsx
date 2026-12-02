"use client";

import Link from "next/link";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-primary/20 bg-surface-tint p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5"
    >
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-muted">{service.number}</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 text-ink transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>

      <h3 className="mt-5 text-xl font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-primary">
        {service.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
        {service.shortDescription}
      </p>

      <div className="mt-6 border-t border-primary/15 pt-4">
        <span className="block text-[11px] uppercase tracking-[0.1em] text-muted/70">
          Starting from
        </span>
        <span className="text-lg font-semibold text-primary">
          {service.startingPrice}
          {service.startingPeriod && (
            <span className="text-sm font-normal text-muted">{service.startingPeriod}</span>
          )}
        </span>
      </div>
    </Link>
  );
}
