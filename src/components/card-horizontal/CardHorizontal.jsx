import "./CardHorizontal.css";

const CardHorizontal = ({ title, text, link }) => {
  return (
    <>
      <div className="col-sm-12 col-md-12 " id="horizontal-card-container">
        <div className="card container-fluid p-0 " id="horizontal-card">
          <div className="row g-0  rounded-4">
            <div className="col-sm-12 col-md-4" id="card-image">
              <a href={link} target="_blank">
                <img src="test.jpg" className="img-fluid" alt="Card title" />
              </a>
            </div>
            <div className="col-sm-12 col-md-8" id="card-body">
              <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text text-secondary">{text}</p>
                <p className="card-text">
                  <a href={link} target="_blank">
                    Learn More <i className="bi bi-arrow-right"></i>
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CardHorizontal;
