import { useState, useRef, useEffect } from "react";
import { X, Send, Loader2, ThumbsUp, ThumbsDown, ChevronUp, ChevronDown, Home, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate, useLocation } from "react-router-dom";
import tntAssistIcon from "@/assets/tnt-assist-icon.jpeg";

interface Message {
  role: "user" | "assistant";
  content: string;
  id?: string;
  rated?: number;
}

const QUICK_QUESTIONS = [
  "Who is Robert?",
  "Best prop firms?",
  "Trading stats overview",
  "Discount codes",
  "Platform reviews",
];

const ROUTE_BREADCRUMBS: Record<string, { label: string; path: string }[]> = {
  "/": [{ label: "Home", path: "/" }],
  "/detailed-stats": [
    { label: "Home", path: "/" },
    { label: "Detailed Stats", path: "/detailed-stats" },
  ],
  "/prop-experience": [
    { label: "Home", path: "/" },
    { label: "Prop Experience", path: "/prop-experience" },
  ],
  "/more-achievements": [
    { label: "Home", path: "/" },
    { label: "Achievements", path: "/more-achievements" },
  ],
  "/discounts": [
    { label: "Home", path: "/" },
    { label: "Discounts", path: "/discounts" },
  ],
  "/bad-prop-rules": [
    { label: "Home", path: "/" },
    { label: "Bad Prop Rules", path: "/bad-prop-rules" },
  ],
  "/trading-platforms": [
    { label: "Home", path: "/" },
    { label: "Trading Platforms", path: "/trading-platforms" },
  ],
};

