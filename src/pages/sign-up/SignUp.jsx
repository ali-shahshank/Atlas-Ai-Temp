import "../../index.css";
import "./SignUp.css";
import Navigation from "../../components/Navigation/Navigation";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Footer from "../../components/Footer/Footer";
import { useState } from "react";
import { UserSignUp } from "../../utils/firebase";
import { updateProfile } from "firebase/auth";
import { auth } from "../../utils/firebase";

// Sign Up
const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Navigate
  const navigate = useNavigate();

  // Sign Up
  const handleSignUp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await UserSignUp(name.trim(), email.trim(), password);
      toast.success("Account Registration Successful");
      setName("");
      setEmail("");
      setPassword("");
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      let errorMessage;

      switch (error.code) {
        case "auth/email-already-in-use":
          errorMessage = "An account with this email already exists";
          break;
        case "auth/weak-password":
          errorMessage = "Password should be at least 6 characters long";
          break;
        case "auth/invalid-email":
          errorMessage = "Please enter a valid email address";
          break;
        case "auth/network-request-failed":
          errorMessage = "Network error. Please check your connection";
          break;
        case "auth/operation-not-allowed":
          errorMessage = "Email/password accounts are not enabled";
          break;
        case "auth/too-many-requests":
          errorMessage = "Too many attempts. Please try again later";
          break;
        default:
          errorMessage =
            error.message || "Registration failed. Please try again";
      }
      toast.error(errorMessage);
      console.error("Registration Error:", error.code, error.message);
      console.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Handle Load State
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center h-100">
        <div
          className="spinner-border text-primary position-absolute top-50 start-50"
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  {
    error && (
      <div className="text-danger position-absolute top-0 start-50">
        {error}
      </div>
    );
  }

  return (
    <>
      <Navigation />
      <div className="container-fluid" id="signup-page">
        <div className="row">
          {/* Sign Up Form */}
          <div className="col-sm-12 col-md-6 " id="signup-form-container">
            <div className="container" id="signup-form">
              <form onSubmit={handleSignUp}>
                <h6 className="fs-6">ATLAS</h6>
                <h4>Account Registration</h4>
                <p>Please register for a new account.</p>
                <div className="form-floating mb-3">
                  <input
                    required
                    type="text"
                    className="form-control"
                    id="name"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <label htmlFor="name">Name</label>
                </div>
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
                  <label htmlFor="email">Email address</label>
                </div>
                <div className="form-floating mb-3">
                  <input
                    required
                    type="password"
                    className="form-control"
                    id="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <label htmlFor="password">Password</label>
                </div>
                <div className="container p-0 signup-button-container">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    id="signup-button"
                  >
                    Sign Up
                  </button>
                </div>
                <div className="container-fluid text-center text-md-start p-2">
                  <small>
                    Already have an account? <a href="/signin">Sign In</a>
                  </small>
                </div>
              </form>
            </div>
          </div>

          {/* Image */}
          <div className="col-sm-12 col-md-6  " id="img-container">
            <img src="/test.jpg" className="img-fluid" alt="" />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SignUp;
