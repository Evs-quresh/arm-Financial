import { Select } from "antd";
import React, { useState } from "react";

const DropDown = ({
  className = "",
  dropDownName = "",
  options = [],
  style,
}) => {
  const [select, setSelect] = useState();
  return (
    <>
      <div className="dropdown">
        <a
          className={`btn dropdown-toggle rounded-5 bg-black ${className}`}
          href="#"
          role="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          {dropDownName}
        </a>

        <ul className="dropdown-menu">
          <li>
            <a className="dropdown-item" href="#">
              Action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Another action
            </a>
          </li>
          <li>
            <a className="dropdown-item" href="#">
              Something else here
            </a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default DropDown;
