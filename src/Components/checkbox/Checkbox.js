import { Checkbox as Check, ConfigProvider } from "antd";

const Checkbox = ({
  key,
  onChange,
  className,
  children,
  defaultChecked,
  colorPrimary = "#1bbb6b",
  colorTick = "#fff",
}) => {
  return (
    <ConfigProvider
      theme={{
        components: {
          Checkbox: {
            colorPrimary: colorPrimary,
            colorPrimaryHover: colorPrimary,
            colorWhite: colorTick,
          },
        },
      }}
    >
      <Check
        onChange={onChange}
        key={key}
        defaultChecked={defaultChecked}
        className={`${className}`}
      >
        {children}
      </Check>
    </ConfigProvider>
  );
};

export default Checkbox;
