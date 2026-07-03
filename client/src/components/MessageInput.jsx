import { useState } from "react";
import "./MessageInput.css";

function MessageInput({ sendMessage }) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // ==========================
  // Send Message
  // ==========================

  const handleSend = async () => {
    if (!message.trim() || loading) return;

    const text = message;

    setMessage("");
    setLoading(true);

    try {
      await sendMessage(text);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  // ==========================
  // Press Enter
  // ==========================

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="message-input">

      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        disabled={loading}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button
        onClick={handleSend}
        disabled={loading}
      >
        {loading ? "Thinking..." : "Send"}
      </button>

    </div>
  );
}

export default MessageInput;