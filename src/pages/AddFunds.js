import { useState } from "react";
import { Navbar, ToggleButton, Button2, Select } from "../Components";
import BankingPortal from "../Components/add-funds/BankingPortal";
import MainLayout from "../layout/MainLayout";
import plusIcon from "../assets/icons/plus.png";
import DirectDebit from "../Components/add-funds/DirectDebit";
import CreditDebitCard from "../Components/add-funds/CreditDebitCard";

const AddFunds = () => {
  const [selectedComponent, setSelectedComponent] = useState(<BankingPortal />);
  const onToggle = (value) => {
    switch (value) {
      case "Bank Deposit":
        setSelectedComponent(<BankingPortal />);
        break;
      case "Direct Debit":
        setSelectedComponent(<DirectDebit />);
        break;
      case "Credit/Debit Card":
        setSelectedComponent(<CreditDebitCard />);
        break;
      default:
        setSelectedComponent(<BankingPortal />);
    }
  };
  return (
    <MainLayout expand={false}>
      <div>
        <Navbar NavName={"Add Funds"} />

        <div className="container mt-5 px-3">
          <div className="d-flex justify-content-md-between  justify-content-center flex-wrap gap-2">
            <ToggleButton
              options={["Bank Deposit", "Direct Debit", "Credit/Debit Card"]}
              onChange={(value) => onToggle(value)}
            />
            <div className="d-flex  gap-3 align-items-center flex-wrap  justify-content-center justify-content-md-end">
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
              />
              <Select
                defaultValue="Quick Actions"
                className="bg-black text-white rounded-5 change-down-icon-white"
                popupClassName="bg-white text-black"
                selectStyle={{ width: "150px" }}
              />
            </div>
          </div>
          <div className="row mt-3 border rounded-2 justify-content-between p-3  ">
            {selectedComponent}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AddFunds;
