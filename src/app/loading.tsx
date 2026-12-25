import { BrandSpinner } from "@/components/ui/BrandSpinner";

export default function Loading() {
  return (
    <div className="route-loading" role="status" aria-live="polite">
      <BrandSpinner />
      <span>Loading Build IT</span>
    </div>
  );
}
