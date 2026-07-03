import { useEffect, useState } from "react";
import "./Sidebar.css";

function Sidebar({
  newChat,
  loadConversation,
  currentConversation,
  refresh,
}) {
  const [conversations, setConversations] = useState([]);
  const [search, setSearch] = useState("");

  // ==========================
  // Load Conversations
  // ==========================

  useEffect(() => {
    fetchConversations();
  }, [refresh]);

  const fetchConversations = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/chat/conversations"
      );

      const data = await response.json();

      if (data.success) {
        setConversations(data.conversations);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // ==========================
  // Delete Conversation
  // ==========================

  const deleteConversation = async (id) => {
    if (!window.confirm("Delete this conversation?")) return;

    try {
      await fetch(`http://localhost:5000/api/chat/${id}`, {
        method: "DELETE",
      });

      fetchConversations();

      if (currentConversation === id) {
        newChat();
      }
    } catch (error) {
      console.error(error);
    }
  };

  // ==========================
  // Filter Search
  // ==========================

  const filteredChats = conversations.filter((chat) =>
  (chat.title || "")
    .toLowerCase()
    .includes(search.toLowerCase())
);
  return (
    <div className="sidebar">

      <button
        className="new-chat-btn"
        onClick={newChat}
      >
        ➕ New Chat
      </button>

      <input
        className="search-box"
        placeholder="Search chats..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="conversation-list">

        {filteredChats.length === 0 ? (

          <div className="empty-sidebar">
            No Conversations
          </div>

        ) : (

          filteredChats.map((chat) => (

            <div
              key={chat._id}
              className={
                currentConversation === chat._id
                  ? "conversation active"
                  : "conversation"
              }
            >

              <div
                className="conversation-title"
                onClick={() =>
                  loadConversation(chat._id)
                }
              >
                {chat.title
  ? chat.title.length > 35
    ? chat.title.substring(0, 35) + "..."
    : chat.title
  : "New Chat"}
              </div>

              <button
                className="delete-button"
                onClick={() =>
                  deleteConversation(chat._id)
                }
              >
                🗑
              </button>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default Sidebar;