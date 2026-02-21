import "../../index.css";
import "./Home.css";
import Navigation from "../../components/Navigation/Navigation";
import { useNavigate } from "react-router-dom";
import CardHorizontal from "../../components/card-horizontal/CardHorizontal";
import Footer from "../../components/Footer/Footer";

const Home = () => {
  // Navigation
  const navigate = useNavigate();

  return (
    <>
      <Navigation />
      {/* Hero */}
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12 col-md-12" id="hero">
            <div className="container text-center p-0" id="header">
              <h1 className="display-4 text-light">
                Where Creativity Meets Intelligence
              </h1>
              <h4 className="fs-4 text-secondary fw-light ">
                Atlas Ai provides an intelligent NLP with breakthrough
                multimodal capabilities, streamlining complex workflows and
                enhancing productivity.
              </h4>
              <div className="container p-4 p-0 " id="button">
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setLoading(false);
                    setTimeout(() => {
                      navigate("/chat");
                    }, 1500);
                  }}
                >
                  CHAT NOW
                </button>
              </div>
            </div>
            <div className="container-fluid p-0" id="banner">
              <video
                src="/LLM.mp4"
                loop
                preload="auto"
                autoPlay
                muted
                playsInline
              />
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="container-fluid">
        <div className="row" id="features">
          <div className="col-sm-12 col-md-5 p-0">
            <img src="/test.jpg" alt="" className="img-fluid" />
          </div>
          <div className="col-sm-12 col-md-7 p-0 p-md-5 d-flex flex-column justify-content-center">
            <h4 className="display-6 text-light">Included Features</h4>
            <p className="lead text-secondary">
              Intelligent multimodal with advance data processing, entity
              extraction, and comprehensive analysis across text, images, and
              video content.
            </p>
            <div className="container-fluid px-0 py-4" id="button">
              <button
                className="btn btn-secondary"
                // onClick={() => {
                //   setLoading(true);
                //   setTimeout(() => navigate("/features"), 1500);
                // }}
                onClick={() => navigate("/features")}
              >
                LEARN MORE
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Use-Cases */}
      <div className="container-fluid secondary-background">
        <div className="row" id="use-case">
          <div className="col-sm-12 col-md-5 p-0">
            <img src="/test.jpg" alt="" className="img-fluid" />
          </div>
          <div className="col-sm-12 col-md-7 p-0 p-md-5 d-flex flex-column justify-content-center">
            <h4 className="display-6 text-light">Primary Use-Cases</h4>
            <p className="lead text-secondary">
              Discover how Atlas Ai transforms business operations, accelerates
              decision-making across diverse industry applications and
              workflows.
            </p>
            <div className="container-fluid px-0 py-4" id="button">
              <button
                className="btn btn-secondary"
                // onClick={() => {
                //   setLoading(true);
                //   setTimeout(() => navigate("usecase"), 1500);
                // }}
                onClick={() => navigate("/usecase")}
              >
                LEARN MORE
              </button>
            </div>
          </div>
        </div>
      </div>

      <CardHorizontal
        title="Advance Agents"
        text="Autonomous AI agents that understand context, execute tasks,
                  and adapt to your specific workflow requirements with
                  intelligent decision-making capabilities."
        link="https://example.com"
      />
      <Footer />
    </>
  );
};

export default Home;
