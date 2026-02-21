import "../../index.css";
import "./Footer.css";
import Divider from "../divider/divider";

const Footer = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12 col-md-12" id="footer">
            <div
              className="container-fluid bg-black d-flex flex-column justify-content-end align-items-center"
              id="footer-inner"
            >
              <div className="container d-flex justify-content-center p-5">
                <a href="/">
                  <img
                    src="/Atlas-Logo-Wide-White.png"
                    alt=""
                    className="img-fluid"
                  />
                </a>
              </div>
              <div className="container p-0 d-flex flex-column flex-md-row justify-content-center justify-content-md-between align-items-center">
                <ul className="list-unstyled d-flex text-light p-0 links">
                  <li className="nav-item">
                    <a href="/features" className="nav-link">
                      Features /
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="/about" className="nav-link">
                      About /
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="/contact" className="nav-link">
                      Contact /
                    </a>
                  </li>
                </ul>
                <ul className="list-unstyled d-flex p-0 text-light text-decoration-underline links ">
                  <li className="nav-item">
                    <a href="" className="nav-link">
                      Facebook
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="" className="nav-link">
                      Twitter
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="" className="nav-link">
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
              <Divider />
              <div className="container p-0 d-flex flex-column flex-md-row justify-content-center justify-content-md-between align-items-center">
                <ul className="list-unstyled text-secondary d-flex p-0 copy-right ">
                  <li className="nav-item">
                    <a href="" className="nav-link">
                      {" "}
                      &copy; 2025 Atlas Ai. All Rights Reserved
                    </a>
                  </li>
                </ul>
                <ul className="list-unstyled text-secondary d-flex p-0 terms ">
                  <li className="nav-item">
                    <a href="" className="nav-link">
                      Privacy Policy
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="" className="nav-link">
                      Terms
                    </a>
                  </li>
                  <li className="nav-item">
                    <a href="" className="nav-link">
                      Cookies
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
