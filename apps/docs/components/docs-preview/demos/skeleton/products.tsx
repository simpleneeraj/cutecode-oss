import { Skeleton } from "@cutecode/ui/components/skeleton";

import { skeletonProductsStyles } from "./products.style";

const productSlots = ["first", "second", "third", "fourth"];
const styles = skeletonProductsStyles();

function ProductPlaceholder() {
  return (
    <li className={styles.product()}>
      <Skeleton className={styles.image()} />
      <Skeleton className={styles.name()} />
      <Skeleton className={styles.price()} />
    </li>
  );
}

export function SkeletonProducts() {
  return (
    <section aria-busy="true" aria-label="New arrivals" className={styles.shelf()}>
      <div className={styles.header()}>
        <h3 className={styles.title()}>New arrivals</h3>
        <span className={styles.status()}>Loading products…</span>
      </div>
      <ul aria-hidden="true" className={styles.grid()}>
        {productSlots.map((slot) => (
          <ProductPlaceholder key={slot} />
        ))}
      </ul>
    </section>
  );
}
