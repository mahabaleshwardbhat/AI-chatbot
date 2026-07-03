import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

function ChatMessage({ message }) {
  const isUser = message.sender === "user";

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      alert("Copied!");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      className={`message ${
        isUser ? "user-message" : "ai-message"
      }`}
    >
      <div className="message-header">
        <div className="sender">
          {isUser ? "👤 You" : "🤖 AI"}
        </div>

        {!isUser && (
          <button
            className="copy-btn"
            onClick={copyMessage}
          >
            📋 Copy
          </button>
        )}
      </div>

      {isUser ? (
        <div className="message-text">
          {message.text}
        </div>
      ) : (
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            code({
              inline,
              className,
              children,
              ...props
            }) {
              const match = /language-(\w+)/.exec(
                className || ""
              );

              return !inline && match ? (
                <SyntaxHighlighter
                  style={oneDark}
                  language={match[1]}
                  PreTag="div"
                  {...props}
                >
                  {String(children).replace(/\n$/, "")}
                </SyntaxHighlighter>
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
          }}
        >
          {message.text}
        </ReactMarkdown>
      )}
    </div>
  );
}

export default ChatMessage;