import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Mic, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Namaste! 🙏 I'm Jansarthi AI Assistant. How can I help you today?",
    },
  ]);

  const [quickReplies, setQuickReplies] = useState([
    "Apply Birth Certificate",
    "Apply Marriage Certificate",
    "Check Application Status",
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const generateBotResponse = (text) => {
    const lower = text.toLowerCase();

    if (lower.includes("birth")) {
      return "You want to apply for a Birth Certificate 👶. I can guide you through the application process step-by-step.";
    }

    if (lower.includes("marriage")) {
      return "I can help you apply for Marriage Registration 💍. Shall I start the process for you?";
    }

    if (lower.includes("status")) {
      return "Please provide your Application ID so I can check the status for you.";
    }

    if (lower.includes("hello") || lower.includes("hi")) {
      return "Hello! 😊 How can I assist you with government services today?";
    }

    return "Thank you for your query. Could you please provide more details so I can assist you better?";
  };

  const send = (customText = null) => {
    const messageText = customText || input;

    if (!messageText.trim()) return;

    setMessages((m) => [...m, { from: "user", text: messageText }]);
    setInput("");
    setQuickReplies([]);
    setTyping(true);

    setTimeout(() => {
      const response = generateBotResponse(messageText);
      setMessages((m) => [...m, { from: "bot", text: response }]);
      setTyping(false);
    }, 1200);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg hover:scale-105 ${
          open ? "hidden" : ""
        }`}
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      >
        <MessageCircle className="h-6 w-6" />
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex h-[480px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-primary px-4 py-3 text-primary-foreground">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5" />
                <div>
                  <p className="text-sm font-semibold">AI Assistant</p>
                  <p className="text-[10px] opacity-70">
                    Multilingual Support
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="rounded-md p-1.5 hover:bg-primary-foreground/10">
                  <Globe className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-md p-1.5 hover:bg-primary-foreground/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.from === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.from === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-secondary text-foreground rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-secondary text-foreground rounded-xl rounded-bl-sm px-3.5 py-2.5 text-sm animate-pulse">
                    Typing...
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {quickReplies.length > 0 && (
              <div className="px-3 pb-2 flex flex-wrap gap-2">
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => send(reply)}
                    className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full hover:bg-primary/20 transition"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="border-t border-border p-3">
              <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Type your question..."
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <button className="text-muted-foreground hover:text-foreground">
                  <Mic className="h-4 w-4" />
                </button>
                <button
                  onClick={() => send()}
                  className="text-accent hover:text-accent/80"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;