// Parse markdown bold and links into React elements
const parseMessageContent = (content: string, navigate: (path: string) => void) => {
  const elements: React.ReactNode[] = [];
  let lastIndex = 0;
  
  const combinedRegex = /(\*\*([^*]+)\*\*)|(\[([^\]]+)\]\(([^)]+)\))/g;
  let match;
  
  while ((match = combinedRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      elements.push(content.slice(lastIndex, match.index));
    }
    
    if (match[1]) {
      elements.push(
        <strong key={match.index} className="font-semibold text-foreground">
          {match[2]}
        </strong>
      );
    } else if (match[3]) {
      const linkText = match[4];
      const linkUrl = match[5];
      const isInternal = linkUrl.startsWith('/') || linkUrl.startsWith('#');
      
      if (isInternal) {
        elements.push(
          <button
            key={match.index}
            onClick={() => {
              if (linkUrl.startsWith('/#')) {
                navigate('/');
                setTimeout(() => {
                  const element = document.querySelector(linkUrl.replace('/', ''));
                  element?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              } else {
                navigate(linkUrl);
              }
            }}
            className="inline-flex items-center gap-1 text-primary hover:text-primary/80 underline underline-offset-2 font-medium transition-colors"
          >
            {linkText}
          </button>
        );
      } else {
        elements.push(
          <a
            key={match.index}
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary hover:text-primary/80 underline underline-offset-2 font-medium transition-colors"
          >
            {linkText}
          </a>
        );
      }
    }
    
    lastIndex = match.index + match[0].length;
  }
  
  if (lastIndex < content.length) {
    elements.push(content.slice(lastIndex));
  }
  
  return elements.length > 0 ? elements : content;
};

export const ChatWidget = () => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hey! I'm **Johnny Storm**, your guide to truenorthtradr. I know everything about this website, from Robert's trading stats to prop firm reviews. What can I help you with?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random()}`);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const breadcrumbs = ROUTE_BREADCRUMBS[location.pathname] || [{ label: "Home", path: "/" }];

  useEffect(() => {
    const handler = () => setIsOpen(true);
    window.addEventListener('tnt-assist-open', handler);
    return () => window.removeEventListener('tnt-assist-open', handler);
  }, []);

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
        const errorData = await response.json().catch(() => ({}));
        if (response.status === 429) {
          const resetIn = errorData.resetIn || 60;
          toast({
            title: "Rate limit reached",
            description: `Too many messages. Please wait ${resetIn}s before trying again.`,
            variant: "destructive",
          });
          throw new Error("rate_limited");
        }
        if (response.status === 402) {
          toast({
            title: "Service temporarily unavailable",
            description: "AI credits exhausted. Please try again later.",
            variant: "destructive",
          });
          throw new Error("payment_required");
        }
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
          content: "I encountered an error. Please try again or [contact Robert](/#contact) for assistance.",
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

  const handleQuickQuestion = (question: string) => {
    if (isLoading) return;
    streamChat(question);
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
        description: "Your rating helps improve Johnny Storm.",
      });
    } catch (error) {
      console.error("Error rating message:", error);
    }
  };

  // Only show quick questions when there's just the initial greeting
  const showQuickQuestions = messages.length === 1 && messages[0].role === "assistant";

  return (
    <>
      {/* TNT ASSIST Floating Button — hidden on mobile (moved to nav header) */}
      {!isOpen && (
        <div
          className={cn(
            "fixed z-[9999]",
            "hidden md:block",
            "md:right-6 md:bottom-8",
            "lg:right-10 lg:bottom-10",
            "origin-bottom-right"
          )}
        >
        <button
          onClick={() => setIsOpen(true)}
          className={cn(
            "group cursor-pointer",
            "flex items-center gap-2",
            "glass-morphism-strong rounded-full",
            "border border-primary/30 hover:border-primary/60",
            "shadow-[0_8px_32px_rgba(4,0,205,0.25),inset_0_1px_0_rgba(255,255,255,0.1)]",
            "hover:shadow-[0_12px_40px_rgba(4,0,205,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]",
            "transition-all duration-500 ease-out",
            "hover:scale-105",
            "overflow-hidden",
            "px-5 py-3.5"
          )}
          aria-label="Open TNT Assist chat"
        >
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 animate-shimmer opacity-50" />
          
          {/* Lightning icon with glow */}
          <div className="relative">
            <div className="absolute inset-0 bg-primary/40 blur-md rounded-full" />
            <Zap className="relative text-primary fill-primary/20 transition-transform duration-300 group-hover:scale-110 h-6 w-6" />
          </div>
          
          {/* TNT ASSIST text */}
          <span className="relative font-bold tracking-wide text-foreground bg-gradient-to-r from-primary via-primary to-primary/70 bg-clip-text text-base">
            TNT ASSIST
          </span>
          
          {/* Pulse indicator */}
          <div className="relative flex items-center justify-center">
            <span className="absolute h-2 w-2 rounded-full bg-green-400 animate-ping opacity-75" />
            <span className="h-2 w-2 rounded-full bg-green-500" />
          </div>
        </button>
        </div>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className={cn(
          "fixed z-[9999] transition-all duration-500 ease-out",
          // Mobile: full width, positioned below nav
          "top-16 left-1/2 -translate-x-1/2 w-[calc(100vw-16px)] max-h-[calc(100vh-5rem)]",
          // Desktop: centered on screen
          "md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[680px] md:max-h-[640px]",
          "lg:w-[760px] lg:max-h-[680px]"
        )}>
          {/* Glass morphism container */}
          <div className={cn(
            "relative overflow-hidden rounded-2xl",
            "bg-background/60 backdrop-blur-2xl backdrop-saturate-150",
            "border border-border/40",
            "shadow-[0_20px_60px_rgba(0,0,0,0.15),0_8px_24px_rgba(0,0,0,0.08)]",
            "dark:shadow-[0_20px_60px_rgba(0,0,0,0.4),0_8px_24px_rgba(0,0,0,0.2)]",
            "flex flex-col max-h-[inherit]",
            "animate-scale-in"
          )}>
            {/* Animated border shimmer */}
            <div className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden">
              <div className="absolute inset-[-1px] rounded-2xl bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-shimmer" />
            </div>
            
            {/* Header Bar */}
            <div className={cn(
              "flex items-center justify-between gap-3 border-b border-border/50",
              "bg-gradient-to-r from-primary/10 via-transparent to-primary/10",
              isMobile ? "px-3 py-2" : "px-4 py-2.5"
            )}>
              <div className="flex items-center gap-3">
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
                    Johnny Storm
                  </span>
                  <span className="text-xs text-muted-foreground">TNT ASSIST</span>
                </div>
              </div>
              
              <div className="flex items-center gap-1.5">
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
                
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    setIsOpen(false);
                    setIsExpanded(true);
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

            {/* Breadcrumbs */}
            <div className={cn(
              "flex items-center gap-1 border-b border-border/30 bg-muted/30",
              isMobile ? "px-3 py-1.5" : "px-4 py-2"
            )}>
              {breadcrumbs.map((crumb, index) => (
                <div key={crumb.path} className="flex items-center gap-1">
                  {index > 0 && (
                    <ChevronRight className="h-3 w-3 text-muted-foreground/50" />
                  )}
                  {index === 0 ? (
                    <button
                      onClick={() => navigate(crumb.path)}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Home className="h-3 w-3" />
                      <span className="sr-only md:not-sr-only">{crumb.label}</span>
                    </button>
                  ) : index === breadcrumbs.length - 1 ? (
                    <span className="text-xs font-medium text-foreground/80">
                      {crumb.label}
                    </span>
                  ) : (
                    <button
                      onClick={() => navigate(crumb.path)}
                      className="text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                      {crumb.label}
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Expanded Messages Area */}
            <div className={cn(
              "overflow-hidden transition-all duration-500 ease-out flex-1",
              isExpanded 
                ? isMobile ? "max-h-[calc(100vh-18rem)]" : "max-h-[420px]"
                : "max-h-0"
            )}>
              <ScrollArea 
                className={cn(
                  "bg-gradient-to-b from-transparent to-muted/5",
                  isMobile ? "h-[calc(100vh-18rem)] p-3" : "h-[420px] p-4"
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
                              <Zap className="h-3 w-3 text-primary" />
                            </div>
                            <span className="text-xs font-medium text-muted-foreground">Johnny Storm</span>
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
                          {message.role === "assistant" 
                            ? parseMessageContent(message.content, navigate)
                            : message.content
                          }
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

                  {/* Quick Questions */}
                  {showQuickQuestions && (
                    <div className="flex flex-wrap gap-2 pt-2 animate-fade-in">
                      {QUICK_QUESTIONS.map((question) => (
                        <button
                          key={question}
                          onClick={() => handleQuickQuestion(question)}
                          disabled={isLoading}
                          className={cn(
                            "text-xs px-3 py-1.5 rounded-full",
                            "border border-primary/30 bg-primary/5",
                            "text-primary hover:bg-primary/10 hover:border-primary/50",
                            "transition-all duration-200",
                            "disabled:opacity-50 disabled:cursor-not-allowed"
                          )}
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  )}

                  {isLoading && (
                    <div className="flex justify-start animate-fade-in">
                      <div className="flex items-center gap-2">
                        <div className="h-5 w-5 rounded-md bg-primary/10 flex items-center justify-center">
                          <Zap className="h-3 w-3 text-primary" />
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
              "flex items-center gap-2.5 border-t border-border/30",
              "bg-muted/20",
              isMobile ? "p-2.5" : "p-3.5"
            )}>
              <div className="flex-1 relative">
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={isMobile ? "Ask Johnny..." : "Ask Johnny anything about this site..."}
                  disabled={isLoading}
                  className={cn(
                    "w-full border border-border/40 bg-background/80",
                    "focus:ring-2 focus:ring-primary/30 focus-visible:ring-primary/30 focus:border-primary/40",
                    "placeholder:text-muted-foreground/50",
                    "rounded-xl transition-all",
                    isMobile ? "text-sm h-10 pr-11" : "text-sm h-11 pr-12"
                  )}
                />
                <Button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  size="icon"
                  className={cn(
                    "absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg",
                    "bg-primary hover:bg-primary/90",
                    "shadow-sm hover:shadow-md transition-all duration-200",
                    "disabled:opacity-30",
                    isMobile ? "h-7 w-7" : "h-8 w-8"
                  )}
                >
                  {isLoading ? (
                    <Loader2 className={cn("animate-spin", isMobile ? "h-3.5 w-3.5" : "h-4 w-4")} />
                  ) : (
                    <Send className={isMobile ? "h-3.5 w-3.5" : "h-4 w-4"} />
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
