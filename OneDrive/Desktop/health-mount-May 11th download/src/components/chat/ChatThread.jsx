import { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { Send, Loader2, Globe, Mail, User } from "lucide-react";
import { format } from "date-fns";

const statusOptions = ["open", "pending", "resolved"];
const statusColors = {
  open: "bg-green-100 text-green-700 border-green-200",
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  resolved: "bg-gray-100 text-gray-500 border-gray-200",
};

export default function ChatThread({ conversation, onStatusChange }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!conversation) return;
    setMessages([]);
    base44.entities.Message.filter({ conversation_id: conversation.id }, "created_date").then(setMessages);
    // Mark visitor messages as read
    base44.entities.Conversation.update(conversation.id, { unread_count: 0 });
  }, [conversation?.id]);

  useEffect(() => {
    if (!conversation) return;
    const unsub = base44.entities.Message.subscribe((event) => {
      if (event.data?.conversation_id !== conversation.id) return;
      if (event.type === "create") {
        setMessages((prev) => {
          if (prev.find((m) => m.id === event.id)) return prev;
          return [...prev, event.data];
        });
      }
    });
    return unsub;
  }, [conversation?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendReply = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    setSending(true);
    const msg = await base44.entities.Message.create({
      conversation_id: conversation.id,
      sender_type: "agent",
      content: text,
      read: true,
    });
    setMessages((prev) => [...prev, msg]);
    await base44.entities.Conversation.update(conversation.id, {
      last_message: text,
      last_message_at: new Date().toISOString(),
    });
    setSending(false);
  };

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 flex-col gap-3">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
          <Send className="w-7 h-7 opacity-30" />
        </div>
        <p className="text-sm">Select a conversation to start replying</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0 bg-white">
        <div>
          <h3 className="font-semibold text-gray-800">{conversation.visitor_name}</h3>
          <div className="flex items-center gap-3 mt-1">
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Mail className="w-3 h-3" /> {conversation.visitor_email}
            </span>
            {conversation.page_url && (
              <span className="flex items-center gap-1 text-xs text-gray-500 max-w-[200px] truncate">
                <Globe className="w-3 h-3 shrink-0" /> {conversation.page_url}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {statusOptions.map((s) => (
            <button
              key={s}
              onClick={() => onStatusChange(conversation.id, s)}
              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-all ${
                conversation.status === s
                  ? statusColors[s]
                  : "border-gray-200 text-gray-400 hover:border-gray-300"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gray-50">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender_type === "agent" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[70%] ${msg.sender_type === "agent" ? "items-end" : "items-start"} flex flex-col gap-1`}>
              <div className={`flex items-center gap-2 ${msg.sender_type === "agent" ? "flex-row-reverse" : ""}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  msg.sender_type === "agent" ? "bg-blue-600 text-white" : "bg-gray-300 text-gray-600"
                }`}>
                  <User className="w-3 h-3" />
                </div>
                <span className="text-xs text-gray-400">
                  {msg.sender_type === "agent" ? "You" : conversation.visitor_name}
                </span>
              </div>
              <div className={`px-4 py-2.5 rounded-2xl text-sm ${
                msg.sender_type === "agent"
                  ? "bg-blue-600 text-white rounded-br-sm"
                  : "bg-white text-gray-800 shadow-sm rounded-bl-sm"
              }`}>
                {msg.content}
              </div>
              <span className="text-xs text-gray-400">
                {msg.created_date ? format(new Date(msg.created_date), "h:mm a") : ""}
              </span>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Reply input */}
      <form onSubmit={sendReply} className="p-4 border-t border-gray-100 flex gap-3 shrink-0 bg-white">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a reply..."
          className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium"
        >
          {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          Send
        </button>
      </form>
    </div>
  );
}