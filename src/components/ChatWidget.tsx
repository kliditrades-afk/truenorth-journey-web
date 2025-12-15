import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Loader2, ThumbsUp, ThumbsDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";

interface Message {
  role: "user" | "assistant";
  content: string;
  id?: string;
  rated?: number;
}

export const ChatWidget = () => {
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm Robert's AI trading advisor. I can help you understand his trading statistics, recommend prop firms, or answer questions about prop trading. What would you like to know?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random()}`);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMobile) {
      inputRef.current?.focus();
    }
  }, [isOpen, isMobile]);

  const streamChat = async (userMessage: string) => {
    const newMessages = [...messages, { role: "user" as const, content: userMessage }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(
        `https://onfotpisnbedjftazrmi.supabase.co/functions/v1/prop-trading-chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9uZm90cGlzbmJlZGpmdGF6cm1pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5OTEyODYsImV4cCI6MjA2ODU2NzI4Nn0.-YlB6CTQ5jD9cxr5L7qC6K0BowFbBT2UnK0d8NQ0E7g`,
          },
          body: JSON.stringify({ 
            messages: newMessages,
            sessionId,
            conversationId 
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to get response");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let assistantMessage = "";
      let assistantMessageId = "";
      
      setMessages([...newMessages, { role: "assistant", content: "" }]);

      if (reader) {
        let buffer = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (let line of lines) {
            if (line.trim() === "" || line.startsWith(":")) continue;
            if (!line.startsWith("data: ")) continue;

            const data = line.slice(6).trim();
            if (data === "[DONE]") continue;

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content;
              if (content) {
                assistantMessage += content;
                setMessages([...newMessages, { role: "assistant", content: assistantMessage }]);
              }
              // Check for message metadata
              if (parsed.messageId) {
                assistantMessageId = parsed.messageId;
                if (parsed.conversationId) {
                  setConversationId(parsed.conversationId);
                }
              }
            } catch (e) {
              console.error("Failed to parse SSE data:", e);
            }
          }
        }
        
        // Update final message with ID
        if (assistantMessageId) {
          setMessages([...newMessages, { 
            role: "assistant", 
            content: assistantMessage,
            id: assistantMessageId 
          }]);
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: "Sorry, I encountered an error. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    streamChat(input);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleRating = async (messageId: string, rating: number) => {
    try {
      await supabase.from('chat_ratings').insert({
        message_id: messageId,
        rating
      });

      setMessages(messages.map(msg => 
        msg.id === messageId ? { ...msg, rated: rating } : msg
      ));

      toast({
        title: "Thanks for your feedback!",
        description: "Your rating helps improve the AI advisor.",
      });
    } catch (error) {
      console.error("Error rating message:", error);
    }
  };

  return (
    <>
      {/* Floating Button - always visible and accessible */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className={cn(
            "fixed z-[9999] rounded-full shadow-2xl group",
            "bg-gradient-to-br from-primary via-primary to-primary/80",
            "hover:from-primary/90 hover:via-primary hover:to-primary/70",
            "text-primary-foreground border-2 border-primary-foreground/20",
            "transition-all duration-300 hover:scale-110",
            isMobile 
              ? "bottom-6 right-4 h-14 w-14" 
              : "bottom-6 right-6 h-16 w-16"
          )}
          style={{
            animation: 'gentlePulse 3s ease-in-out infinite',
            position: 'fixed'
          }}
          aria-label="Open chat with AI trading expert"
        >
          <div className="relative">
            <MessageCircle className={cn("transition-transform duration-200", isMobile ? "h-6 w-6" : "h-7 w-7")} />
            <span 
              className="absolute -top-1 -right-1 h-3 w-3 bg-yellow-400 rounded-full"
              style={{ animation: 'gentlePulse 2s ease-in-out infinite' }}
            />
          </div>
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={cn(
          "fixed bg-background border border-border shadow-2xl z-[9999] flex flex-col rounded-2xl",
          isMobile 
            ? "bottom-4 left-3 right-3 h-[60vh] max-h-[500px]" 
            : "bottom-24 right-6 w-[420px] h-[600px]"
        )}>
          {/* Header */}
          <div className={cn(
            "bg-gradient-to-r from-primary via-primary to-primary/90 text-primary-foreground rounded-t-2xl border-b border-primary-foreground/10",
            isMobile ? "p-3" : "p-4"
          )}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "rounded-full bg-primary-foreground/20 flex items-center justify-center backdrop-blur-sm",
                  isMobile ? "h-8 w-8" : "h-10 w-10"
                )}>
                  <Sparkles className={isMobile ? "h-4 w-4" : "h-5 w-5"} />
                </div>
                <div>
                  <h3 className={cn("font-bold", isMobile ? "text-base" : "text-lg")}>AI Trading Expert</h3>
                  {!isMobile && <p className="text-xs opacity-90">Powered by Robert's expertise</p>}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className={cn(
                  "text-primary-foreground hover:bg-primary-foreground/20",
                  isMobile ? "h-8 w-8" : "h-9 w-9"
                )}
              >
                <X className={isMobile ? "h-4 w-4" : "h-5 w-5"} />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <ScrollArea className={cn("flex-1 bg-gradient-to-b from-background to-muted/20", isMobile ? "p-3" : "p-4")} ref={scrollRef}>
            <div className="space-y-6">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex animate-fade-in",
                    message.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div className={cn(
                    "flex flex-col gap-2",
                    isMobile ? "max-w-[85%]" : "max-w-[80%]"
                  )}>
                    {message.role === "assistant" && (
                      <div className="flex items-center gap-2 mb-1">
                        <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                          <Sparkles className="h-3 w-3 text-primary" />
                        </div>
                        <span className="text-xs font-medium text-muted-foreground">AI Expert</span>
                      </div>
                    )}
                    <div
                      className={cn(
                        "rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm",
                        message.role === "user"
                          ? "bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-tr-sm"
                          : "bg-card border border-border rounded-tl-sm"
                      )}
                    >
                      {message.content}
                    </div>
                    {message.role === "assistant" && message.id && (
                      <div className="flex gap-1 pl-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRating(message.id!, 1)}
                          disabled={message.rated !== undefined}
                          className={cn(
                            "h-7 w-7 p-0 hover:bg-green-100 dark:hover:bg-green-900/20",
                            message.rated === 1 && "text-green-600 bg-green-100 dark:bg-green-900/20"
                          )}
                          aria-label="Rate response as helpful"
                        >
                          <ThumbsUp className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRating(message.id!, -1)}
                          disabled={message.rated !== undefined}
                          className={cn(
                            "h-7 w-7 p-0 hover:bg-red-100 dark:hover:bg-red-900/20",
                            message.rated === -1 && "text-red-600 bg-red-100 dark:bg-red-900/20"
                          )}
                          aria-label="Rate response as not helpful"
                        >
                          <ThumbsDown className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start animate-fade-in">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center">
                      <Sparkles className="h-3 w-3 text-primary" />
                    </div>
                    <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3">
                      <div className="flex gap-1">
                        <div className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className={cn("border-t border-border bg-background/95 backdrop-blur-sm rounded-b-2xl", isMobile ? "p-3" : "p-4")}>
            <div className="flex gap-2">
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={isMobile ? "Ask about trading..." : "Ask about trading, prop firms, statistics..."}
                disabled={isLoading}
                className={cn(
                  "flex-1 border-2 focus:border-primary transition-colors",
                  isMobile && "text-base h-10"
                )}
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                size="icon"
                className={cn(
                  "bg-gradient-to-br from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80",
                  "transition-all duration-200 hover:scale-105",
                  isMobile ? "h-10 w-10" : "h-10 w-10"
                )}
                aria-label="Send message"
              >
                {isLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </Button>
            </div>
            {!isMobile && (
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Powered by AI • Real trading insights
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};
