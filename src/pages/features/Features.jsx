import "../../index.css";
import "./Features.css";
import Navigation from "../../components/Navigation/Navigation";
import Footer from "../../components/Footer/Footer";

const Features = () => {
  return (
    <>
      <Navigation />
      <div className="container-fluid">
        <div className="row">
          {/* Hero Section */}
          <div
            className="col-sm-12 col-md-6 text-start d-flex flex-column justify-content-center"
            id="hero"
          >
            <h6 className="fs-6 fw-light">ATLAS</h6>
            <h4 className="display-6">Advanced Multimodal AI</h4>
            <p>
              Atlas AI delivers industry-leading multimodal
              capabilities—combining NLP, image recognition, and code
              generation—powered by the Llama 4 Maverick 17B 128E model. Trained
              on vast datasets, it provides real-time, expert-level insights
              with 12+ language support.
            </p>
          </div>
          <div className="col-sm-12 col-md-6" id="hero-img-container">
            <img src="/test.jpg" alt="" className="img-fluid h-100 w-100" />
          </div>

          {/* Chat Completion */}
          <div className="col-sm-12 col-md-6 p-0  " id="chat-completion">
            <div className="card text-start">
              <div className="card-body">
                <h4 className="card-title">AI-Powered Chat Completion</h4>
                <p className="card-text">
                  Leverage <strong>advanced NLP</strong> to generate human-like
                  text responses from prompts. Our AI delivers{" "}
                  <strong>context-aware, natural language predictions</strong>{" "}
                  for seamless and intuitive interactions.
                </p>
                <ul>
                  <li>
                    <span>
                      <strong>System Instructions</strong>:
                    </span>{" "}
                    Guide model behavior with custom directives (e.g., tone,
                    format).
                  </li>
                  <li>
                    <span>
                      <strong>User Inputs</strong>:
                    </span>{" "}
                    Process dynamic queries from your application’s users.
                  </li>
                  <li>
                    <span>
                      <strong>AI Responses</strong>:
                    </span>{" "}
                    Store and reference past interactions for{" "}
                    <strong>contextual continuity</strong>.
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Image Processing */}
          <div className="col-sm-12 col-md-6 p-0  " id="image-processing">
            <div className="card text-start">
              <div className="card-body">
                <h4 className="card-title">AI Image Processing</h4>
                <p className="card-text">
                  Llama API processes image-based requests, analyzing visuals to
                  extract and interpret data with precision.
                  <strong>
                    automated extraction, interpretation and relationships
                  </strong>{" "}
                  of critical visual elements.
                </p>
                <ul>
                  <li>
                    <span>
                      <strong>Data Extraction</strong>:
                    </span>{" "}
                    Identify and pull text, objects, or key metrics from images.
                  </li>
                  <li>
                    <span>
                      <strong>Visual Analysis</strong>:
                    </span>{" "}
                    Detect objects, interpret relationships, and classify image
                    content.
                  </li>
                  <li>
                    <span>
                      <strong>Query Responses</strong>:
                    </span>{" "}
                    Answer detailed questions about detected objects and scenes.
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Advance Coding */}
          <div className="col-sm-12 col-md-6 p-0 " id="advance-coding">
            <div className="card text-start">
              <div className="card-body">
                <h4 className="card-title">Advanced AI Coding</h4>
                <p className="card-text">
                  Tackle complex programming tasks with AI-generated,
                  high-quality code. Leverage a 128K token context window and
                  chat memory for precision. Reducing development and debugging
                  time with advance coding solutions.
                </p>
                <ul>
                  <li>
                    <span>Code Generation:</span> Convert natural language
                    prompts into functional code.
                  </li>
                  <li>
                    <span>Error Detection:</span> Identify and resolve bugs with
                    AI-driven fixes.
                  </li>
                  <li>
                    <span>Code Completion:</span> Context-aware suggestions for
                    faster development.
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* Multi Language */}
          <div className="col-sm-12 col-md-6 p-0 " id="multi-language">
            <div className="card text-start">
              <div className="card-body">
                <h4 className="card-title">Multilingual AI Support</h4>
                <p className="card-text">
                  Our AI delivers native-level fluency across 12 major
                  languages—including Arabic, English, French, German, Hindi,
                  Italian, Spanish, and more—enabling seamless global
                  communication.
                </p>
                <ul>
                  <li>
                    <span>Contextual Fluency:</span> Deliver natural, nuanced
                    responses in 12+ languages.
                  </li>
                  <li>
                    <span>Real-Time Translation:</span> Bridge language gaps
                    instantly without losing meaning.
                  </li>
                  <li>
                    <span>Cultural Adaptation:</span> Understands local idioms,
                    slang, and technical jargon.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Features;
