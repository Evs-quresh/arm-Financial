import React from "react";
import amiLogo from "../../assets/icons/AmiLogo.png";
import icon from "../../assets/australia.png";
import mail from "../../assets/icons/mail.png";
import bell from "../../assets/icons/bell.png";
import { useLocation } from "react-router-dom";

const Navbar = ({
  children,
  NavName,
  divClassName,
  alignMd = "between",
  align = "center",
}) => {
  document.title = NavName;
  const location = useLocation();

  return (
    <>
      <nav className="navbar navbar-expand-lg border-bottom px-3">
        <div className="d-flex align-items-center  w-100 flex-wrap flex-md-nowrap gap-2">
          <div className="d-flex justify-content-between navbar-name-section">
            <div className="d-flex gap-2 align-items-center">
              <div
                className="sidebar-button-small-screen"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasExample"
                aria-controls="offcanvasExample"
              >
                <img
                  src={amiLogo}
                  alt="logo"
                  width={35}
                  height={35}
                  className="cursor-pointer"
                />
              </div>

              <a
                className="navbar-brand fs-4 fw-bold "
                href={location.pathname}
              >
                {NavName}
              </a>
            </div>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
          {/* Personalized Data can be given  to this div*/}
          <div
            className={`d-flex mt-2 mt-md-0 justify-content-md-${alignMd} flex-wrap flex-md-nowrap justify-content-${align} gap-2 ${divClassName}`}
          >
            {children}
          </div>
        </div>

        <div
          className="collapse navbar-collapse justify-content-end gap-2 mt-2 mt-md-0 ms-0 ms-md-2"
          id="navbarSupportedContent"
        >
          <div className="d-flex align-items-center justify-content-between gap-4 me-0 me-md-3">
            <div className="rounded-5 d-flex bg-light px-md-2 px-0">
              <div className="d-flex align-items-center p-2 gap-1 ">
                <img src={icon} alt="" />
                <span>AUD</span>
              </div>
              {/* Vertical Line */}
              <span className="d-flex align-items-center justify-content-center opacity-50">
                |
              </span>
              <div className="d-flex align-items-center px-2 gap-2">
                <img src={icon} alt="" />
                <span>Austrailia</span>
              </div>
            </div>

            <div className="d-flex gap-3">
              <img
                src={mail}
                alt="mail"
                width={24}
                height={24}
                className="cursor-pointer"
              />
              <img
                src={bell}
                alt="bell"
                width={24}
                height={24}
                className="cursor-pointer"
              />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
