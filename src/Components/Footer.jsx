const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container py-5">
        <div className="row">

          {/* LEFT */}
          <div className="col-md-4 mb-4">
            <h4 className="fw-bold text-white">
              SuperFood<span className="text-success">🌿</span>
            </h4>

            <p className="text-grey small mt-3">
              At vero eos et accusam et justo duo dolo res et ea rebum.
              Stet clita kasd guber gren. Aenean sollici tudin lorem quis
              bibendum dum auci elit clita.
            </p>

            <p className="text-grey mb-2">
              <i className="ri-phone-fill me-2"></i> +387643932728
            </p>

            <p className="text-grey">
              <i className="ri-map-pin-fill me-2"></i> Eighth Avenue 487,
              New York
            </p>
          </div>

          {/* CENTER */}
          <div className="col-md-4 mb-4">
            <form>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Name"
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Email"
              />

              <textarea
                className="form-control mb-3"
                rows="3"
                placeholder="Comment"
              ></textarea>

              <button
                type="submit"
                className="btn btn-teal w-100 fw-bold"
              >
                SUBMIT
              </button>
            </form>
          </div>

          {/* RIGHT */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold text-white mb-3">
              Twitter feed
            </h6>

            <p className="text-grey small">
              Couldn't connect with Twitter
            </p>

            <div className="d-flex gap-3 mt-3 social-icons">
              <i className="ri-instagram-line"></i>
              <i className="ri-twitter-fill"></i>
              <i className="ri-facebook-fill"></i>
              <i className="ri-tumblr-fill"></i>
              <i className="ri-vimeo-fill"></i>
              <i className="ri-linkedin-fill"></i>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom text-center py-3">
        <p className="text-grey mb-0 small">
          ©2017 Qode Interactive, All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;