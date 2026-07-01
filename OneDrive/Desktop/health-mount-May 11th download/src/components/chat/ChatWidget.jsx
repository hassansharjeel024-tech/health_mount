import { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("intro"); // intro | chat
  const [form, setForm] = useState({ name: "", email: "" });
  const [conversationId, setConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [agentTyping, setAgentTyping] = useState(false);
  const [unread, setUnread] = useState(0);
  const bottomRef = useRef(null);

  // Subscribe to messages once we have a conversation
  useEffect(() => {
    if (!conversationId) return;
    const unsub = base44.entities.Message.subscribe((event) => {
      if (event.data?.conversation_id !== conversationId) return;
      if (event.type === "create") {
        setMessages((prev) => {
          if (prev.find((m) => m.id === event.id)) return prev;
          return [...prev, event.data];
        });
        if (event.data.sender_type === "agent") {
          if (!open) setUnread((u) => u + 1);
          setAgentTyping(false);
        }
      }
    });
    return unsub;
  }, [conversationId, open]);

  // Clear unread when opened
  useEffect(() => {
    if (open) setUnread(0);
  }, [open]);

  // Scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, agentTyping]);

  const startChat = async (e) => {
    e.preventDefault();
    setSending(true);
    const conv = await base44.entities.Conversation.create({
      visitor_name: form.name,
      visitor_email: form.email,
      page_url: window.location.href,
      status: "open",
      unread_count: 0,
    });
    setConversationId(conv.id);
    setStep("chat");
    setSending(false);
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    setSending(true);
    const msg = await base44.entities.Message.create({
      conversation_id: conversationId,
      sender_type: "visitor",
      content: text,
      read: false,
    });
    setMessages((prev) => [...prev, msg]);
    await base44.entities.Conversation.update(conversationId, {
      last_message: text,
      last_message_at: new Date().toISOString(),
      unread_count: (messages.filter(m => m.sender_type === "visitor" && !m.read).length) + 1,
    });
    setSending(false);
  };

  return (
    <>
      {/* Floating bubble */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">
        {open && (
          <div className="w-[360px] h-[520px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden animate-fade-up">
            {/* Header */}
            <div className="bg-blue-600 px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Live Support</p>
                  <p className="text-blue-200 text-xs">We typically reply in minutes</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {step === "intro" ? (
              <form onSubmit={startChat} className="flex flex-col gap-4 p-5 flex-1 justify-center">
                <p className="text-gray-700 font-medium text-center text-sm">Start a conversation</p>
                <input
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  required
                  type="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl text-sm flex items-center justify-center gap-2"
                >
                  {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : "Start Chat"}
                </button>
              </form>
            ) : (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                  {messages.length === 0 && (
                    <p className="text-center text-gray-400 text-xs mt-8">
                      Send a message to get started
                    </p>
                  )}
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender_type === "visitor" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                        msg.sender_type === "visitor"
                          ? "bg-blue-600 text-white rounded-br-sm"
                          : "bg-white text-gray-800 shadow-sm rounded-bl-sm"
                      }`}>
                        {msg.content}
                      </div>
                    </div>
                  ))}
                  {agentTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white shadow-sm px-4 py-2.5 rounded-2xl rounded-bl-sm flex gap-1">
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  )}
                  <div ref={bottomRef} />
                </div>
                {/* Input */}
                <form onSubmit={sendMessage} className="p-3 border-t border-gray-100 flex gap-2 shrink-0 bg-white">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    disabled={sending || !input.trim()}
                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white p-2 rounded-xl"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        )}

        <button
          onClick={() => setOpen((o) => !o)}
          className="w-14 h-14 bg-blue-600 hover:bg-blue-700 rounded-full shadow-lg flex items-center justify-center relative transition-transform hover:scale-105"
        >
          {open ? <X className="w-6 h-6 text-white" /> : <MessageCircle className="w-6 h-6 text-white" />}
          {!open && unread > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
              {unread}
            </span>
          )}
        </button>
      </div>
    </>
  );
}