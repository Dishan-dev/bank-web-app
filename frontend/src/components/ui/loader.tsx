import { cn } from "@/src/lib/utils";

type SpinnerSize = "xs" | "sm" | "md" | "lg";

const spinnerSizes: Record<SpinnerSize, string> = {
  xs: "h-3.5 w-3.5 border-[2px]",
  sm: "h-4 w-4 border-[2px]",
  md: "h-6 w-6 border-[2.5px]",
  lg: "h-9 w-9 border-[3px]",
};

export interface SpinnerProps {
  size?: SpinnerSize;
  className?: string;
}

/** Small circular spinner that inherits the current text colour. */
export function Spinner({ size = "sm", className }: SpinnerProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "primecore-loader-ring inline-block shrink-0 rounded-full border-current border-r-transparent opacity-80",
        spinnerSizes[size],
        className,
      )}
    />
  );
}

export interface InlineLoaderProps {
  label?: string;
  className?: string;
}

/** Spinner with a short message, for lists, tables and panels that are fetching data. */
export function InlineLoader({ label = "Loading…", className }: InlineLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "primecore-fade-in flex items-center justify-center gap-2.5 py-10 text-sm text-slate-500 dark:text-slate-400",
        className,
      )}
    >
      <Spinner size="sm" className="text-(--primecore-primary)" />
      <span>{label}</span>
    </div>
  );
}

export interface PageLoaderProps {
  label?: string;
  /** Cover the whole viewport instead of only the parent area. */
  fullScreen?: boolean;
  className?: string;
}

/** Branded loader shown while a page or protected area is getting ready. */
export function PageLoader({ label = "Loading", fullScreen = false, className }: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn(
        "primecore-fade-in flex w-full flex-col items-center justify-center gap-5 px-6",
        fullScreen ? "min-h-dvh" : "min-h-[60vh]",
        className,
      )}
    >
      <div className="relative h-16 w-16">
        <span className="absolute inset-0 rounded-full border-[3px] border-(--primecore-primary)/15" />
        <span className="primecore-loader-ring absolute inset-0 rounded-full border-[3px] border-transparent border-t-(--primecore-primary) border-r-(--primecore-primary)/60" />
        <span className="primecore-loader-core absolute inset-[14px] flex items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0d3b66,#3e9fd3)] text-sm font-bold tracking-tight text-white shadow-[0_8px_20px_-10px_rgba(13,59,102,0.8)]">
          P
        </span>
      </div>

      <div className="flex flex-col items-center gap-2.5">
        <p className="text-sm font-medium text-(--primecore-foreground)/75">{label}</p>
        <div className="h-1 w-32 overflow-hidden rounded-full bg-(--primecore-primary)/12">
          <div className="primecore-loader-bar h-full w-1/2 rounded-full bg-[linear-gradient(90deg,#3e9fd3,var(--primecore-primary))]" />
        </div>
      </div>
      <span className="sr-only">Please wait</span>
    </div>
  );
}
