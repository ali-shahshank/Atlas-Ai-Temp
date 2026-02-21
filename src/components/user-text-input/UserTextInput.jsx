import "./UserTextInput.css";

const UserTextInput = () => {
  // Handle send
  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage = { role: "user", content: input, timestamp: new Date() };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
  };

  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12 col-md-12" id="input-container">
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
    </>
  );
};

export default UserTextInput;
