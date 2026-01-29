import { useRef, useState } from "react";
import { Play, Pause, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { WordData } from "@shared/schema";

interface WordDefinitionProps {
  data: WordData;
  onWordClick: (word: string) => void;
}

export function WordDefinition({ data, onWordClick }: WordDefinitionProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioUrl = data.phonetics.find((p) => p.audio && p.audio.length > 0)?.audio;
  const phoneticText = data.phonetic || data.phonetics.find((p) => p.text)?.text;

  const handlePlayAudio = () => {
    if (!audioUrl) return;

    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrl);
      audioRef.current.addEventListener("ended", () => setIsPlaying(false));
      audioRef.current.addEventListener("pause", () => setIsPlaying(false));
      audioRef.current.addEventListener("play", () => setIsPlaying(true));
    }

    if (isPlaying) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    } else {
      audioRef.current.play().catch(console.error);
    }
  };

  const handleSynonymClick = (word: string) => {
    onWordClick(word);
  };

  return (
    <article className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex items-center justify-between gap-4 mb-8 sm:mb-10">
        <div className="min-w-0 flex-1">
          <h1 
            className="text-3xl sm:text-5xl md:text-6xl font-bold mb-2 break-words"
            data-testid="text-word"
          >
            {data.word}
          </h1>
          {phoneticText && (
            <p 
              className="text-lg sm:text-2xl text-primary"
              data-testid="text-phonetic"
            >
              {phoneticText}
            </p>
          )}
        </div>

        {audioUrl && (
          <Button
            size="lg"
            variant="secondary"
            onClick={handlePlayAudio}
            className="flex-shrink-0 rounded-full"
            data-testid="button-play-audio"
            aria-label={isPlaying ? "Pause pronunciation" : "Play pronunciation"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            ) : (
              <Play className="w-5 h-5 sm:w-6 sm:h-6 text-primary ml-0.5" />
            )}
          </Button>
        )}
      </header>

      {data.meanings.map((meaning, index) => (
        <section key={`${meaning.partOfSpeech}-${index}`} className="mb-8 sm:mb-10">
          <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <h2 
              className="text-lg sm:text-2xl font-bold italic"
              data-testid={`text-part-of-speech-${index}`}
            >
              {meaning.partOfSpeech}
            </h2>
            <Separator className="flex-1" />
          </div>

          <div className="mb-6">
            <h3 className="text-base sm:text-xl text-muted-foreground mb-4 sm:mb-6">
              Meaning
            </h3>
            <ul className="space-y-3 sm:space-y-4 list-none">
              {meaning.definitions.map((def, defIndex) => (
                <li 
                  key={defIndex}
                  className="flex gap-4 sm:gap-5"
                >
                  <span className="text-primary mt-2 text-xs">●</span>
                  <div className="flex-1">
                    <p 
                      className="text-sm sm:text-lg leading-relaxed"
                      data-testid={`text-definition-${index}-${defIndex}`}
                    >
                      {def.definition}
                    </p>
                    {def.example && (
                      <p 
                        className="text-muted-foreground text-sm sm:text-lg mt-2 sm:mt-3"
                        data-testid={`text-example-${index}-${defIndex}`}
                      >
                        "{def.example}"
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {meaning.synonyms && meaning.synonyms.length > 0 && (
            <div className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 gap-y-2">
              <h3 className="text-base sm:text-xl text-muted-foreground">
                Synonyms
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {meaning.synonyms.slice(0, 8).map((synonym, synIndex) => (
                  <button
                    key={synIndex}
                    onClick={() => handleSynonymClick(synonym)}
                    className="text-primary font-bold text-sm sm:text-lg hover:underline transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded px-1"
                    data-testid={`button-synonym-${synIndex}`}
                  >
                    {synonym}
                  </button>
                ))}
              </div>
            </div>
          )}

          {meaning.antonyms && meaning.antonyms.length > 0 && (
            <div className="flex flex-wrap items-baseline gap-x-4 sm:gap-x-6 gap-y-2 mt-4">
              <h3 className="text-base sm:text-xl text-muted-foreground">
                Antonyms
              </h3>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {meaning.antonyms.slice(0, 8).map((antonym, antIndex) => (
                  <button
                    key={antIndex}
                    onClick={() => handleSynonymClick(antonym)}
                    className="text-primary font-bold text-sm sm:text-lg hover:underline transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded px-1"
                    data-testid={`button-antonym-${antIndex}`}
                  >
                    {antonym}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ))}

      {data.sourceUrls && data.sourceUrls.length > 0 && (
        <footer className="pt-6 sm:pt-8 border-t border-border">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm sm:text-base">
            <span className="text-muted-foreground underline">Source</span>
            {data.sourceUrls.map((url, urlIndex) => (
              <a
                key={urlIndex}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline hover:text-primary transition-colors flex items-center gap-1 break-all focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded"
                data-testid={`link-source-${urlIndex}`}
              >
                {url}
                <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
              </a>
            ))}
          </div>
        </footer>
      )}
    </article>
  );
}
