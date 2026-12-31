"use client";

import type { CategoryKey } from "@/lib/data/services";
import { useReducedMotion } from "@/lib/hooks/use-media";
import { MenuHead } from "./MenuHead";
import { ServiceGrid } from "./ServiceGrid";
import { useServiceCategory } from "./services-context";

interface ServicePanelProps {
  category: CategoryKey;
}

export function ServicePanel({ category }: ServicePanelProps) {
  const { category: activeCategory, animate, token } = useServiceCategory();
  const reducedMotion = useReducedMotion();
  const active = category === activeCategory;

  return (
    <div
      id={`mn-panel-${category}`}
      role="tabpanel"
      aria-labelledby={`mn-tab-${category}`}
      hidden={!active}
    >
      <MenuHead category={category} />
      <ServiceGrid
        key={active ? `active:${token}` : "idle"}
        category={category}
        animate={active && animate && !reducedMotion}
      />
    </div>
  );
}
