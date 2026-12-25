import styles from "./BrandSpinner.module.css";

export function BrandSpinner({ size = "page" }: { size?: "page" | "inline" | "nav" }) {
  return (
    <span className={`${styles.spinner} ${styles[size]}`} aria-hidden="true">
      <span className={styles.globe}>
        <i className={`${styles.arc} ${styles.first}`} />
        <i className={`${styles.arc} ${styles.second}`} />
        <i className={`${styles.arc} ${styles.third}`} />
      </span>
    </span>
  );
}
