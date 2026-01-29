import { Loader2 } from "lucide-react";

export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 sm:py-24 text-center animate-in fade-in duration-200">
      <Loader2 className="w-10 h-10 sm:w-12 sm:h-12 text-primary animate-spin mb-6" />
      <p className="text-muted-foreground text-sm sm:text-lg">
        Searching the dictionary...
      </p>
    </div>
  );
}
