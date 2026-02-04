const Select = ({
  defaultValue = "",
  options = [
    {
      name: "Dummy Data1",
      value: "data1",
    },
    {
      name: "DummyData2",
      value: "data2",
    },
  ],
  selectStyle,
  onChange,
  popupStyle,
  popupClassName = "",
  disabled,
  className = "",
}) => {
  return (
    <>
      <select
        className={`form-select ${className}`}
        style={selectStyle}
        disabled={disabled}
        onChange={onChange}
      >
        <option value="none" selected={defaultValue.length > 0} disabled hidden>
          {defaultValue}
        </option>
        {options.map((option) => (
          <option
            className={`fs14px ${popupClassName}`}
            style={popupStyle}
            value={option.value}
          >
            {option.name}
          </option>
        ))}
      </select>
    </>
  );
};

export default Select;
