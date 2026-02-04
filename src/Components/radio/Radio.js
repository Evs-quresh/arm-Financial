import React from "react";

const Radio = ({
  name,
  height,
  width,
  accentColor,
  onClick,
  checked,
  value,
}) => {
  return (
    <input
      type="radio"
      name={name}
      value={value}
      className="cursor-pointer"
      style={{
        height: height,
        width: width,
        verticalAlign: "middle",
        accentColor: accentColor,
      }}
      checked={checked}
      onClick={onClick}
    />
  );
};

export default Radio;
