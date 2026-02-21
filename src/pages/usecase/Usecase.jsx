import "./Usecase.css";
import "../../index.css";
import Navigation from "../../components/Navigation/Navigation";
import Footer from "../../components/footer/Footer";

const PrimaryUseCases = () => {
  return (
    <>
      <Navigation />
      <div className="container-fluid">
        <div className="row">
          <div className="col-sm-12 col-md-12" id="usecase-header">
            <div className="container-fluid" id="usecase-img-container">
              <img
                src="/test.jpg"
                alt="Image for NLP and LLM Use Cases"
                className="img-fluid"
              />
            </div>
            <div className="container-fluid" id="usecase-header-text">
              <h6>ATLAS</h6>
              <h4 className="fs-3">AI Solutions for Every Industry</h4>
              <p className="lead">
                Atlas AI delivers tailored, powerful solutions across sectors
                such as education, e-commerce, data analysis, content creation
                and document processing. Our advanced NLP and multimodal
                capabilities ensure precision, efficiency, and scalability for
                your unique business needs.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Education */}
      <div className="container-fluid " id="usecase-card">
        <div className="row ">
          <div className="col-sm-12 col-md-5" id="usecase-card-img-container">
            <img src="/test.jpg" alt="" className="img-fluid h-100" />
          </div>
          <div className="col-sm-12 col-md-7 " id="usecase-card-body">
            <h4 className="fs-4">Multimodal Assistant Applications</h4>
            <p>
              Create AI assistants that interpret text and images for visual
              recognition, reasoning, and detailed captioning. Capable of
              answering complex questions about visual content with contextual
              accuracy in real-time.
            </p>
            <p>
              These tools excel in tasks such as object detection, scene
              analysis, and object relations. They bridge the gap between text
              and visual data for seamless, intuitive user experiences across
              industries.
            </p>
          </div>
        </div>
      </div>
      {/* E-Commerce */}
      <div className="container-fluid " id="usecase-card">
        <div className="row ">
          <div className="col-sm-12 col-md-5" id="usecase-card-img-container">
            <img src="/test.jpg" alt="" className="img-fluid h-100" />
          </div>
          <div className="col-sm-12 col-md-7 " id="usecase-card-body">
            <h4 className="fs-4">Education and Advance Research</h4>
            <p>
              AI-powered tutoring systems with specific explanations to
              individual learning styles, improving comprehension and
              engagement. They provide instant, detailed answers to complex
              questions.
            </p>
            <p>
              Researchers leverage AI to analyze data, generate insights, and
              accelerate discoveries. These tools streamline literature reviews,
              hypothesis testing, and collaborative innovation.
            </p>
          </div>
        </div>
      </div>
      {/* Data Analysis */}
      <div className="container-fluid " id="usecase-card">
        <div className="row ">
          <div className="col-sm-12 col-md-5" id="usecase-card-img-container">
            <img src="/test.jpg" alt="" className="img-fluid h-100" />
          </div>
          <div className="col-sm-12 col-md-7 " id="usecase-card-body">
            <h4 className="fs-4">Code Generation and Technical Tasks</h4>
            <p>
              Solve complex technical problems with multimodal features.
              Generate clean, efficient code while offering real-time debugging
              and precise error resolution. They simplify complex
              problem-solving for developers and technical teams.
            </p>
            <p>
              These systems provide context-aware suggestions, automate
              repetitive tasks, and enhance productivity across software
              development, data engineering, and IT operations.
            </p>
          </div>
        </div>
      </div>
      {/* Document Processing */}
      <div className="container-fluid " id="usecase-card">
        <div className="row">
          <div className="col-sm-12 col-md-5" id="usecase-card-img-container">
            <img src="/test.jpg" alt="" className="img-fluid h-100" />
          </div>
          <div className="col-sm-12 col-md-7 " id="usecase-card-body">
            <h4 className="fs-4">Visual Intelligence for Business</h4>
            <p>
              AI-powered image analysis for e-commerce through visual search,
              product categorization, and automated tagging. It extracts
              insights from charts, graphs, and other visual data sources to
              streamline data-driven decision-making.
            </p>
            <p>
              Document processing tools automatically extract key details from
              receipts, forms, and scanned files, reducing manual effort and
              improving accuracy. These features optimize workflows across
              retail, analytics, and administration.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PrimaryUseCases;
