import { Sidebar, Menu, MenuItem } from "react-pro-sidebar";
import { useState } from "react";
import { Link } from "react-router-dom";
import Divider from "../../components/divider/Divider";
import { useNavigate } from "react-router-dom";

// import "react-pro-sidebar/dist/css/styles.css";
import "./ReactSidebar.css";

export default function ReactSidebar() {
  const [collapsed, setCollapsed] = useState(false);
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
    <div className=" d-flex">
      <Sidebar
        collapsed={collapsed}
        width="250px"
        collapsedWidth="80px"
        id="sidebar"
      >
        {/* Logo Container */}
        <div
          className="container-fluid bg-dark d-flex"
          id="sidebar-logo-container"
        >
          <Link to={"/"}>
            <img src="/Atlas-Logo.png" alt="" />
          </Link>
          <a href="" className="nav-link">
            <i className="bi bi-chevron-left"></i>
          </a>
        </div>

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

        {/* Settings */}
        <div
          className="container-fluid"
          id="chat-settings"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span id="profile-icon">JD</span>
          <ul>
            <li>John Doe</li>
            <li>jdoe@example.com</li>
          </ul>
        </div>

        {/* DropUp Menu */}
        <div className="btn-group dropup">
          <ul className="dropdown-menu" id="dropup-menu">
            <li>
              <Link to="/settings">
                <i className="bi bi-gear-fill fs-4"></i> Settings
              </Link>
            </li>
            <hr />

            <li onClick={handleSignOut}>
              <Link to="/SignIn">
                <i className="bi bi-box-arrow-in-left fs-4"></i> Sign-Out
              </Link>
            </li>
          </ul>
        </div>
      </Sidebar>

      {/* Collapse toggle */}
      <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? "➡️" : "⬅️"}
      </button>
    </div>
  );
}
