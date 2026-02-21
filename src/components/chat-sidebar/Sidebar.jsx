import "./Sidebar.css";
import Divider from "../divider/Divider";
import { useState } from "react";
import { UserSignOut } from "../../utils/firebase";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { auth } from "../../utils/firebase";

const Sidebar = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [chats, setChats] = useState([
    // Temporary dummy data
    { id: 1, title: "Chat about AI" },
    { id: 2, title: "Project discussion" },
    { id: 3, title: "Random thoughts" },
  ]);

  const navigate = useNavigate();

  const handleSignOut = async () => {
    setLoading(true);
    setError("");
    try {
      await UserSignOut(auth);
      toast.success("Signed Out");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      const errorMessage = error?.message || "Failed to sign out";
      setError(errorMessage);
      toast.error(errorMessage);
      console.error(error.code, error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="offcanvas offcanvas-start position-relative"
      data-bs-scroll="true"
      data-bs-backdrop="false"
      tabIndex="-1"
      id="chatSidebar"
      aria-labelledby="chatSidebarLabel"
    >
      {/* Sidebar Header */}
      <div className="offcanvas-header">
        <a href="/">
          <img src="/Atlas-Logo.png" alt="App Logo" />
        </a>
        <a type="button" data-bs-dismiss="offcanvas" aria-label="Close">
          <i className="bi bi-chevron-left text-light "></i>
        </a>
      </div>

      <div className="offcanvas-body">
        {/* Chat-Actions */}
        <div className="container-fluid p-0" id="chat-actions">
          <ul>
            <li>
              <Link to="/new-chat">
                <i className="bi bi-pencil-square fs-5"></i> New Chat
              </Link>
            </li>
            <li>
              <a href="#">
                <i className="bi bi-search fs-5"></i> Search Chats
              </a>
            </li>
          </ul>
          <Divider />
        </div>

        {/* Recent Chats */}
        <div className="container-fluid" id="chats">
          <p>Recent</p>
          <ul>
            {chats.map((chat) => (
              <li key={chat.id}>
                <Link to={`/chat/${chat.id}`}>{chat.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
