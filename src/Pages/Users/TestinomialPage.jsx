import React from "react";
import Header from "../../Components/Header";
import Testinomials from "../../Components/Testinomials";
import Footer from "../../Components/Footer";

function TestinomialPage(props) {
  return (
    <>
      <Header />
      {/* Page Header Start */}
      <div
        className="container-fluid page-header wow fadeIn"
        data-wow-delay="0.1s"
      >
        <div className="container">
          <h1 className="display-3 mb-3 animated slideInDown">Testimonial</h1>
          <nav aria-label="breadcrumb animated slideInDown">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a className="text-body" href="#">
                  Home
                </a>
              </li>
              <li className="breadcrumb-item">
                <a className="text-body" href="#">
                  Pages
                </a>
              </li>
              <li
                className="breadcrumb-item text-dark active"
                aria-current="page"
              >
                Testimonial
              </li>
            </ol>
          </nav>
        </div>
      </div>
      {/* Page Header End */}
      <Testinomials />
      <Footer />
    </>
  );
}

export default TestinomialPage;
