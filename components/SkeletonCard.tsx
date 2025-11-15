"use client";

export default function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="relative aspect-[2/3] w-full bg-gradient-to-br from-muted to-muted/50 rounded-lg overflow-hidden">
        <div className="absolute inset-0 animate-shimmer" />
      </div>
      <div className="p-4 space-y-2">
        <div className="h-4 bg-muted rounded w-3/4 animate-shimmer" />
        <div className="h-3 bg-muted rounded w-1/2 animate-shimmer" />
      </div>
    </div>
  );
}

