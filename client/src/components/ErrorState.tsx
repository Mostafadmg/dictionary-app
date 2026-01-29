import { Frown } from "lucide-react";
import type { DictionaryError } from "@shared/schema";

interface ErrorStateProps {
  error: DictionaryError;
}

export function ErrorState({ error }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 sm:py-24 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-5xl sm:text-6xl mb-6 sm:mb-8">
        <Frown className="w-16 h-16 sm:w-20 sm:h-20 text-muted-foreground mx-auto" />
      </div>
      <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6" data-testid="text-error-title">
        {error.title}
      </h2>
      <p className="text-muted-foreground text-sm sm:text-lg max-w-md leading-relaxed" data-testid="text-error-message">
        {error.message} {error.resolution}
      </p>
    </div>
  );
}
