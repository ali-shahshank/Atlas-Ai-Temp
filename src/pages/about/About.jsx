import "../../index.css";
import "./About.css";
import Navigation from "../../components/Navigation/Navigation";
import Footer from "../../components/Footer/Footer";

const About = () => {
  return (
    <>
      <Navigation />
      <div className="container-fluid">
        <div className="row">
          {/* Hero */}
          <div className="col-sm-12 col-md-12" id="hero">
            <h4 className="fs-1 text-center">Get To Know Us</h4>
            <div className="container-fluid bg-success p-0" id="banner">
              <img
                src="/test.jpg"
                className="img-fluid w-100 h-100 object-fit-cover"
                alt=""
              />
            </div>
          </div>
          {/* Subheading */}
          <div className="col-sm-12 col-md-12 bg-danger" id="subheading">
            <h3 className="fs-3">Who We Are</h3>
            <p>
              Atlas AI is a dynamic startup powering the next wave of multimodal
              intelligence. Our expertise in NLP, LLM's, and generative AI
              rivals established players. We’re proof that innovation thrives at
              the intersection of agility and cutting-edge research.
            </p>
          </div>
          <div className="col-sm-12 col-md-6 " id="supportive-text">
            <h4 className="fs-4">Our Mission</h4>

            <p>
              We bridge the gap between enterprise-grade technology and
              accessible solutions. By leveraging open-source foundations like
              Llama 4 Maverick, we deliver tools that evolve with your
              needs—without the complexity or cost of legacy systems.
            </p>
          </div>
          <div className="col-sm-12 col-md-6 " id="supportive-text">
            {" "}
            <h4 className="fs-4">What's Next ?</h4>
            <p>
              New features such as real-time translation, context awareness and
              multi-language support are just the start. We’re committed to
              ethical scaling, ensuring every upgrade prioritizes user trust and
              value. With our current growth we are anticipating great things in
              the near future.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default About;
