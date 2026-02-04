import MainLayout from "../layout/MainLayout";
import { Navbar, ToggleButton, Select, Button2 } from "../Components/index";
import plusIcon from "../assets/icons/plus.png";
import ExistingRecipient from "../Components/sendMoney/ExistingRecipient";
import SomeoneNew from "../Components/sendMoney/SomeoneNew";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const NewTransfer = () => {
  const [selectedComponent, setSelectedComponent] = useState(
    <ExistingRecipient />
  );
  const navigate = useNavigate();

  const onToggle = (value) => {
    switch (value) {
      case "Existing Recipient":
        setSelectedComponent(<ExistingRecipient />);
        break;
      case "Someone New":
        setSelectedComponent(<SomeoneNew />);
        break;
      default:
        setSelectedComponent(<ExistingRecipient />);
    }
  };

  return (
    <MainLayout expand={false}>
      <div>
        <Navbar NavName="New Transfer" />

        <div className="container mt-5">
          <div className="d-flex  flex-column gap-2">
            <Select
              defaultValue="Samran Habib-AUD_****45"
              selectStyle={{ width: "22%" }}
              className="bg-light rounded-5"
              popupClassName="bg-White"
            />
            <div className="d-flex  justify-content-md-between gap-2  flex-wrap justify-content-center ">
              <ToggleButton
                options={["Existing Recipient", "Someone New"]}
                onChange={(value) => onToggle(value)}
              />

              <div className="d-flex  gap-3 align-items-center flex-wrap flex-md-nowrap justify-content-center justify-content-md-end">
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
                  icon={<img src={plusIcon} alt="add" />}
                  onClick={() => navigate("/add-funds")}
                />
                <Select
                  defaultValue="Quick Actions"
                  className="bg-black text-white rounded-5 change-down-icon-white w-auto"
                  popupClassName="bg-white text-black"
                />
              </div>
            </div>
          </div>
          {selectedComponent}
        </div>
      </div>
    </MainLayout>
  );
};

export default NewTransfer;
