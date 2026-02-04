import { ConfigProvider, Segmented } from "antd";

const ToggleButton = ({
  options = [],
  className = "",
  onChange,
  defaultValue,
  block = false,
}) => {
  return (
    <>
      <ConfigProvider
        theme={{
          components: {
            Segmented: {
              itemSelectedBg: "#47E696",
            },
          },
        }}
      >
        <Segmented
          defaultValue={defaultValue}
          options={options}
          className={`p-1 bg-white border rounded-3  ${className}`}
          onChange={onChange}
          block={block}
        />
      </ConfigProvider>
    </>
  );
};

export default ToggleButton;
