import { Suspense } from "react";
import WatchContent from "./WatchContent";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function WatchPage() {
  return (
    <Suspense fallback={<LoadingSpinner size="lg" />}>
      <WatchContent />
    </Suspense>
  );
}

