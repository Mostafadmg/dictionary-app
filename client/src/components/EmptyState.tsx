import { BookOpen } from "lucide-react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 sm:py-24 text-center animate-in fade-in duration-500">
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-muted flex items-center justify-center mb-6 sm:mb-8">
        <BookOpen className="w-10 h-10 sm:w-12 sm:h-12 text-muted-foreground" />
      </div>
      <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
        Start exploring
      </h2>
      <p className="text-muted-foreground text-sm sm:text-lg max-w-md leading-relaxed">
        Search for any word to see its definition, phonetic transcription, and more.
        Try words like "keyboard", "serendipity", or "ephemeral".
      </p>
    </div>
  );
}
