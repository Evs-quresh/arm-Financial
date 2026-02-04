import { useEffect, useState } from "react";
import { ToggleButton, Select, Button1, Button2 } from "../../index";
import { DatePicker } from "antd";
import Wallet5 from "../../../pages/Wallet5";
import { CiCirclePlus } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import Wallet1 from "../../../pages/Wallet1";
import Wallet2 from "../../../pages/Wallet2";

const ViewCurrency = ({ table, getValue }) => {
  const [selectedValue, setSelectedValue] = useState();
  const [selectedComponent, setSelectedComponent] = useState(<Wallet1 />);
  const navigate = useNavigate();

  const onToggle = (value) => {
    setSelectedValue(value);
    switch (value) {
      case "Balance":
        setSelectedComponent(<Wallet1 />);
        getValue(true);
        break;
      case "Transaction":
        setSelectedComponent(<Wallet5 />);
        getValue(false);
        break;
      default:
        setSelectedComponent(table);
        getValue(true);
    }
  };

  useEffect(() => {
    if (table === "currency") {
      setSelectedComponent(<Wallet2 />);
    }
  }, [table]);

  return (
    <>
      <div className="d-flex  flex-column gap-2 ">
        {selectedValue === "Transaction" && (
          <Select
            defaultValue="Samran Habib-AUD_****45"
            selectStyle={{ width: "22%" }}
            className="bg-light rounded-5"
            popupClassName="bg-White"
          />
        )}

        <div className="d-flex justify-content-between gap-2 flex-wrap p-0">
          <ToggleButton
            options={["Balance", "Transaction", "Setting"]}
            onChange={(value) => onToggle(value)}
          />

          {selectedValue === "Transaction" ? (
            <div className="d-flex  gap-3 align-items-center flex-wrap">
              <p className="p-0 m-0 fs14px">
                Available balance:{" "}
                <span className="fs-6 fw-medium" style={{ color: "#1bbb6b" }}>
                  2873 AUD
                </span>
              </p>

              <Button2
                buttonName={"Add Funds"}
                className={"btn-outline-success"}
                divClassName={"gap-1"}
                icon={<CiCirclePlus className="fs-5" />}
                onClick={() => navigate("/add-funds")}
              />
              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>
          ) : (
            <div className="d-flex gap-3 flex-wrap">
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

              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>
          )}
        </div>
      </div>

      {selectedComponent}
    </>
  );
};

export default ViewCurrency;
