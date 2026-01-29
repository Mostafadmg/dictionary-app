import { Search } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { searchQuerySchema, type SearchQuery } from "@shared/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

interface SearchBarProps {
  onSearch: (word: string) => void;
  isLoading: boolean;
}

export function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const form = useForm<SearchQuery>({
    resolver: zodResolver(searchQuerySchema),
    defaultValues: {
      word: "",
    },
  });

  const onSubmit = (data: SearchQuery) => {
    onSearch(data.word.trim());
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full">
        <FormField
          control={form.control}
          name="word"
          render={({ field }) => (
            <FormItem>
              <div className="relative flex items-center">
                <FormControl>
                  <Input
                    {...field}
                    type="text"
                    placeholder="Search for any word…"
                    className={`w-full font-bold bg-muted border-0 rounded-xl focus-visible:ring-2 focus-visible:ring-primary ${
                      form.formState.errors.word ? "ring-2 ring-destructive focus-visible:ring-destructive" : ""
                    }`}
                    disabled={isLoading}
                    data-testid="input-search"
                    aria-label="Search for a word"
                    aria-busy={isLoading}
                  />
                </FormControl>
                <Button
                  type="submit"
                  size="icon"
                  variant="ghost"
                  className="absolute right-1"
                  disabled={isLoading}
                  data-testid="button-search"
                  aria-label="Search"
                >
                  <Search className="w-4 h-4 text-primary" />
                </Button>
              </div>
              <FormMessage 
                className="text-destructive text-sm mt-2" 
                data-testid="text-error"
              />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}
