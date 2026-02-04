import React from "react";

const Footer = () => {
  return (
    <div className="d-flex justify-content-between pt-5 pb-3 px-4 footer-text">
      <span>© 2022 Armdw. All rights reserved.</span>
      <span
        className="cursor-pointer fw-bold footer-text"
        style={{
          color: "#1BBB6B",
        }}
      >
        cookies preference
      </span>
    </div>
  );
};

export default Footer;
