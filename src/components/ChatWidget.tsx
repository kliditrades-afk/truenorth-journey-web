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
  "/resources-and-tools": [
    { label: "Home", path: "/" },
    { label: "Resources and Tools", path: "/resources-and-tools" },
  ],

};

// Sections that live on each route. Used to detect what the user is looking at.
const ROUTE_SECTIONS: Record<string, { id: string; label: string }[]> = {
  "/": [
    { id: "hero", label: "Hero / Overview" },
    { id: "about", label: "About Robert" },
    { id: "achievements", label: "Achievements" },
    { id: "skills", label: "Skills & Tools" },
    { id: "discounts", label: "Discounts" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact & Socials" },
  ],
  "/detailed-stats": [
    { id: "detailed-statistics", label: "Detailed Statistics" },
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
      content: "system_ready > **Johnny Storm** online. Ask me anything about Robert's trading stats, prop firm reviews, discount codes, or platforms."
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random()}`);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const currentSectionRef = useRef<{ id: string; label: string } | null>(null);
  const visitedSectionsRef = useRef<string[]>([]);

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

  // Page-aware memory: watch which section is most visible and remember visit order.
  useEffect(() => {
    const sections = ROUTE_SECTIONS[location.pathname] || [];
    if (sections.length === 0) {
      currentSectionRef.current = null;
      return;
    }

    const trackVisit = (id: string, label: string) => {
      const key = `${location.pathname}#${id}`;
      const list = visitedSectionsRef.current;
      if (list[list.length - 1] !== key) {
        list.push(key);
        if (list.length > 12) list.shift();
      }
      currentSectionRef.current = { id, label };
    };

    const elements = sections
      .map((s) => ({ ...s, el: document.getElementById(s.id) }))
      .filter((s): s is { id: string; label: string; el: HTMLElement } => !!s.el);

    if (elements.length === 0) return;

    let mostVisibleId = elements[0].id;
    let mostVisibleRatio = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id;
          if (entry.intersectionRatio > mostVisibleRatio) {
            mostVisibleRatio = entry.intersectionRatio;
            mostVisibleId = id;
          }
        }
        // Recompute the winner among currently intersecting sections.
        let best = { id: mostVisibleId, ratio: 0 };
        for (const { el, id } of elements) {
          const rect = el.getBoundingClientRect();
          const vh = window.innerHeight || 1;
          const visible = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
          const ratio = visible / vh;
          if (ratio > best.ratio) best = { id, ratio };
        }
        const winner = elements.find((s) => s.id === best.id);
        if (winner && best.ratio > 0.15) trackVisit(winner.id, winner.label);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    elements.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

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
            conversationId,
            currentPath: location.pathname,
            currentPageLabel: breadcrumbs[breadcrumbs.length - 1]?.label || "Home",
            currentSectionId: currentSectionRef.current?.id || null,
            currentSectionLabel: currentSectionRef.current?.label || null,
            visitedSections: visitedSectionsRef.current.slice(-8),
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
      {/* TNT_ASSIST Trigger — sharp-edged terminal window. Hidden on mobile (lives in nav header). */}
      {!isOpen && (
        <div className="fixed z-[9999] hidden md:flex flex-col items-end gap-1.5 md:right-6 md:bottom-8 lg:right-10 lg:bottom-10">
          <span
            className="text-[8px] tracking-wider text-muted-foreground/60 hidden lg:inline"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            uptime: 99.9% // secure_link: established
          </span>
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open TNT Assist terminal"
            className="group flex items-center gap-2.5 px-4 py-2.5 bg-background border border-[#E627C0] dark:border-[#15D3DF] static-glow"
            style={{ borderRadius: 0 }}
          >
            <img
              src={tntAssistIcon}
              alt=""
              className="h-6 w-6 object-cover [mix-blend-mode:multiply] dark:[mix-blend-mode:normal]"
            />
            <span
              className="font-bold uppercase tracking-[0.15em] text-[#E627C0] dark:text-[#15D3DF] dark:text-[#15D3DF] text-xs"
              style={{ fontFamily: "'JetBrains Mono', 'Roboto Mono', monospace" }}
            >
              [ tnt_assist ]
            </span>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            </span>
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
          {/* Sharp-edged terminal window */}
          <div
            className={cn(
              "relative overflow-hidden",
              "bg-background",
              "border border-[#E627C0] dark:border-[#15D3DF] static-glow",
              "flex flex-col max-h-[inherit]"
            )}
            style={{ borderRadius: 0 }}
          >
            
            {/* Header Bar */}
            <div className={cn(
              "flex items-center justify-between gap-3 border-b border-border/50",
              "bg-gradient-to-r from-primary/10 via-transparent to-primary/10",
              isMobile ? "px-3 py-2" : "px-4 py-2.5"
            )}>
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "relative flex items-center justify-center border border-[#E627C0]/40 dark:border-[#15D3DF]/40",
                    isMobile ? "h-8 w-8" : "h-9 w-9"
                  )}
                  style={{ borderRadius: 0 }}
                >
                  <img src={tntAssistIcon} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  <span className={cn("font-bold tracking-wide text-foreground", isMobile ? "text-sm" : "text-base")}>
                    johnny_storm
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.15em] text-[#E627C0] dark:text-[#15D3DF] dark:text-[#15D3DF]">
                    tnt_system &gt; ready
                  </span>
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
                        <div
                          className={cn(
                            "px-3 py-2 text-xs leading-relaxed border",
                            message.role === "user"
                              ? "bg-[#E627C0]/5 dark:bg-[#15D3DF]/5 border-[#E627C0]/40 dark:border-[#15D3DF]/40 text-foreground"
                              : "bg-card border-border/60 text-foreground"
                          )}
                          style={{ borderRadius: 0, fontFamily: "'JetBrains Mono', 'Roboto Mono', monospace" }}
                        >
                          <span className="text-[10px] uppercase tracking-wider text-[#E627C0] dark:text-[#15D3DF] dark:text-[#15D3DF] mr-2">
                            {message.role === "user" ? "user_cmd:" : "tnt_system:"}
                          </span>
                          {message.role === "assistant"
                            ? parseMessageContent(message.content, navigate)
                            : message.content}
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
                    <div className="flex justify-start">
                      <div
                        className="px-3 py-2 text-xs border border-[#E627C0]/40 dark:border-[#15D3DF]/40 bg-card text-[#E627C0] dark:text-[#15D3DF] dark:text-[#15D3DF]"
                        style={{ borderRadius: 0, fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        <span className="text-[10px] uppercase tracking-wider mr-2">processing...</span>
                        <span className="inline-block w-2 h-3 bg-[#E627C0] dark:bg-[#15D3DF] dark:bg-[#15D3DF] align-middle" />
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </div>

            {/* Input Bar — terminal prompt */}
            <div className={cn(
              "flex items-center gap-2 border-t border-[#E627C0]/30 dark:border-[#15D3DF]/30 bg-card",
              isMobile ? "p-2" : "p-2.5"
            )}>
              <span
                className="text-[#E627C0] dark:text-[#15D3DF] dark:text-[#15D3DF] font-bold text-xs leading-none shrink-0 flex items-center"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                &gt;
              </span>
              <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={isMobile ? "query_received:" : "query_received: ask the system..."}
                  disabled={isLoading}
                  className={cn(
                    "flex-1 min-w-0 border border-border bg-background",
                    "focus:ring-1 focus:ring-[#E627C0]/40 dark:focus:ring-[#15D3DF]/40 focus-visible:ring-[#E627C0]/40 dark:focus-visible:ring-[#15D3DF]/40 focus:border-[#E627C0]/60 dark:focus:border-[#15D3DF]/60",
                    "placeholder:text-muted-foreground/60 font-mono",
                    isMobile ? "text-xs h-9" : "text-sm h-10"
                  )}
                  style={{ borderRadius: 0 }}
                />
              <Button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  size="icon"
                  className={cn(
                    "shrink-0 bg-[#E627C0] dark:bg-[#15D3DF] hover:bg-[#E627C0]/90 dark:bg-[#15D3DF]/90 text-white",
                    "disabled:opacity-30",
                    isMobile ? "h-9 w-9" : "h-10 w-10"
                  )}
                  style={{ borderRadius: 0 }}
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
      )}
    </>
  );
};
