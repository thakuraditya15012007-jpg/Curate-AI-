import { useState, useEffect } from "react";
import { SidebarHistory } from "./components/SidebarHistory";
import { ChatConsole } from "./components/ChatConsole";
import { Conversation, Message, Product } from "./types";

// Helper to generate secure session IDs
function generateSessionId() {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "aura-";
  for (let i = 0; i < 10; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export default function App() {
  // Authentication & State tracking
  const [userId, setUserId] = useState(() => {
    const saved = localStorage.getItem("aura_user_id");
    if (saved) return saved;
    const initial = `USR-${Math.floor(1000 + Math.random() * 9000)}`;
    localStorage.setItem("aura_user_id", initial);
    return initial;
  });

  const [activeSessionId, setActiveSessionId] = useState(() => {
    const saved = localStorage.getItem("aura_active_session_id");
    return saved || generateSessionId();
  });

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inventory, setInventory] = useState<Product[]>([]);
  
  // Loading & Error boundary states
  const [loadingConversations, setLoadingConversations] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("formulating strategy...");
  const [loadingInventory, setLoadingInventory] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Synchronize active session ID in localStorage
  useEffect(() => {
    localStorage.setItem("aura_active_session_id", activeSessionId);
  }, [activeSessionId]);

  // Synchronize user ID in localStorage
  useEffect(() => {
    localStorage.setItem("aura_user_id", userId);
  }, [userId]);

  // Fetch conversations on load / user change
  const fetchConversations = async (targetUserId = userId) => {
    setLoadingConversations(true);
    try {
      const res = await fetch(`/api/conversations?userId=${targetUserId}`);
      if (!res.ok) throw new Error("Failed to load historical sessions.");
      const data = await res.json();
      setConversations(data);
    } catch (err: any) {
      console.error("Fetch conversations error:", err);
      setError(err.message || "Network event interrupted session loading.");
    } finally {
      setLoadingConversations(false);
    }
  };

  // Fetch live catalog inventory
  const fetchInventory = async () => {
    setLoadingInventory(true);
    try {
      const res = await fetch("/api/inventory");
      if (!res.ok) throw new Error("Catalog synchronization offline.");
      const data = await res.json();
      setInventory(data);
    } catch (err: any) {
      console.error("Fetch inventory error:", err);
    } finally {
      setLoadingInventory(false);
    }
  };

  // Fetch messages for active session
  const fetchSessionMessages = async (sessionId: string) => {
    try {
      const res = await fetch(`/api/conversations/${sessionId}`);
      if (!res.ok) throw new Error("Failed to load session history.");
      const data = await res.json();
      setMessages(data.messages || []);
    } catch (err: any) {
      console.error("Fetch session messages error:", err);
      setError(err.message || "Failed to load messages for this conversation.");
    }
  };

  // Trigger loading initial catalog and conversation histories
  useEffect(() => {
    fetchInventory();
    fetchConversations(userId);
  }, [userId]);

  // Listen for custom inventory update events (e.g. from Scraping Bridge)
  useEffect(() => {
    const handleInventoryUpdate = () => {
      fetchInventory();
    };
    window.addEventListener("inventory-updated", handleInventoryUpdate);
    return () => {
      window.removeEventListener("inventory-updated", handleInventoryUpdate);
    };
  }, []);


  // Handle active session changes
  useEffect(() => {
    if (activeSessionId) {
      fetchSessionMessages(activeSessionId);
    }
  }, [activeSessionId]);

  // Handle selecting a conversation from history
  const handleSelectSession = (sessionId: string) => {
    setError(null);
    setActiveSessionId(sessionId);
  };

  // Handle starting a fresh conversation session
  const handleNewSession = () => {
    setError(null);
    const newId = generateSessionId();
    setMessages([]);
    setActiveSessionId(newId);
  };

  // Handle user ID change in the auth profile control
  const handleChangeUser = (newUserId: string) => {
    setError(null);
    setUserId(newUserId);
    // Let's also start a clean session when swapping accounts to avoid chat leaks
    const newId = generateSessionId();
    setMessages([]);
    setActiveSessionId(newId);
  };

  // Handle deleting a session
  const handleDeleteSession = async (sessionId: string) => {
    try {
      let res;
      try {
        res = await fetch(`/api/conversations/${sessionId}`, {
          method: "DELETE",
        });
      } catch (err) {
        console.warn("DELETE method failed, trying POST fallback", err);
        res = await fetch(`/api/conversations/${sessionId}/delete`, {
          method: "POST",
        });
      }

      if (!res.ok) {
        // Try the POST fallback if the DELETE endpoint returned an error status
        const fallbackRes = await fetch(`/api/conversations/${sessionId}/delete`, {
          method: "POST",
        });
        if (!fallbackRes.ok) {
          throw new Error("Deletion request rejected by database.");
        }
      }
      
      // Refresh list
      fetchConversations(userId);

      // If active session was deleted, start a new one
      if (activeSessionId === sessionId) {
        handleNewSession();
      }
    } catch (err: any) {
      console.error("Delete session error:", err);
      setError(err.message || "Failed to delete the selected session.");
    }
  };

  // Handle submitting a chat message
  const handleSendMessage = async (messageText: string) => {
    setError(null);
    setLoadingChat(true);

    const isBuyerIntent = !messageText.toLowerCase().includes("sell") && 
                          !messageText.toLowerCase().includes("shopify") && 
                          !messageText.toLowerCase().includes("scraper") && 
                          !messageText.toLowerCase().includes("scraping");
    
    const hasLocalMatch = inventory.some(item => 
      messageText.toLowerCase().includes(item.name.toLowerCase()) ||
      item.name.toLowerCase().split(" ").some(word => word.length > 4 && messageText.toLowerCase().includes(word))
    );

    if (isBuyerIntent && !hasLocalMatch) {
      setLoadingMessage("Fetching live market data...");
    } else {
      setLoadingMessage("Formulating strategy...");
    }

    // Optimistically update frontend UI immediately for razor-sharp response speeds
    const optimisticMessage: Message = { role: "user", content: messageText };
    const prevMessages = [...messages];
    setMessages((prev) => [...prev, optimisticMessage]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: activeSessionId,
          message: messageText,
          userId: userId,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "CURATE AI core routing error.");
      }

      const data = await res.json();
      
      // Update with server authoritative state which contains correct roles
      setMessages(data.messages || []);
      
      // Refresh inventory so any scraped products show up instantly in our UI catalog too
      fetchInventory();
      
      // Refresh historical list so preview and timestamp updates instantly in sidebar
      fetchConversations(userId);
    } catch (err: any) {
      console.error("Submit chat message error:", err);
      setError(err.message || "Failed to connect to the CURATE AI server. Please retry.");
      // Rollback optimistic message in case of failure
      setMessages(prevMessages);
    } finally {
      setLoadingChat(false);
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 font-sans" id="applet-primary-layout">
      {/* Sidebar - Collapsible Session Tracker */}
      <SidebarHistory
        conversations={conversations}
        activeSessionId={activeSessionId}
        loading={loadingConversations}
        onSelectSession={handleSelectSession}
        onNewSession={handleNewSession}
        onDeleteSession={handleDeleteSession}
        isCollapsed={sidebarCollapsed}
        setIsCollapsed={setSidebarCollapsed}
        userId={userId}
        onChangeUser={handleChangeUser}
        activeMessages={messages}
      />

      {/* Main Workspace Pane */}
      <ChatConsole
        messages={messages}
        loading={loadingChat}
        loadingMessage={loadingMessage}
        onSendMessage={handleSendMessage}
        inventory={inventory}
        onQuickStart={handleSendMessage} // Simple click to submit
        error={error}
      />
    </div>
  );
}
