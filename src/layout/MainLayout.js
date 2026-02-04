import React, { useState } from "react";
import { Sidebar, Footer, Button2 } from "../Components";

const MainLayout = ({ children, expand = true }) => {
  const [isExpanded, setIsExpanded] = useState(expand);
  const handleClick = () => {
    if (isExpanded) {
      setIsExpanded(false);
    } else {
      setIsExpanded(true);
    }
  };
  return (
    <div className="container-fluid p-0">
      <div className="row g-0">
        <div
          className={`${isExpanded ? "col-xl-2 col-md-3" : "col-md-1"} sidebar`}
        >
          <Sidebar isExpanded={isExpanded} onClick={handleClick} />
        </div>

        {/* Sidebar For Small Screen */}
        <div
          className="offcanvas offcanvas-start"
          tabindex="-1"
          id="offcanvasExample"
          aria-labelledby="offcanvasExampleLabel"
        >
          <Sidebar closeButton={true} />
        </div>

        <div
          className={` overflow-y-scroll  ${
            isExpanded ? "col-xl-10 col-md-9 " : "col-md-11"
          }`}
          style={{ height: "100vh" }}
        >
          <div className="">
            {children}
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
