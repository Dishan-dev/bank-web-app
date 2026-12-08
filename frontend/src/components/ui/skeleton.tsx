import { cn } from "@/src/lib/utils";

export interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return <div aria-hidden="true" className={cn("primecore-skeleton rounded-md", className)} />;
}
