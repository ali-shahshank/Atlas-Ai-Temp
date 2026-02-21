// import "../../index.css";
import "./SignIn.css";
import Navigation from "../../components/Navigation/Navigation";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Footer from "../../components/Footer/Footer";
import { auth, UserSignIn } from "../../utils/firebase";
import { Link } from "react-router-dom";
import { UserDisplayName } from "../../utils/firebase";
import Button from "@mui/material/Button";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userName, setUserName] = useState("");

  // Navigate
  const navigate = useNavigate();

  // handle User Display Name
  const handleDisplayName = async (e) => {
    e.preventDefault;
    setLoading("true");
    setError("");
    try {
      await UserDisplayName(auth.currentUser);
      toast.success(`Welcome back ${UserDisplayName}`);
    } catch (error) {
      error(error.code);
    } finally {
      setLoading(false);
    }
  };

  // Account Sign-In
  const handleSignIn = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await UserSignIn(email, password);
      console.log("user signed in");
      toast.success("Signed In");
      setTimeout(() => (navigate("/"), 1500));
      setEmail("");
      setPassword("");
    } catch (error) {
      let errorMessage;

      switch (error.code) {
        case "auth/user-not-found":
          errorMessage = "No account found with this email address";
          break;
        case "auth/wrong-password":
          errorMessage = "Incorrect password. Please try again";
          break;
        case "auth/invalid-email":
          errorMessage = "Please enter a valid email address";
          break;
        case "auth/user-disabled":
          errorMessage = "This account has been disabled";
          break;
        case "auth/too-many-requests":
          errorMessage = "Too many failed attempts. Please try again later";
          break;
        case "auth/network-request-failed":
          errorMessage = "Network error. Please check your connection";
          break;
        case "auth/invalid-credential":
          errorMessage = "Invalid email or password";
          break;
        default:
          errorMessage = error.message || "Login failed. Please try again";
      }

      setError(errorMessage);
      toast.error(errorMessage);
      console.error("Login Error:", error.code, error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load State
  if (loading) {
    <div className="container-fluid position-absolute h-100">
      <div className="loading-spinner top-50 start-50 translate-middle">
        <div className="visually-hidden">...Loading</div>
      </div>
    </div>;
  }

  return (
    <>
      <Navigation />
      <div className="container-fluid">
        <div className="row">
          <div
            className="col-sm-12 col-md-6 d-flex flex-column justify-content-center align-items-center"
            id="signin-form-container"
          >
            <form onSubmit={handleSignIn}>
              <h6 className="fs-6 fw-light">ATLAS</h6>
              <h4 className="fs-4">Account Sign-In</h4>
              <p>Please sign-in to your account.</p>
              <div className="form-floating mb-3">
                <input
                  required
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <label htmlFor="floatingInput">Email address</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  required
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                />
                <label htmlFor="floatingPassword">Password</label>
              </div>
              <div className="forgot-password-container">
                <small>
                  <Link to="/reset">Forgot Password?</Link>
                </small>
              </div>
              <div className=" signin-button-container">
                <button
                  className="btn btn-primary"
                  id="signin-button"
                  type="submit"
                >
                  SIGN-IN
                </button>
              </div>
              <div className="container p-0 d-flex justify-content-start align-items-center">
                <small>
                  Don't have an account yet?
                  <span>
                    <a
                      href="/signup"
                      className="text-decoration-none text-light mx-1"
                    >
                      Sign-Up
                    </a>
                  </span>
                </small>
              </div>
            </form>
          </div>
          <div
            className="col-sm-12 col-md-6 p-4 d-flex justify-content-center align-items-center "
            id="image-container"
          >
            <img src="/test.jpg" alt="" className="img-fluid" />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SignIn;
