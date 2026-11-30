"use client";

import styles from "./products.module.css";

const PRODUCT_PRINCIPLES = [
  {
    index: "01",
    label: "ORIGIN",
    value: "Built from recurring bottlenecks inside real operational work",
  },
  {
    index: "02",
    label: "DISCIPLINE",
    value: "Designed for speed, clear hierarchy, and low cognitive overhead",
  },
  {
    index: "03",
    label: "CRAFT",
    value: "Six focused domains—kept cohesive, documented, and maintainable",
  },
] as const;

export function ProductsPhilosophy() {
  return (
    <section
      id="product-philosophy"
      className="relative border-b border-[#DCE4EF] bg-gradient-to-b from-[#FAF8F5] via-[#F7F9FC] to-[#F4F7FC] py-20 sm:py-24 lg:py-28"
      aria-labelledby="products-philosophy-heading"
    >
      <div className="mx-auto max-w-[1340px] px-5 sm:px-8 lg:px-12">
        <div
          data-products-reveal
          className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16"
        >
          <div className="lg:border-r lg:border-[#D9D4CC] lg:pr-14">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1265D8]">
              HOW WE BUILD SOFTWARE
            </p>
            <h2
              id="products-philosophy-heading"
              className={`${styles.editorialSerif} mt-3 text-[2.25rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#081B36] sm:text-[2.95rem] lg:text-[3.3rem]`}
            >
              Useful by design.
              <span className="mt-1 block italic text-[#0A5FD7]">
                Considered in every detail.
              </span>
            </h2>
          </div>

          <div className="space-y-4">
            <p className="text-[1rem] leading-[1.76] text-[#4C5D73] sm:text-[1.06rem]">
              Each product in our catalogue starts with practical work—not a
              trend checklist. Before writing a line of interface code, we ask
              where teams lose time between spreadsheets, scattered chats, and
              overbuilt dashboards.
            </p>
            <p className="text-[0.96rem] leading-[1.74] text-[#66758A]">
              By keeping each release focused on one clear job—whether planning
              sprints, managing member access, orchestrating daily tools, or
              sharing client handoffs—our software stays quiet, dependable, and
              easy for teams to adopt.
            </p>
          </div>
        </div>

        <div
          data-products-reveal
          className="mt-12 grid grid-cols-1 gap-6 border-t border-[#DCE4EF] pt-9 sm:grid-cols-3 sm:gap-8"
        >
          {PRODUCT_PRINCIPLES.map((item) => (
            <div key={item.index} className="border-l border-[#C9D6EA] pl-4">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1265D8]">
                {item.index} · {item.label}
              </p>
              <p className="mt-1.5 text-sm font-medium leading-[1.6] text-[#081B36]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
