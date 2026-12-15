/**
 * "Space Construction Suite" cross-link block (guide: connect pmspace.ai
 * (management) <-> spacelean.ai (planning/BIM scheduling) <-> spacecapture.ai
 * (field capture) so the three sites share SEO authority and visitors).
 * Clicks are tracked as `ecosystem_link_click` by src/components/CtaTracker.tsx.
 */
import Link from "next/link";
import { Camera, GitBranch, LayoutDashboard, ArrowUpRight } from "lucide-react";

const SUITE = [
  {
    name: "PMSpace AI",
    role: "Project management & delay forecasting",
    href: "/",
    icon: LayoutDashboard,
    current: true,
    blurb:
      "The project record: schedules, RFIs, documents, cost signals, and AI delay-risk alerts in one place.",
  },
  {
    name: "SpaceLean",
    role: "BIM-integrated planning & scheduling",
    href: "https://spacelean.ai/",
    icon: GitBranch,
    current: false,
    blurb:
      "IFC/Revit models, auto-mapped task dependencies, crew-clash detection, and 4D schedule visualization.",
  },
  {
    name: "SpaceCapture",
    role: "Offline field inspection & photos",
    href: "https://spacecapture.ai/",
    icon: Camera,
    current: false,
    blurb:
      "Snap defect photos offline, let AI tag issues, and export structured inspection reports from the jobsite.",
  },
];

export default function SpaceEcosystem() {
  return (
    <section
      aria-labelledby="space-ecosystem-heading"
      className="border-t border-white/10 bg-black py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-purple-300">
            Part of the Space Construction Suite
          </p>
          <h2
            id="space-ecosystem-heading"
            className="mt-3 text-3xl sm:text-4xl font-bold text-white"
          >
            Plan it. Capture it. Manage it.
          </h2>
          <p className="mt-4 text-white/70">
            Three products, one construction data layer. Start anywhere — the
            projects stay connected.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SUITE.map((product) => {
            const Icon = product.icon;
            const external = product.href.startsWith("http");
            const inner = (
              <>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Icon className="h-5 w-5 text-purple-300" aria-hidden="true" />
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${
                      product.current
                        ? "bg-purple-500/20 text-purple-200 border border-purple-400/40"
                        : "bg-white/5 text-white/50 border border-white/10"
                    }`}
                  >
                    {product.current ? "You are here" : "Suite product"}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{product.name}</h3>
                <p className="text-sm font-medium text-purple-200/90">{product.role}</p>
                <p className="mt-3 text-sm leading-6 text-white/60">{product.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white/80">
                  {product.current ? "Explore the platform" : `Visit ${product.name}`}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </>
            );

            const className =
              "group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-purple-500/50 hover:bg-white/[0.06]";

            return external ? (
              <a
                key={product.name}
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {inner}
              </a>
            ) : (
              <Link key={product.name} href={product.href} className={className}>
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
