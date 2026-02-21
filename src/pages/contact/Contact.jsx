import "../../index.css";
import "./Contact.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "../../components/Navigation/Navigation";
import { ToastContainer, toast } from "react-toastify";
import Footer from "../../components/Footer/Footer";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Navigation
  const navigate = useNavigate();

  // Load State
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div
          className="spinner-border text-primary position-absolute top-50 start-50 translate-middle"
          role="status"
        >
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Error Handling
  if (error) {
    return toast.error(error.message);
  }

  // Notification Test
  const notify = () => toast.success("Message Sent!");

  return (
    <>
      <Navigation />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />

      <div className="container-fluid">
        <div className="row">
          <div
            className="col-sm-12 col-md-6 d-flex flex-column justify-content-center align-items-center "
            id="contact-form-container"
          >
            <form action="">
              <h6 className="fs-5 fw-light">ATLAS</h6>
              <h4 className="fs-4">Get In Touch!</h4>
              <p>Have questions ? We are here to help!</p>
              <div className="form-floating mb-3">
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="name@example.com"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <label for="floatingInput">Name</label>
              </div>
              <div className="form-floating mb-3">
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <label for="floatingInput">Email address</label>
              </div>
              <div className="form-floating">
                <textarea
                  className="form-control rounded-2 bg-light"
                  placeholder="Leave a comment here"
                  id="floatingTextarea"
                  rows={6}
                ></textarea>
                <label for="floatingTextarea">Comments</label>
              </div>
              <div className="button-container">
                <button className="btn btn-primary">Send Message</button>
              </div>
            </form>
          </div>
          <div
            className="col-sm-12 col-md-6 d-flex  justify-content-center align-items-center "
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

export default Contact;
