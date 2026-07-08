import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

interface LoadingScreenProps {
  label?: string;
  fullScreen?: boolean;
  className?: string;
}

export function LoadingScreen({ label, fullScreen = false, className }: LoadingScreenProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        fullScreen ? "min-h-screen" : "min-h-[200px]",
        className
      )}
    >
      <Spinner size="lg" />
      {label && (
        <p className="text-sm text-muted-foreground animate-pulse">{label}</p>
      )}
    </div>
  );
}
