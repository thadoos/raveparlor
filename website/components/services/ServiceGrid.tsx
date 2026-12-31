"use client";

import { useSiteView } from "@/components/site/site-view-context";
import type { CategoryKey } from "@/lib/data/services";
import { ServiceCard } from "./ServiceCard";
import { ServiceMedia } from "./ServiceMedia";
import styles from "./ServiceGrid.module.css";

interface ServiceGridProps {
  category: CategoryKey;
  animate: boolean;
}

export function ServiceGrid({ category, animate }: ServiceGridProps) {
  const menuCategory = useSiteView().menu[category];

  return (
    <div className={styles.grid} data-n={menuCategory.items.length}>
      <ServiceMedia
        category={category}
        image={menuCategory.media}
        tall={menuCategory.items.length >= 2}
        animate={animate}
      />
      {menuCategory.items.map((item, index) => (
        <ServiceCard
          key={item.key}
          categoryKey={category}
          index={index}
          item={item}
          animate={animate}
        />
      ))}
    </div>
  );
}
