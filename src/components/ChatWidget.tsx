import { useState, useRef, useEffect } from "react";
import { X, Send, Loader2, ThumbsUp, ThumbsDown, Sparkles, Zap, ChevronUp, ChevronDown } from "lucide-react";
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
  const [isExpanded, setIsExpanded] = useState(false);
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
      {/* TNT ASSIST Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={cn(
            "fixed z-[9999] group cursor-pointer",
            "flex items-center gap-2",
            "glass-morphism-strong rounded-full",
            "border border-primary/30 hover:border-primary/60",
            "shadow-[0_8px_32px_rgba(4,0,205,0.25),inset_0_1px_0_rgba(255,255,255,0.1)]",
            "hover:shadow-[0_12px_40px_rgba(4,0,205,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]",
            "transition-all duration-500 ease-out",
            "hover:scale-105",
            "overflow-hidden",
            isMobile 
              ? "bottom-6 right-4 px-4 py-3" 
              : "bottom-8 right-8 px-5 py-3.5"
          )}
          aria-label="Open TNT Assist chat"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 animate-shimmer opacity-50" />
          
          {/* Lightning icon with glow */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/40 blur-md rounded-full" />
            <Zap className={cn(
              "relative text-primary fill-primary/20",
              "transition-transform duration-300 group-hover:scale-110",
              isMobile ? "h-5 w-5" : "h-6 w-6"
            )} />
          </div>
          
          {/* TNT ASSIST text */}
          <span className={cn(
            "relative font-bold tracking-wide text-foreground",
            "bg-gradient-to-r from-primary via-primary to-primary/70 bg-clip-text",
            isMobile ? "text-sm" : "text-base"
          )}>
            TNT ASSIST
          </span>
          
          {/* Pulse indicator */}
          <div className="relative flex items-center justify-center">
            <span className="absolute h-2 w-2 rounded-full bg-green-400 animate-ping opacity-75" />
            <span className="h-2 w-2 rounded-full bg-green-500" />
          </div>
        </button>
      )}

      {/* Horizontal Chat Bar */}
      {isOpen && (
        <div className={cn(
          "fixed z-[9999] transition-all duration-500 ease-out",
          isMobile 
            ? "bottom-4 left-3 right-3" 
            : "bottom-8 left-1/2 -translate-x-1/2 w-[90vw] max-w-4xl"
        )}>
          {/* Glass morphism container */}
          <div className={cn(
            "relative overflow-hidden rounded-2xl",
            "glass-morphism-strong",
            "border border-primary/20",
            "shadow-[0_20px_60px_rgba(4,0,205,0.3),0_8px_24px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.1)]"
          )}>
            {/* Animated border glow */}
            <div className="absolute inset-0 rounded-2xl opacity-50 pointer-events-none">
              <div className="absolute inset-[-1px] rounded-2xl bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-shimmer" />
            </div>
            
            {/* Header Bar */}
            <div className={cn(
              "flex items-center justify-between gap-3 border-b border-border/50",
              "bg-gradient-to-r from-primary/10 via-transparent to-primary/10",
              isMobile ? "px-3 py-2" : "px-4 py-2.5"
            )}>
              <div className="flex items-center gap-3">
                {/* Logo/Icon */}
                <div className={cn(
                  "relative flex items-center justify-center rounded-lg",
                  "bg-gradient-to-br from-primary/20 to-primary/5",
                  "border border-primary/20",
                  isMobile ? "h-8 w-8" : "h-9 w-9"
                )}>
                  <Zap className={cn("text-primary", isMobile ? "h-4 w-4" : "h-5 w-5")} />
                  <div className="absolute inset-0 bg-primary/20 blur-lg rounded-lg opacity-50" />
                </div>
                
                <div className="flex flex-col">
                  <span className={cn(
                    "font-bold tracking-wide bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text",
                    isMobile ? "text-sm" : "text-base"
                  )}>
                    TNT ASSIST
                  </span>
                  <span className="text-xs text-muted-foreground">AI Trading Expert</span>
                </div>
              </div>
              
              <div className="flex items-center gap-1.5">
                {/* Expand/Collapse button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className={cn(
                    "hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors",
                    isMobile ? "h-7 w-7" : "h-8 w-8"
                  )}
                >
                  {isExpanded ? (
                    <ChevronDown className={isMobile ? "h-4 w-4" : "h-5 w-5"} />
                  ) : (
                    <ChevronUp className={isMobile ? "h-4 w-4" : "h-5 w-5"} />
                  )}
                </Button>
                
                {/* Close button */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setIsOpen(false);
                    setIsExpanded(false);
                  }}
                  className={cn(
                    "hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors",
                    isMobile ? "h-7 w-7" : "h-8 w-8"
                  )}
                >
                  <X className={isMobile ? "h-4 w-4" : "h-5 w-5"} />
                </Button>
              </div>
            </div>

            {/* Expanded Messages Area */}
            <div className={cn(
              "overflow-hidden transition-all duration-500 ease-out",
              isExpanded 
                ? isMobile ? "max-h-[50vh]" : "max-h-[400px]"
                : "max-h-0"
            )}>
              <ScrollArea 
                className={cn(
                  "bg-gradient-to-b from-transparent to-muted/10",
                  isMobile ? "h-[50vh] p-3" : "h-[400px] p-4"
                )} 
                ref={scrollRef}
              >
                <div className="space-y-4">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={cn(
                        "flex animate-fade-in",
                        message.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      <div className={cn(
                        "flex flex-col gap-1.5",
                        "max-w-[85%]"
                      )}>
                        {message.role === "assistant" && (
                          <div className="flex items-center gap-2">
                            <div className="h-5 w-5 rounded-md bg-primary/10 flex items-center justify-center">
                              <Sparkles className="h-3 w-3 text-primary" />
                            </div>
                            <span className="text-xs font-medium text-muted-foreground">AI Expert</span>
                          </div>
                        )}
                        <div
                          className={cn(
                            "rounded-xl px-3.5 py-2.5 text-sm leading-relaxed",
                            message.role === "user"
                              ? "bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-tr-sm shadow-md"
                              : "bg-card/80 backdrop-blur-sm border border-border/50 rounded-tl-sm"
                          )}
                        >
                          {message.content}
                        </div>
                        {message.role === "assistant" && message.id && (
                          <div className="flex gap-1 pl-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRating(message.id!, 1)}
                              disabled={message.rated !== undefined}
                              className={cn(
                                "h-6 w-6 p-0 hover:bg-green-100 dark:hover:bg-green-900/20",
                                message.rated === 1 && "text-green-600 bg-green-100 dark:bg-green-900/20"
                              )}
                            >
                              <ThumbsUp className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRating(message.id!, -1)}
                              disabled={message.rated !== undefined}
                              className={cn(
                                "h-6 w-6 p-0 hover:bg-red-100 dark:hover:bg-red-900/20",
                                message.rated === -1 && "text-red-600 bg-red-100 dark:bg-red-900/20"
                              )}
                            >
                              <ThumbsDown className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start animate-fade-in">
                      <div className="flex items-center gap-2">
                        <div className="h-5 w-5 rounded-md bg-primary/10 flex items-center justify-center">
                          <Sparkles className="h-3 w-3 text-primary" />
                        </div>
                        <div className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-xl rounded-tl-sm px-3.5 py-2.5">
                          <div className="flex gap-1">
                            <div className="h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                            <div className="h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                            <div className="h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>

            {/* Input Bar */}
            <div className={cn(
              "flex items-center gap-2 border-t border-border/30",
              "bg-gradient-to-r from-muted/30 via-transparent to-muted/30",
              isMobile ? "p-3" : "p-3.5"
            )}>
              <div className="flex-1 relative">
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask about trading, prop firms, strategies..."
                  disabled={isLoading}
                  className={cn(
                    "w-full border-0 bg-background/50 backdrop-blur-sm",
                    "focus:ring-1 focus:ring-primary/50 focus-visible:ring-primary/50",
                    "placeholder:text-muted-foreground/60",
                    "rounded-xl transition-all",
                    isMobile ? "text-sm h-10 pr-10" : "text-sm h-11 pr-12"
                  )}
                />
                <Button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  size="icon"
                  className={cn(
                    "absolute right-1 top-1/2 -translate-y-1/2",
                    "bg-gradient-to-br from-primary to-primary/80",
                    "hover:from-primary/90 hover:to-primary/70",
                    "shadow-md hover:shadow-lg transition-all duration-200",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
                    isMobile ? "h-8 w-8" : "h-9 w-9"
                  )}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
