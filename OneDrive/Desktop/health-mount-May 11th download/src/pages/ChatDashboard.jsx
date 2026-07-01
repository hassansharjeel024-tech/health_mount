import { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import ConversationList from "@/components/chat/ConversationList";
import ChatThread from "@/components/chat/ChatThread";
import { MessageCircle, RefreshCw } from "lucide-react";

export default function ChatDashboard() {
  const { user, isLoadingAuth } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeConv, setActiveConv] = useState(null);
  const [filter, setFilter] = useState("all");

  const loadConversations = async () => {
    const all = await base44.entities.Conversation.list("-last_message_at");
    setConversations(all);
  };

  useEffect(() => {
    loadConversations();
    const unsub = base44.entities.Conversation.subscribe((event) => {
      setConversations((prev) => {
        if (event.type === "create") return [event.data, ...prev];
        if (event.type === "update") return prev.map((c) => c.id === event.id ? event.data : c);
        if (event.type === "delete") return prev.filter((c) => c.id !== event.id);
        return prev;
      });
      // Update active conversation if it changed
      if (event.type === "update") {
        setActiveConv((prev) => prev?.id === event.id ? event.data : prev);
      }
    });
    return unsub;
  }, []);

  const handleStatusChange = async (id, status) => {
    await base44.entities.Conversation.update(id, { status });
  };

  const handleSelect = (conv) => {
    setActiveConv(conv);
    if (conv.unread_count > 0) {
      base44.entities.Conversation.update(conv.id, { unread_count: 0 });
    }
  };

  const filtered = conversations.filter((c) => {
    if (filter === "all") return true;
    return c.status === filter;
  });

  const totalUnread = conversations.reduce((sum, c) => sum + (c.unread_count || 0), 0);

  if (isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white">
        <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-red-400" />
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Access Denied</h2>
          <p className="text-gray-500 text-sm">You need admin access to view this dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50 overflow-hidden">
      {/* Top bar */}
      <div className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <MessageCircle className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-gray-800">Live Chat Dashboard</span>
          {totalUnread > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {totalUnread} new
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {/* Filter tabs */}
          <div className="flex bg-gray-100 rounded-lg p-1 gap-1">
            {["all", "open", "pending", "resolved"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-xs px-3 py-1.5 rounded-md font-medium capitalize transition-all ${
                  filter === f ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button onClick={loadConversations} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Two-panel layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left: Conversation list */}
        <div className="w-80 shrink-0 bg-white border-r border-gray-100 overflow-hidden flex flex-col">
          <ConversationList conversations={filtered} activeId={activeConv?.id} onSelect={handleSelect} />
        </div>

        {/* Right: Chat thread */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <ChatThread
            conversation={activeConv}
            onStatusChange={handleStatusChange}
          />
        </div>
      </div>
    </div>
  );
}