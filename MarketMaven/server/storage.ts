import { type User, type InsertUser, type ChatMessage, type InsertChatMessage, type QuizSession, type InsertQuizSession } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Chat messages
  createChatMessage(message: InsertChatMessage & { userId?: string }): Promise<ChatMessage>;
  getChatHistory(userId?: string, limit?: number): Promise<ChatMessage[]>;
  
  // Quiz sessions
  createQuizSession(session: InsertQuizSession & { userId?: string }): Promise<QuizSession>;
  getQuizStats(userId?: string): Promise<{ totalSessions: number; averageScore: number; bestScore: number }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private chatMessages: Map<string, ChatMessage>;
  private quizSessions: Map<string, QuizSession>;

  constructor() {
    this.users = new Map();
    this.chatMessages = new Map();
    this.quizSessions = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async createChatMessage(data: InsertChatMessage & { userId?: string; response?: string }): Promise<ChatMessage> {
    const id = randomUUID();
    const chatMessage: ChatMessage = {
      id,
      userId: data.userId || null,
      message: data.message,
      response: data.response || null,
      timestamp: new Date(),
    };
    this.chatMessages.set(id, chatMessage);
    return chatMessage;
  }

  async getChatHistory(userId?: string, limit: number = 50): Promise<ChatMessage[]> {
    const messages = Array.from(this.chatMessages.values())
      .filter(msg => !userId || msg.userId === userId)
      .sort((a, b) => (b.timestamp?.getTime() || 0) - (a.timestamp?.getTime() || 0))
      .slice(0, limit);
    return messages;
  }

  async createQuizSession(data: InsertQuizSession & { userId?: string }): Promise<QuizSession> {
    const id = randomUUID();
    const session: QuizSession = {
      id,
      userId: data.userId || null,
      score: data.score,
      totalQuestions: data.totalQuestions,
      correctAnswers: data.correctAnswers,
      completedAt: new Date(),
    };
    this.quizSessions.set(id, session);
    return session;
  }

  async getQuizStats(userId?: string): Promise<{ totalSessions: number; averageScore: number; bestScore: number }> {
    const sessions = Array.from(this.quizSessions.values())
      .filter(session => !userId || session.userId === userId);

    if (sessions.length === 0) {
      return { totalSessions: 0, averageScore: 0, bestScore: 0 };
    }

    const totalSessions = sessions.length;
    const averageScore = sessions.reduce((sum, session) => sum + (session.score || 0), 0) / totalSessions;
    const bestScore = Math.max(...sessions.map(session => session.score || 0));

    return { totalSessions, averageScore, bestScore };
  }
}

export const storage = new MemStorage();
