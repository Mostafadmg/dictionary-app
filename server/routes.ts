import type { Express } from "express";
import { createServer, type Server } from "http";

const DICTIONARY_API_BASE = "https://api.dictionaryapi.dev/api/v2/entries/en";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/dictionary/:word", async (req, res) => {
    const { word } = req.params;

    if (!word || word.trim().length === 0) {
      return res.status(400).json({
        title: "Invalid Request",
        message: "Please provide a word to search.",
        resolution: "Enter a valid word in the search field.",
      });
    }

    const sanitizedWord = encodeURIComponent(word.trim().toLowerCase());

    try {
      const response = await fetch(`${DICTIONARY_API_BASE}/${sanitizedWord}`);
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 404) {
          return res.status(404).json({
            title: "No Definitions Found",
            message: "Sorry pal, we couldn't find definitions for the word you were looking for.",
            resolution: "You can try the search again at later time or head to the web instead.",
          });
        }
        
        return res.status(response.status).json({
          title: data.title || "Error",
          message: data.message || "An error occurred while fetching the definition.",
          resolution: data.resolution || "Please try again later.",
        });
      }

      res.json(data);
    } catch (error) {
      console.error("Dictionary API fetch error:", error);
      res.status(500).json({
        title: "Server Error",
        message: "We encountered an error while fetching the definition.",
        resolution: "Please check your connection and try again.",
      });
    }
  });

  return httpServer;
}
