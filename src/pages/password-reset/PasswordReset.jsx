import "./PasswordReset.css";
import "../../index.css";
import { useState } from "react";
import { UserPasswordReset } from "../../utils/firebase";
import { ToastContainer, toast } from "react-toastify";
import Navigation from "../../components/Navigation/Navigation";
import Footer from "../../components/Footer/Footer";

const PasswordReset = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await UserPasswordReset(email);
      toast.success("Password reset email sent!");
    } catch (error) {
      setError(error.code || "unknown-error");
      toast.error("Password reset failed: " + (error.message || error.code));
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
            className="col-sm-12 col-md-12 d-flex justify-content-center align-items-center"
            id="reset-form-container"
          >
            <form onSubmit={handlePasswordReset} className=" border-secondary">
              <h4>Account Password Reset</h4>
              <p>Please enter your account email address.</p>
              <div className="form-floating">
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter Your Email"
                  required
                  className="form-control"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                />
                <label htmlFor="Email Address" className="floating-label">
                  Email Address
                </label>
              </div>
              <div className="reset-button-container">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "RESET PASSWORD"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PasswordReset;
