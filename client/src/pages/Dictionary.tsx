import { useState, useCallback } from "react";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { WordDefinition } from "@/components/WordDefinition";
import { EmptyState } from "@/components/EmptyState";
import { LoadingState } from "@/components/LoadingState";
import { ErrorState } from "@/components/ErrorState";
import { useFont } from "@/lib/font-context";
import type { WordData, DictionaryError } from "@shared/schema";

type AppState = "idle" | "loading" | "success" | "error";

export default function Dictionary() {
  const { fontClassName } = useFont();
  const [state, setState] = useState<AppState>("idle");
  const [wordData, setWordData] = useState<WordData | null>(null);
  const [error, setError] = useState<DictionaryError | null>(null);

  const searchWord = useCallback(async (word: string) => {
    setState("loading");
    setError(null);
    setWordData(null);

    try {
      const response = await fetch(`/api/dictionary/${encodeURIComponent(word)}`);
      const data = await response.json();

      if (!response.ok) {
        setError({
          title: data.title || "No Definitions Found",
          message: data.message || `Sorry pal, we couldn't find definitions for the word you were looking for.`,
          resolution: data.resolution || "You can try the search again at later time or head to the web instead.",
        });
        setState("error");
        return;
      }

      if (Array.isArray(data) && data.length > 0) {
        setWordData(data[0]);
        setState("success");
      } else {
        setError({
          title: "No Definitions Found",
          message: "Sorry pal, we couldn't find definitions for the word you were looking for.",
          resolution: "You can try the search again at later time or head to the web instead.",
        });
        setState("error");
      }
    } catch (err) {
      console.error("Dictionary API error:", err);
      setError({
        title: "Something Went Wrong",
        message: "We encountered an error while fetching the definition.",
        resolution: "Please check your connection and try again.",
      });
      setState("error");
    }
  }, []);

  const handleWordClick = useCallback((word: string) => {
    searchWord(word);
  }, [searchWord]);

  return (
    <div className={`min-h-screen bg-background text-foreground transition-colors duration-300 ${fontClassName}`}>
      <div className="max-w-3xl mx-auto px-6 sm:px-8 md:px-10 pb-16 sm:pb-20">
        <Header />
        
        <main>
          <section className="mb-8 sm:mb-12">
            <SearchBar onSearch={searchWord} isLoading={state === "loading"} />
          </section>

          <section>
            {state === "idle" && <EmptyState />}
            {state === "loading" && <LoadingState />}
            {state === "success" && wordData && (
              <WordDefinition data={wordData} onWordClick={handleWordClick} />
            )}
            {state === "error" && error && <ErrorState error={error} />}
          </section>
        </main>
      </div>
    </div>
  );
}
