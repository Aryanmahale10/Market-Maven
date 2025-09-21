import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getFinanceExplanation, generateQuizQuestion } from "./services/openai";
import { getStockData, getTopMovers, getStockChart } from "./services/stockApi";
import { insertChatMessageSchema, insertQuizSessionSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // AI Chat endpoints
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, difficulty = 'beginner' } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: "Message is required" });
      }

      // Get AI response
      const aiResponse = await getFinanceExplanation(message, difficulty);
      
      // Store chat message
      const chatMessage = await storage.createChatMessage({
        message,
        response: aiResponse.response,
        userId: undefined // For now, not tracking users
      });

      res.json({
        response: aiResponse.response,
        explanation: aiResponse.explanation,
        relatedTerms: aiResponse.relatedTerms,
        id: chatMessage.id
      });
    } catch (error) {
      console.error('Chat API error:', error);
      res.status(500).json({ 
        error: "Failed to process your question. Please try again.",
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  app.get("/api/chat/history", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const history = await storage.getChatHistory(undefined, limit);
      res.json(history);
    } catch (error) {
      console.error('Chat history error:', error);
      res.status(500).json({ error: "Failed to fetch chat history" });
    }
  });

  // Stock data endpoints
  app.get("/api/stocks/:symbol", async (req, res) => {
    try {
      const { symbol } = req.params;
      
      if (!symbol || symbol.length === 0) {
        return res.status(400).json({ error: "Stock symbol is required" });
      }

      const stockData = await getStockData(symbol);
      res.json(stockData);
    } catch (error) {
      console.error('Stock data error:', error);
      res.status(500).json({ 
        error: "Failed to fetch stock data. Please check the symbol and try again.",
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  app.get("/api/stocks/:symbol/chart", async (req, res) => {
    try {
      const { symbol } = req.params;
      const interval = (req.query.interval as '1d' | '1wk' | '1mo') || '1d';
      
      if (!symbol) {
        return res.status(400).json({ error: "Stock symbol is required" });
      }

      const chartData = await getStockChart(symbol, interval);
      res.json(chartData);
    } catch (error) {
      console.error('Stock chart error:', error);
      res.status(500).json({ 
        error: "Failed to fetch chart data",
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  app.get("/api/stocks/market/movers", async (req, res) => {
    try {
      const movers = await getTopMovers();
      res.json(movers);
    } catch (error) {
      console.error('Market movers error:', error);
      res.status(500).json({ 
        error: "Failed to fetch market movers",
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Quiz endpoints
  app.post("/api/quiz/question", async (req, res) => {
    try {
      const { category = 'general' } = req.body;
      const question = await generateQuizQuestion(category);
      res.json(question);
    } catch (error) {
      console.error('Quiz question error:', error);
      res.status(500).json({ 
        error: "Failed to generate quiz question",
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  app.post("/api/quiz/submit", async (req, res) => {
    try {
      const validatedData = insertQuizSessionSchema.parse(req.body);
      const session = await storage.createQuizSession({
        ...validatedData,
        userId: undefined
      });
      res.json(session);
    } catch (error) {
      console.error('Quiz submit error:', error);
      res.status(500).json({ 
        error: "Failed to submit quiz results",
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  app.get("/api/quiz/stats", async (req, res) => {
    try {
      const stats = await storage.getQuizStats();
      res.json(stats);
    } catch (error) {
      console.error('Quiz stats error:', error);
      res.status(500).json({ 
        error: "Failed to fetch quiz statistics",
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "healthy", 
      timestamp: new Date().toISOString(),
      version: "1.0.0"
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
