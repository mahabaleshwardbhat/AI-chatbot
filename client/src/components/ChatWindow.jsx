import { useEffect, useRef } from "react";
import "./ChatWindow.css";

function ChatWindow({ messages }) {
  const bottomRef = useRef(null);

  // ==========================
  // Auto Scroll
  // ==========================

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="chat-window">

      {messages.length === 0 ? (

        <div className="empty-chat">
          <h1>🤖 AI Chatbot</h1>

          <p>
            Start a conversation with Gemini AI.
          </p>
        </div>

      ) : (

        messages.map((msg, index) => (

          <div
            key={index}
            className={
              msg.sender === "user"
                ? "message user-message"
                : "message ai-message"
            }
          >

            <div className="message-header">

              {msg.sender === "user"
                ? "👤 You"
                : "🤖 AI"}

            </div>

            <div className="message-body">

              {msg.message}

            </div>

          </div>

        ))

      )}

      <div ref={bottomRef}></div>

    </div>
  );
}

export default ChatWindow;