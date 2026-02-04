import { useState } from "react";
import { ToggleButton, Select, Button1 } from "../../index";
import { DatePicker } from "antd";
import Summary from "./Summary";
import AccountActivity from "./AccountActivity";
import { useNavigate } from "react-router-dom";

const ViewAccount = () => {
  const [selectedComponent, setSelectedComponent] = useState(<Summary />);
  const [selectedValue, setSelectedValue] = useState("");
  const navigate = useNavigate();
  const options = ["Summary", "Account Activity"];

  const onToggle = (value) => {
    const component =
      value === "Account Activity" ? <AccountActivity /> : <Summary />;
    setSelectedComponent(component);
    setSelectedValue(value);
  };
  return (
    <>
      <div className="d-flex justify-content-between flex-wrap gap-2">
        <ToggleButton options={options} onChange={(value) => onToggle(value)} />

        <div className="d-flex gap-3 flex-wrap">
          {selectedValue !== "Account Activity" && (
            <>
              <DatePicker
                className="rounded-4 d-flex .flex-row-reverse"
                placeholder="Date from"
              />

              <DatePicker
                className="rounded-4 d-flex .flex-row-reverse"
                placeholder="Date To"
              />

              <Button1
                buttonName="Generate Statement"
                className={"btn-outline-success"}
                onClick={() => navigate("/recipient")}
              />
            </>
          )}

          <Select
            defaultValue="Quick Actions"
            className="bg-black text-white rounded-5 change-down-icon-white"
            popupClassName="bg-white text-black"
            selectStyle={{ width: "150px" }}
          />
        </div>
      </div>

      {selectedComponent}
    </>
  );
};

export default ViewAccount;
