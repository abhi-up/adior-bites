import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";

const MotionDiv = motion.div;
const MotionButton = motion.button;

const QUICK_REPLIES = [
  "What is ADIOR Bites?",
  "How do I order?",
  "Contact details",
  "FSSAI license",
];

const WELCOME_MESSAGE =
  "Hi! I'm the ADIOR Bites assistant. Ask me about our makhana, health benefits, orders, or how to reach us.";

function getBotReply(input) {
  const text = input.toLowerCase().trim();

  if (!text) {
    return "Please type a message or tap one of the quick questions below.";
  }

  if (/\b(hi|hello|hey|namaste|good morning|good evening)\b/.test(text)) {
    return "Hello! Welcome to ADIOR Bites. How can I help you today?";
  }

  if (/\b(fssai|license|licence|certified|certification)\b/.test(text)) {
    return "ADIOR Bites is FSSAI licensed. License number: 22726750000246.";
  }

  if (/\b(contact|phone|call|email|reach|whatsapp)\b/.test(text)) {
    return "Reach us at bitesadior@gmail.com or call +91 83828 96480, +91 89536 99594, or +91 73185 56833. You can also scroll to the Contact section at the bottom of this page.";
  }

  if (/\b(address|location|lucknow|where|office)\b/.test(text)) {
    return "We're at Plot No: 68, Near Sajjadiya Colony, Sahab Enclave, Alam Nagar, Lucknow, Uttar Pradesh 226017.";
  }

  if (/\b(order|buy|shop|purchase|price|pricing)\b/.test(text)) {
    return "To order Premium Raw Makhana, use the Order Now button in the Makhana section or contact us directly. We'll help you with availability and delivery.";
  }

  if (/\b(makhana|product|fox nut|snack|pack)\b/.test(text)) {
    return "Our signature product is Premium Raw Makhana — 100% natural, unroasted, and preservative-free fox nuts. Perfect for roasting at home or adding to your recipes.";
  }

  if (/\b(benefit|healthy|nutrition|protein|diet|weight|heart|gluten)\b/.test(text)) {
    return "Makhana is heart-friendly, low in fat, rich in protein and fiber, and naturally gluten-free — great for guilt-free snacking. See the Benefits section on this page for more.";
  }

  if (/\b(about|adior|story|meaning|brand)\b/.test(text)) {
    return 'ADIOR means "Add In Your Bites." We add nutrition, purity, and crunch to everyday snacking with premium makhana sourced from Bihar.';
  }

  if (/\b(thank|thanks|bye|goodbye)\b/.test(text)) {
    return "You're welcome! Happy snacking with ADIOR Bites.";
  }

  return "I'm not sure about that yet. Try asking about our products, orders, contact info, or FSSAI license — or use the quick questions below.";
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { id: 1, from: "bot", text: WELCOME_MESSAGE },
  ]);
  const messagesEndRef = useRef(null);
  const messageIdRef = useRef(2);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const id = messageIdRef.current;
    messageIdRef.current += 2;

    const userMessage = { id, from: "user", text: trimmed };
    const botMessage = {
      id: id + 1,
      from: "bot",
      text: getBotReply(trimmed),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen && (
          <MotionDiv
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="ADIOR Bites chat assistant"
            className="w-[min(100vw-3rem,22rem)] h-[min(70vh,28rem)] bg-white rounded-2xl shadow-2xl border border-stone-100 flex flex-col overflow-hidden"
          >
            <div className="bg-earthy-brown text-cream px-4 py-3 flex items-center justify-between">
              <div>
                <p className="font-display font-bold">ADIOR Assistant</p>
                <p className="text-xs opacity-80">Usually replies instantly</p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Close chat"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-cream/40">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                      message.from === "user"
                        ? "bg-saffron text-earthy-brown rounded-br-md"
                        : "bg-white text-gray-700 border border-stone-100 rounded-bl-md shadow-sm"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="px-3 pt-2 pb-1 flex gap-2 overflow-x-auto">
              {QUICK_REPLIES.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => sendMessage(reply)}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-earthy-brown/20 text-earthy-brown hover:bg-soft-green transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-stone-100 bg-white flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about makhana, orders..."
                className="flex-1 text-sm px-3 py-2 rounded-full border border-stone-200 focus:outline-none focus:ring-2 focus:ring-saffron/50"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="p-2 rounded-full bg-saffron text-earthy-brown disabled:opacity-40 hover:bg-yellow-200 transition-colors"
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </form>
          </MotionDiv>
        )}
      </AnimatePresence>

      <MotionButton
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-earthy-brown text-cream shadow-xl flex items-center justify-center hover:bg-[#4a332c] transition-colors"
        aria-label={isOpen ? "Close chat assistant" : "Open chat assistant"}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </MotionButton>
    </div>
  );
};

export default Chatbot;
