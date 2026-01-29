import { Moon, Sun, Book, ChevronDown } from "lucide-react";
import { useTheme } from "@/lib/theme-context";
import { useFont, FontFamily } from "@/lib/font-context";
import { Switch } from "@/components/ui/switch";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const fontOptions: { value: FontFamily; label: string }[] = [
  { value: "sans", label: "Sans Serif" },
  { value: "serif", label: "Serif" },
  { value: "mono", label: "Mono" },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { font, setFont } = useFont();

  const currentFontLabel = fontOptions.find((f) => f.value === font)?.label || "Sans Serif";

  return (
    <header className="flex items-center justify-between py-6 sm:py-8">
      <div className="flex items-center gap-2">
        <Book className="w-8 h-8 sm:w-9 sm:h-9 text-muted-foreground" data-testid="icon-logo" />
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              className="flex items-center gap-2 font-bold text-sm sm:text-base"
              data-testid="button-font-selector"
            >
              <span>{currentFontLabel}</span>
              <ChevronDown className="w-4 h-4 text-primary" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-36">
            {fontOptions.map((option) => (
              <DropdownMenuItem
                key={option.value}
                onClick={() => setFont(option.value)}
                className={`cursor-pointer ${font === option.value ? "text-primary font-semibold" : ""}`}
                data-testid={`option-font-${option.value}`}
              >
                <span className={
                  option.value === "sans" ? "font-sans-app" :
                  option.value === "serif" ? "font-serif-app" :
                  "font-mono-app"
                }>
                  {option.label}
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Separator orientation="vertical" className="h-8" />

        <div className="flex items-center gap-3">
          <Switch
            checked={theme === "dark"}
            onCheckedChange={toggleTheme}
            data-testid="switch-theme"
            aria-label="Toggle dark mode"
          />
          {theme === "dark" ? (
            <Moon className="w-5 h-5 text-primary" data-testid="icon-moon" />
          ) : (
            <Sun className="w-5 h-5 text-muted-foreground" data-testid="icon-sun" />
          )}
        </div>
      </div>
    </header>
  );
}
