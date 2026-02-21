import { useState, useEffect, useRef } from "react";
import {
  createNewSession,
  saveUserSession,
  loadUserSession,
  renameUserSession,
  deleteUserSession,
  searchAllSessions,
} from "../../utils/firebase";

const Chat = () => {
  // State Variables
  const [sessionId, setSessionId] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // New Session
  const handleCreateNewSession = async () => {
    try {
      setLoading(true);
      const newSessionId = await createNewSession("User123");
      setSessionId(newSessionId);
      setMessages([]);
    } catch (err) {
      setError("Failed to create session");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Load + listen for new messages
  useEffect(() => {
    if (!sessionId) return;

    const unsubscribe = loadUserSession(sessionId, (msgs) => {
      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [sessionId]);

  // Send Messages
  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !sessionId) return;

    const messageObj = {
      sender: "user",
      text: input.trim(),
      timestamp: new Date(),
    };

    try {
      await saveUserSession(sessionId, messageObj);
      setInput("");
    } catch (err) {
      toast.error("Failed to send message");
    }
  };

  // Load Session
  const handleLoadUserSession = async (id) => {
    try {
      setLoading(true);
      const loadedMessages = await loadUserSession(id);
      setSessionId(id);
      setMessages(loadedMessages);
    } catch (err) {
      setError("Failed to load session");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Save Session
  const handleSaveUserSession = async () => {
    try {
    } catch (error) {}
  };

  // Rename Session
  const handleRenameUserSession = async () => {
    try {
    } catch (error) {}
  };

  // Delete Session
  const handleDeleteUserSession = async () => {
    try {
    } catch (error) {}
  };

  // Search Saved Sessions
  const handleSearchAllSessions = async () => {
    try {
    } catch (error) {}
  };

  //  Realtime Chat with Groq LLM (LLM Streaming)

  //	Prompt & Response Formatting (React, Preprocessing, Postprocessing)

  // Load State

  // Error Handling

  return (
    <div className="container-fluid d-flex vh-100">
      {/* Sidebar */}
      <div className="col-3 border-end d-flex flex-column p-2 bg-light">
        <div className="d-flex mb-2">
          <input
            type="text"
            className="form-control form-control-sm"
            placeholder="Search chats..."
          />
        </div>
        <button
          className="btn btn-sm btn-primary mb-3"
          onClick={handleCreateNewSession}
        >
          + New Chat
        </button>
        <div className="flex-grow-1 overflow-auto">
          {sessions.map((s) => (
            <div
              key={s.id}
              className={`p-2 rounded mb-1 ${
                s.id === sessionId ? "bg-primary text-white" : "bg-white border"
              }`}
              style={{ cursor: "pointer" }}
              onClick={() => setSessionId(s.id)}
            >
              {s.name}
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Window */}
      <div className="col-9 d-flex flex-column">
        {/* Messages */}
        <div
          className="flex-grow-1 overflow-auto p-3"
          style={{ background: "#f9f9f9" }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`mb-3 d-flex ${
                msg.sender === "user"
                  ? "justify-content-end"
                  : "justify-content-start"
              }`}
            >
              <div
                className={`p-2 rounded shadow-sm ${
                  msg.sender === "user"
                    ? "bg-primary text-white"
                    : "bg-white border"
                }`}
                style={{ maxWidth: "75%", whiteSpace: "pre-wrap" }}
              >
                {/* Markdown/code rendering would be added here */}
                {msg.text}
                <div
                  className="small text-muted mt-1"
                  style={{ fontSize: "0.75rem" }}
                >
                  {msg.timestamp?.toDate
                    ? msg.timestamp.toDate().toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : ""}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-top p-2">
          <form onSubmit={handleSend} className="d-flex">
            <textarea
              className="form-control me-2"
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(e);
                }
              }}
            />
            <button className="btn btn-success" type="submit">
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;








// CLAUDE CODE 

import { useState, useEffect, useRef } from "react";
import {
  MessageCircle,
  Plus,
  Search,
  Settings,
  User,
  Edit3,
  Trash2,
  Send,
  LogOut,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
  X,
} from "lucide-react";

// Mock Firebase functions for demo
const createNewSession = async (userId) => {
  const id = Date.now().toString();
  const session = {
    id,
    name: "New Chat",
    messages: [],
    userId,
    createdAt: new Date(),
  };
  const stored = JSON.parse(localStorage.getItem("sessions") || "[]");
  stored.push(session);
  localStorage.setItem("sessions", JSON.stringify(stored));
  return id;
};

const saveUserSession = async (sessionId, message) => {
  const stored = JSON.parse(localStorage.getItem("sessions") || "[]");
  const sessionIndex = stored.findIndex((s) => s.id === sessionId);
  if (sessionIndex !== -1) {
    stored[sessionIndex].messages = stored[sessionIndex].messages || [];
    stored[sessionIndex].messages.push(message);
    if (stored[sessionIndex].messages.length === 1) {
      stored[sessionIndex].name = message.text.split(" ").slice(0, 6).join(" ");
    }
    localStorage.setItem("sessions", JSON.stringify(stored));
  }
};

const loadUserSession = (sessionId, callback) => {
  const stored = JSON.parse(localStorage.getItem("sessions") || "[]");
  const session = stored.find((s) => s.id === sessionId);
  if (session) {
    callback(session.messages || []);
  }
  return () => {};
};

const searchAllSessions = async (term) => {
  const stored = JSON.parse(localStorage.getItem("sessions") || "[]");
  if (!term) return stored;
  return stored.filter(
    (s) =>
      s.name.toLowerCase().includes(term.toLowerCase()) ||
      (s.messages || []).some((m) =>
        m.text.toLowerCase().includes(term.toLowerCase())
      )
  );
};

const renameUserSession = async (sessionId, newName) => {
  const stored = JSON.parse(localStorage.getItem("sessions") || "[]");
  const sessionIndex = stored.findIndex((s) => s.id === sessionId);
  if (sessionIndex !== -1) {
    stored[sessionIndex].name = newName;
    localStorage.setItem("sessions", JSON.stringify(stored));
  }
};

const deleteUserSession = async (sessionId) => {
  const stored = JSON.parse(localStorage.getItem("sessions") || "[]");
  const filtered = stored.filter((s) => s.id !== sessionId);
  localStorage.setItem("sessions", JSON.stringify(filtered));
};

// Toast notification component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === "error" ? "bg-red-500" : "bg-green-500";
  const Icon = type === "error" ? AlertCircle : CheckCircle;

  return (
    <div
      className={`fixed top-4 right-4 ${bgColor} text-white px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2 z-50`}
    >
      <Icon size={16} />
      <span>{message}</span>
      <button onClick={onClose} className="ml-2">
        <X size={16} />
      </button>
    </div>
  );
};

const Chat = () => {
  // Core state
  const [currentView, setCurrentView] = useState("chat");
  const [sessionId, setSessionId] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [editingSession, setEditingSession] = useState(null);
  const [editName, setEditName] = useState("");

  // Auth state
  const [user, setUser] = useState({
    email: "user@example.com",
    name: "Demo User",
  });
  const [authMode, setAuthMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Settings state
  const [settings, setSettings] = useState({
    model: "claude-sonnet-4",
    temperature: 0.7,
    maxTokens: 1000,
    theme: "light",
  });

  // Toast state
  const [toast, setToast] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingText]);

  // Load sessions
  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const allSessions = await searchAllSessions("");
        setSessions(allSessions);
      } catch (err) {
        showToast("Failed to load sessions", "error");
      }
    };
    if (user) fetchSessions();
  }, [user]);

  // Load session messages
  useEffect(() => {
    if (!sessionId) return;
    const unsubscribe = loadUserSession(sessionId, (msgs) => {
      setMessages(msgs);
    });
    return () => unsubscribe && unsubscribe();
  }, [sessionId]);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  // Simulate streaming response
  const simulateStreaming = async (text) => {
    setStreamingText("");
    for (let i = 0; i <= text.length; i++) {
      setStreamingText(text.slice(0, i));
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
    setStreamingText("");
    return text;
  };

  // Create new session
  const handleCreateNewSession = async () => {
    try {
      setLoading(true);
      const newSessionId = await createNewSession(user.email);
      setSessionId(newSessionId);
      setMessages([]);
      const allSessions = await searchAllSessions("");
      setSessions(allSessions);
      showToast("New chat created");
    } catch (err) {
      showToast("Failed to create session", "error");
    } finally {
      setLoading(false);
    }
  };

  // Send message
  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !sessionId) return;

    const userMessage = {
      sender: "user",
      text: input.trim(),
      timestamp: new Date(),
    };

    try {
      await saveUserSession(sessionId, userMessage);
      setInput("");

      // Simulate AI response with streaming
      setLoading(true);
      const aiResponseText = `This is a simulated AI response to: "${userMessage.text}". In a real implementation, this would connect to your LLM API and stream the response in real-time.`;

      await simulateStreaming(aiResponseText);

      const aiResponse = {
        sender: "ai",
        text: aiResponseText,
        timestamp: new Date(),
      };
      await saveUserSession(sessionId, aiResponse);

      // Update sessions list to reflect new name
      const allSessions = await searchAllSessions("");
      setSessions(allSessions);
    } catch (err) {
      showToast("Failed to send message", "error");
    } finally {
      setLoading(false);
    }
  };

  // Load session
  const handleLoadSession = async (id) => {
    try {
      setLoading(true);
      setSessionId(id);
    } catch (err) {
      showToast("Failed to load session", "error");
    } finally {
      setLoading(false);
    }
  };

  // Search sessions
  const handleSearch = async (term) => {
    try {
      const results = await searchAllSessions(term);
      setSessions(results);
    } catch (err) {
      showToast("Search failed", "error");
    }
  };

  // Rename session
  const handleRename = async (sessionId, newName) => {
    try {
      await renameUserSession(sessionId, newName);
      const allSessions = await searchAllSessions("");
      setSessions(allSessions);
      setEditingSession(null);
      showToast("Chat renamed");
    } catch (err) {
      showToast("Failed to rename chat", "error");
    }
  };

  // Delete session
  const handleDelete = async (sessionId) => {
    if (!confirm("Are you sure you want to delete this chat?")) return;
    try {
      await deleteUserSession(sessionId);
      if (sessionId === sessionId) {
        setSessionId(null);
        setMessages([]);
      }
      const allSessions = await searchAllSessions("");
      setSessions(allSessions);
      showToast("Chat deleted");
    } catch (err) {
      showToast("Failed to delete chat", "error");
    }
  };

  // Auth functions
  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate auth delay
    setTimeout(() => {
      setUser({ email, name: name || email.split("@")[0] });
      showToast(
        `Successfully ${authMode === "login" ? "logged in" : "registered"}`
      );
      setLoading(false);
      setCurrentView("chat");
    }, 1000);
  };

  const handleLogout = () => {
    setUser(null);
    setSessionId(null);
    setMessages([]);
    setSessions([]);
    setCurrentView("auth");
    showToast("Logged out");
  };

  // Auth View
  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        {toast && <Toast {...toast} onClose={() => setToast(null)} />}
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <div className="text-center mb-6">
            <MessageCircle className="mx-auto h-12 w-12 text-blue-600" />
            <h2 className="mt-4 text-2xl font-bold text-gray-900">
              {authMode === "login"
                ? "Sign In"
                : authMode === "register"
                ? "Create Account"
                : "Reset Password"}
            </h2>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            {authMode === "register" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {authMode !== "reset" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            >
              {loading
                ? "Processing..."
                : authMode === "login"
                ? "Sign In"
                : authMode === "register"
                ? "Create Account"
                : "Reset Password"}
            </button>
          </form>

          <div className="mt-4 text-center text-sm">
            {authMode === "login" ? (
              <>
                <button
                  onClick={() => setAuthMode("register")}
                  className="text-blue-600 hover:underline"
                >
                  Don't have an account? Sign up
                </button>
                <br />
                <button
                  onClick={() => setAuthMode("reset")}
                  className="text-blue-600 hover:underline mt-2"
                >
                  Forgot password?
                </button>
              </>
            ) : authMode === "register" ? (
              <button
                onClick={() => setAuthMode("login")}
                className="text-blue-600 hover:underline"
              >
                Already have an account? Sign in
              </button>
            ) : (
              <button
                onClick={() => setAuthMode("login")}
                className="text-blue-600 hover:underline"
              >
                Back to sign in
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Settings View
  if (currentView === "settings") {
    return (
      <div className="min-h-screen bg-gray-50">
        {toast && <Toast {...toast} onClose={() => setToast(null)} />}
        <div className="max-w-2xl mx-auto p-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
              <button
                onClick={() => setCurrentView("chat")}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Model Selection
                </label>
                <select
                  value={settings.model}
                  onChange={(e) =>
                    setSettings({ ...settings, model: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="claude-sonnet-4">Claude Sonnet 4</option>
                  <option value="claude-opus-4">Claude Opus 4</option>
                  <option value="gpt-4">GPT-4</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Temperature: {settings.temperature}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={settings.temperature}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      temperature: parseFloat(e.target.value),
                    })
                  }
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Tokens
                </label>
                <input
                  type="number"
                  value={settings.maxTokens}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      maxTokens: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="100"
                  max="4000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Theme
                </label>
                <select
                  value={settings.theme}
                  onChange={(e) =>
                    setSettings({ ...settings, theme: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto</option>
                </select>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Profile
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={user.email}
                      disabled
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={user.name}
                      onChange={(e) =>
                        setUser({ ...user, name: e.target.value })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex space-x-4 pt-6 border-t">
                <button
                  onClick={() => {
                    showToast("Settings saved");
                    setCurrentView("chat");
                  }}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700"
                >
                  Save Settings
                </button>
                <button
                  onClick={handleLogout}
                  className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 flex items-center justify-center space-x-2"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main Chat View
  return (
    <div className="h-screen flex bg-gray-100">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <MessageCircle className="h-6 w-6 text-blue-600" />
              <span className="font-semibold text-gray-900">LLM Chat</span>
            </div>
            <div className="flex space-x-1">
              <button
                onClick={() => setCurrentView("settings")}
                className="p-2 hover:bg-gray-100 rounded-md"
                title="Settings"
              >
                <Settings size={16} />
              </button>
              <button
                onClick={() => setCurrentView("profile")}
                className="p-2 hover:bg-gray-100 rounded-md"
                title="Profile"
              >
                <User size={16} />
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search chats..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                handleSearch(e.target.value);
              }}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            />
          </div>

          {/* New Chat Button */}
          <button
            onClick={handleCreateNewSession}
            disabled={loading}
            className="w-full mt-3 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <Plus size={16} />
            <span>New Chat</span>
          </button>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto p-2">
          {sessions.map((session) => (
            <div
              key={session.id}
              className={`group p-3 rounded-md mb-1 cursor-pointer transition-colors ${
                session.id === sessionId
                  ? "bg-blue-100 border border-blue-300"
                  : "hover:bg-gray-50"
              }`}
              onClick={() => handleLoadSession(session.id)}
            >
              <div className="flex items-center justify-between">
                {editingSession === session.id ? (
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onBlur={() => {
                      if (editName.trim()) {
                        handleRename(session.id, editName.trim());
                      } else {
                        setEditingSession(null);
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleRename(session.id, editName.trim());
                      } else if (e.key === "Escape") {
                        setEditingSession(null);
                      }
                    }}
                    className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                    autoFocus
                  />
                ) : (
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {session.name || "New Chat"}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {session.messages?.length || 0} messages
                    </p>
                  </div>
                )}

                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingSession(session.id);
                      setEditName(session.name || "");
                    }}
                    className="p-1 hover:bg-gray-200 rounded"
                    title="Rename"
                  >
                    <Edit3 size={12} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(session.id);
                    }}
                    className="p-1 hover:bg-red-100 hover:text-red-600 rounded"
                    title="Delete"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {sessions.length === 0 && (
            <div className="text-center text-gray-500 mt-8">
              <MessageCircle className="mx-auto h-8 w-8 mb-2 opacity-50" />
              <p className="text-sm">No chats yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold text-gray-900">
              {sessionId
                ? sessions.find((s) => s.id === sessionId)?.name || "New Chat"
                : "Select a chat"}
            </h1>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>{settings.model}</span>
              <span>•</span>
              <span>{user.name}</span>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {sessionId ? (
            <>
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-3xl px-4 py-3 rounded-lg ${
                      msg.sender === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-gray-200 text-gray-900"
                    }`}
                  >
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                    <div
                      className={`text-xs mt-2 ${
                        msg.sender === "user"
                          ? "text-blue-100"
                          : "text-gray-500"
                      }`}
                    >
                      {msg.timestamp?.toDate
                        ? msg.timestamp.toDate().toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : new Date(msg.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                    </div>
                  </div>
                </div>
              ))}

              {/* Streaming response */}
              {streamingText && (
                <div className="flex justify-start">
                  <div className="max-w-3xl px-4 py-3 rounded-lg bg-white border border-gray-200 text-gray-900">
                    <div className="whitespace-pre-wrap">{streamingText}</div>
                    <div className="text-xs mt-2 text-gray-500">
                      <span className="animate-pulse">●</span> Generating...
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MessageCircle className="mx-auto h-12 w-12 mb-4 opacity-50" />
                <p className="text-lg mb-2">Welcome to LLM Chat</p>
                <p className="text-sm">
                  Create a new chat or select an existing one to start
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        {sessionId && (
          <div className="bg-white border-t border-gray-200 p-4">
            <form onSubmit={handleSend} className="flex space-x-3">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend(e);
                    }
                  }}
                  placeholder="Type your message... (Shift+Enter for new line)"
                  rows={1}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  style={{
                    minHeight: "48px",
                    maxHeight: "200px",
                  }}
                  onInput={(e) => {
                    e.target.style.height = "auto";
                    e.target.style.height =
                      Math.min(e.target.scrollHeight, 200) + "px";
                  }}
                />
              </div>
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                <Send size={16} />
                <span>Send</span>
              </button>
            </form>

            <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
              <span>Model: {settings.model}</span>
              <span>Press Enter to send, Shift+Enter for new line</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;

