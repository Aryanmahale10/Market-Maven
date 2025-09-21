import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Send, MessageCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface ChatMessage {
  id: string;
  type: 'user' | 'ai';
  message: string;
  response?: string;
  relatedTerms?: string[];
  timestamp: Date;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      type: 'ai',
      message: "Hi! I'm your finance AI assistant. Ask me to explain any financial concept like you're 15 years old, or dive deep into investment strategies!",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const chatMutation = useMutation({
    mutationFn: async (data: { message: string; difficulty: string }) => {
      const response = await apiRequest('POST', '/api/chat', data);
      return response.json();
    },
    onSuccess: (data, variables) => {
      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        type: 'user',
        message: variables.message,
        timestamp: new Date()
      };

      const aiMessage: ChatMessage = {
        id: data.id || `ai-${Date.now()}`,
        type: 'ai',
        message: data.response,
        relatedTerms: data.relatedTerms || [],
        timestamp: new Date()
      };

      setMessages(prev => [...prev, userMessage, aiMessage]);
      setInputMessage("");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
      console.error('Chat error:', error);
    }
  });

  const { data: chatHistory } = useQuery({
    queryKey: ['/api/chat/history'],
    enabled: false // Only load on demand
  });

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    const message = inputMessage.trim();
    if (!message) return;

    chatMutation.mutate({ message, difficulty });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickQuestions = [
    "What is compound interest?",
    "Difference between stocks and bonds?",
    "How to start investing?",
    "Explain SIP like I'm 15 years old"
  ];

  return (
    <section id="ai-assistant" className="py-16 bg-muted" data-testid="ai-assistant-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4" data-testid="ai-assistant-title">
            AI-Powered Finance Assistant
          </h2>
          <p className="text-muted-foreground text-lg" data-testid="ai-assistant-subtitle">
            Get personalized explanations for any finance concept
          </p>
        </div>

        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                Chat with AI Assistant
              </CardTitle>
              <div className="flex gap-2">
                {(['beginner', 'intermediate', 'advanced'] as const).map((level) => (
                  <Button
                    key={level}
                    variant={difficulty === level ? "default" : "outline"}
                    size="sm"
                    onClick={() => setDifficulty(level)}
                    data-testid={`difficulty-${level}`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </Button>
                ))}
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Chat Messages */}
            <ScrollArea className="h-96 w-full rounded-md border p-4" ref={scrollAreaRef} data-testid="chat-messages">
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    data-testid={`message-${msg.type}-${msg.id}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        msg.type === 'user'
                          ? 'chat-bubble-user'
                          : 'chat-bubble-ai'
                      }`}
                    >
                      <p className="text-sm" data-testid={`message-text-${msg.id}`}>
                        {msg.type === 'user' ? msg.message : msg.message}
                      </p>
                      {msg.relatedTerms && msg.relatedTerms.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {msg.relatedTerms.map((term, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {term}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {chatMutation.isPending && (
                  <div className="flex justify-start">
                    <div className="chat-bubble-ai max-w-xs lg:max-w-md px-4 py-2 rounded-lg">
                      <div className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <p className="text-sm">AI is thinking...</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Chat Input */}
            <div className="space-y-4">
              <div className="flex gap-4">
                <Input
                  type="text"
                  placeholder="Ask me anything about finance..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  disabled={chatMutation.isPending}
                  className="flex-1"
                  data-testid="chat-input"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={chatMutation.isPending || !inputMessage.trim()}
                  data-testid="send-message"
                >
                  {chatMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>

              {/* Quick Questions */}
              <div className="flex flex-wrap gap-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => setInputMessage(question)}
                    disabled={chatMutation.isPending}
                    className="text-xs"
                    data-testid={`quick-question-${index}`}
                  >
                    {question}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
