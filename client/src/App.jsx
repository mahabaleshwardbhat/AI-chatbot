import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import MessageInput from "./components/MessageInput";

function App() {
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [refreshSidebar, setRefreshSidebar] = useState(false);

  // =============================
  // Load Conversation Messages
  // =============================

  const loadConversation = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/api/chat/${id}`
      );

      const data = await res.json();

      if (data.success) {
        setMessages(data.messages);
        setConversationId(id);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // =============================
  // New Chat
  // =============================

  const newChat = () => {
    setConversationId(null);
    setMessages([]);
  };

  // =============================
  // Send Message
  // =============================

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // Show user's message immediately
    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        message: text,
      },
    ]);

    try {
      const response = await fetch(
        "http://localhost:5000/api/chat",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            message: text,
            conversationId,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        if (!conversationId) {
          setConversationId(data.conversationId);
          setRefreshSidebar((prev) => !prev);
        }

        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            message: data.reply,
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: "ai",
            message: data.message,
          },
        ]);
      }
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          message: "❌ Unable to connect to server.",
        },
      ]);
    }
  };

  useEffect(() => {
    if (conversationId) {
      loadConversation(conversationId);
    }
  }, []);

  return (
    <div className="app">

      <Sidebar
        refresh={refreshSidebar}
        loadConversation={loadConversation}
        newChat={newChat}
        currentConversation={conversationId}
      />

      <div className="main">

        <Navbar />

        <ChatWindow messages={messages} />

        <MessageInput sendMessage={sendMessage} />

      </div>

    </div>
  );
}

export default App;