import { CATEGORY_ORDER } from "@/lib/data/services";
import { ServiceMediaPreload } from "./ServiceMediaPreload";
import styles from "./ServiceMenu.module.css";
import { ServicePanel } from "./ServicePanel";
import { ServiceTabs } from "./ServiceTabs";

export function ServiceMenu() {
  return (
    <section
      className={styles.menu}
      id="service-menu"
      data-tone="light"
      data-blur
      aria-label="Service menu"
    >
      <ServiceTabs />
      {CATEGORY_ORDER.map((category) => (
        <ServicePanel key={category} category={category} />
      ))}
      <ServiceMediaPreload />
    </section>
  );
}
