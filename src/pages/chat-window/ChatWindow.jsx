import { useState, useRef, useEffect } from "react";
import "./ChatWindow.css";

export default function ChatWindow() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello!",
      timestamp: new Date(),
    },
  ]);

  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle send
  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // New Message
    const newMessage = { role: "user", content: input, timestamp: new Date() };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");

    // Simulated reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "This is a plain text AI response.",
          timestamp: new Date(),
        },
      ]);
    }, 1200);
  };

  // Enter = send, Shift+Enter = newline
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  return (
    <div className="container-fluid">
      <div className="row" id="chat-box">
        <div className="col-sm-12 col-md-12 bg-dark" id="chat-window">
          {messages.map((msg, index) =>
            msg.role === "user" ? (
              <>
                <div
                  className="container-fluid"
                  id="user-message-bubble"
                  key={index}
                >
                  <div className="container-fluid" id="user-message">
                    {msg.content}
                  </div>
                  <div className="container-fluid" id="user-time-stamp">
                    <small>
                      {msg.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </small>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div
                  className="container-fluid"
                  id="system-message-bubble"
                  key={index}
                >
                  {/* <div className="container-fluid" id="system-avatar">
                    <img src="/Atlas-Logo-Mark-Purple.png" alt="AI" />
                  </div> */}
                  <div className="container-fluid " id="system-message">
                    {msg.content}
                  </div>
                  <div className="container-fluid" id="system-time-stamp">
                    <small>
                      {msg.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                        hour12: true,
                      })}
                    </small>
                  </div>
                </div>
              </>
            )
          )}
        </div>

        <div ref={messagesEndRef} id="messageEndRef"></div>

        <div className="col-sm-12 col-md-12" id="chat-input-container">
          <form onSubmit={handleSend} className="chat-input-form">
            <textarea
              className="form-control"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              rows={1}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
