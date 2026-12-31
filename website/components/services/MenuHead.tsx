"use client";

import { Editable } from "@/components/edit/Editable";
import { useSiteView } from "@/components/site/site-view-context";
import type { CategoryKey } from "@/lib/data/services";
import styles from "./MenuHead.module.css";

interface MenuHeadProps {
  category: CategoryKey;
}

export function MenuHead({ category }: MenuHeadProps) {
  const { name, intro } = useSiteView().menu[category];
  return (
    <div className={styles.head}>
      <h2 className={styles.title}>{name}</h2>
      <Editable target={{ kind: "intro", category }}>
        <div className={styles.intro}>
          {intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Editable>
    </div>
  );
}
