import { useState, useEffect } from "react";
import "./Navigation.css";
import { useNavigate } from "react-router-dom";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../../utils/firebase";
import { ToastContainer, toast } from "react-toastify";
import Button from "@mui/material/Button";

const Navigation = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  // listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // handle sign out
  const handleSignOut = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signOut(auth);
      console.log("User Signed Out");
      navigate("/signin");
    } catch (error) {
      toast.error("Error signing out");
      console.log(error.code);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={true}
        closeOnClick={true}
        theme="dark"
      />
      <nav className="navbar navbar-expand-lg navbar-dark py-md-3">
        <div className="container-fluid p-0">
          <a className="navbar-brand" href="/">
            <img src="/Atlas-Logo.png" className="img-fluid" alt="Logo" />
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasRight"
          >
            <img
              src="/Menu-Icon-White.png"
              alt="Menu Button Icon"
              className="img-fluid"
            />
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            {/* Static links */}
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <a className="nav-link" href="/features">
                  Features
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/contact">
                  Contact
                </a>
              </li>
            </ul>

            {/* Conditional Auth Buttons */}
            {!user ? (
              <ul className="navbar-nav gap-2 mt-4 mt-md-0">
                <li>
                  <button
                    className="btn btn-secondary w-100 px-4"
                    onClick={() => navigate("/signin")}
                  >
                    SIGN IN
                  </button>
                </li>
                <li>
                  <button
                    className="btn btn-primary w-100 px-4"
                    onClick={() => navigate("/chat")}
                  >
                    START CHAT
                  </button>
                </li>
              </ul>
            ) : (
              <ul className="navbar-nav gap-2 mt-4 mt-md-0">
                <li>
                  <button
                    className="btn btn-primary w-100 px-4"
                    onClick={() => navigate("/chat")}
                  >
                    START CHAT
                  </button>
                </li>
                <li>
                  <button
                    className="btn btn-light rounded-pill w-100"
                    onClick={handleSignOut}
                    disabled={loading}
                  >
                    {loading ? "Signing out..." : "SIGN OUT"}
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>
      </nav>

      {/* Offcanvas (you can make this conditional in the same way if needed) */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex="-1"
        id="offcanvasRight"
        aria-labelledby="offcanvas"
      >
        <div className="offcanvas-header">
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="list-unstyled">
            <li>
              <a href="/features" className="nav-link text-light">
                <i className="bi bi-stars"></i> Features
              </a>
            </li>
            <li>
              <a href="/about" className="nav-link text-light">
                <i className="bi bi-people-fill"></i> About
              </a>
            </li>
            <li>
              <a href="/contact" className="nav-link text-light">
                <i className="bi bi-envelope-fill"></i> Contact
              </a>
            </li>
            <hr />
          </ul>

          <div className="buttons-container">
            {!user ? (
              <>
                <button
                  className="btn btn-secondary w-100 mb-2"
                  onClick={() => navigate("/signin")}
                >
                  SIGN-IN
                </button>
                <button
                  className="btn btn-primary w-100"
                  onClick={() => navigate("/chat")}
                >
                  CHAT NOW
                </button>
              </>
            ) : (
              <>
                <button
                  className="btn btn-primary w-100 mb-2"
                  onClick={() => navigate("/chat")}
                >
                  CHAT NOW
                </button>
                <button
                  className="btn btn-light rounded-pill w-100"
                  onClick={handleSignOut}
                  disabled={loading}
                >
                  {loading ? "Signing out..." : "SIGN OUT"}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
